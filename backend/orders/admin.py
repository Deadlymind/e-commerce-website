from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ['product_name', 'variant_name', 'product_sku', 'unit_price', 'quantity', 'line_total']
    can_delete = False

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = [
        'id',
        'email',
        'user',
        'status',
        'total_amount',
        'created_at',
        'updated_at'
    ]
    list_filter = ['status', 'created_at', 'updated_at']
    search_fields = ['id', 'email', 'user__email', 'shipping_full_name']
    ordering = ['-created_at']
    date_hierarchy = 'created_at'
    inlines = [OrderItemInline]

    readonly_fields = ['created_at', 'updated_at', 'subtotal', 'total_amount']

    fieldsets = (
        ('Order Information', {
            'fields': ('user', 'email', 'status', 'created_at', 'updated_at')
        }),
        ('Shipping Address', {
            'fields': (
                'shipping_full_name',
                'shipping_street_address',
                'shipping_apartment',
                'shipping_city',
                'shipping_state',
                'shipping_postal_code',
                'shipping_country',
                'shipping_phone'
            )
        }),
        ('Order Totals', {
            'fields': ('subtotal', 'shipping_cost', 'tax', 'total_amount')
        }),
        ('Notes', {
            'fields': ('customer_notes', 'admin_notes'),
            'classes': ('collapse',)
        }),
    )

    def get_readonly_fields(self, request, obj=None):
        if obj:  # Editing an existing object
            return self.readonly_fields + ['user', 'email']
        return self.readonly_fields


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ['order', 'product_name', 'variant_name', 'quantity', 'unit_price', 'line_total']
    list_filter = ['order__created_at']
    search_fields = ['product_name', 'product_sku', 'order__id', 'order__email']
    ordering = ['-order__created_at']
    readonly_fields = ['line_total']
