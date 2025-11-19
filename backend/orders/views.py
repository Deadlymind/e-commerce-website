from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied
from .models import Order
from .serializers import OrderSerializer, CreateOrderSerializer


class OrderListView(generics.ListAPIView):
    """
    List orders for authenticated user.
    """
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items')


class OrderDetailView(generics.RetrieveAPIView):
    """
    Retrieve a specific order (only owner can access).
    """
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items')

    def get_object(self):
        obj = super().get_object()
        if obj.user != self.request.user:
            raise PermissionDenied("You don't have permission to view this order.")
        return obj


class CreateOrderView(generics.CreateAPIView):
    """
    Create a new order.
    Supports both authenticated and guest checkout.
    """
    serializer_class = CreateOrderSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        order = serializer.save()

        return Response(
            serializer.to_representation(order),
            status=status.HTTP_201_CREATED
        )
