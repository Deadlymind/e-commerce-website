from rest_framework import serializers
from django.db import transaction
from decimal import Decimal
from .models import Order, OrderItem
from catalog.models import Product, ProductVariant


class OrderItemSerializer(serializers.ModelSerializer):
    """
    Serializer for order items (read-only, for displaying orders).
    """
    class Meta:
        model = OrderItem
        fields = [
            'id',
            'product_name',
            'product_sku',
            'variant_name',
            'quantity',
            'unit_price',
            'line_total'
        ]
        read_only_fields = fields


class OrderSerializer(serializers.ModelSerializer):
    """
    Serializer for viewing orders.
    """
    items = OrderItemSerializer(many=True, read_only=True)
    is_guest_order = serializers.BooleanField(read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'email',
            'status',
            'shipping_full_name',
            'shipping_street_address',
            'shipping_apartment',
            'shipping_city',
            'shipping_state',
            'shipping_postal_code',
            'shipping_country',
            'shipping_phone',
            'subtotal',
            'shipping_cost',
            'tax',
            'total_amount',
            'customer_notes',
            'is_guest_order',
            'items',
            'created_at',
            'updated_at'
        ]
        read_only_fields = [
            'id',
            'subtotal',
            'total_amount',
            'is_guest_order',
            'created_at',
            'updated_at'
        ]


class CreateOrderItemSerializer(serializers.Serializer):
    """
    Serializer for creating order items (input).
    """
    product_id = serializers.IntegerField()
    variant_id = serializers.IntegerField(required=False, allow_null=True)
    quantity = serializers.IntegerField(min_value=1)


class CreateOrderSerializer(serializers.Serializer):
    """
    Serializer for creating a new order.
    Validates stock and calculates totals on the backend.
    """
    # Customer info
    email = serializers.EmailField()

    # Shipping address
    shipping_full_name = serializers.CharField(max_length=255)
    shipping_street_address = serializers.CharField(max_length=255)
    shipping_apartment = serializers.CharField(max_length=100, required=False, allow_blank=True)
    shipping_city = serializers.CharField(max_length=100)
    shipping_state = serializers.CharField(max_length=100)
    shipping_postal_code = serializers.CharField(max_length=20)
    shipping_country = serializers.CharField(max_length=100, default='United States')
    shipping_phone = serializers.CharField(max_length=20)

    # Order items
    items = CreateOrderItemSerializer(many=True)

    # Optional
    customer_notes = serializers.CharField(required=False, allow_blank=True)
    shipping_cost = serializers.DecimalField(max_digits=10, decimal_places=2, default=0)
    tax = serializers.DecimalField(max_digits=10, decimal_places=2, default=0)

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError("Order must contain at least one item.")
        return items

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop('items')
        request = self.context.get('request')

        # Calculate subtotal and validate stock
        subtotal = Decimal('0.00')
        order_items = []

        for item_data in items_data:
            try:
                product = Product.objects.select_for_update().get(
                    id=item_data['product_id'],
                    is_active=True
                )
            except Product.DoesNotExist:
                raise serializers.ValidationError(
                    f"Product with id {item_data['product_id']} not found or is not active."
                )

            variant = None
            unit_price = product.price
            product_sku = product.sku or ''
            variant_name = None

            # Handle variant
            if item_data.get('variant_id'):
                try:
                    variant = ProductVariant.objects.select_for_update().get(
                        id=item_data['variant_id'],
                        product=product,
                        is_active=True
                    )
                    unit_price = variant.final_price
                    product_sku = variant.sku
                    variant_name = variant.name
                except ProductVariant.DoesNotExist:
                    raise serializers.ValidationError(
                        f"Variant with id {item_data['variant_id']} not found or is not active."
                    )

            quantity = item_data['quantity']

            # Validate stock
            if variant:
                if variant.stock < quantity:
                    raise serializers.ValidationError(
                        f"Insufficient stock for {product.name} - {variant_name}. "
                        f"Available: {variant.stock}, Requested: {quantity}"
                    )
                # Decrement variant stock
                variant.stock -= quantity
                variant.save()
            else:
                if product.stock < quantity:
                    raise serializers.ValidationError(
                        f"Insufficient stock for {product.name}. "
                        f"Available: {product.stock}, Requested: {quantity}"
                    )
                # Decrement product stock
                product.stock -= quantity
                product.save()

            line_total = unit_price * quantity
            subtotal += line_total

            order_items.append({
                'product': product,
                'variant': variant,
                'product_name': product.name,
                'product_sku': product_sku,
                'variant_name': variant_name,
                'quantity': quantity,
                'unit_price': unit_price,
                'line_total': line_total
            })

        # Calculate total
        shipping_cost = validated_data.get('shipping_cost', Decimal('0.00'))
        tax = validated_data.get('tax', Decimal('0.00'))
        total_amount = subtotal + shipping_cost + tax

        # Create order
        order = Order.objects.create(
            user=request.user if request and request.user.is_authenticated else None,
            email=validated_data['email'],
            shipping_full_name=validated_data['shipping_full_name'],
            shipping_street_address=validated_data['shipping_street_address'],
            shipping_apartment=validated_data.get('shipping_apartment', ''),
            shipping_city=validated_data['shipping_city'],
            shipping_state=validated_data['shipping_state'],
            shipping_postal_code=validated_data['shipping_postal_code'],
            shipping_country=validated_data.get('shipping_country', 'United States'),
            shipping_phone=validated_data['shipping_phone'],
            customer_notes=validated_data.get('customer_notes', ''),
            subtotal=subtotal,
            shipping_cost=shipping_cost,
            tax=tax,
            total_amount=total_amount,
            status='PENDING'
        )

        # Create order items
        for item_data in order_items:
            OrderItem.objects.create(
                order=order,
                **item_data
            )

        return order

    def to_representation(self, instance):
        return OrderSerializer(instance, context=self.context).data
