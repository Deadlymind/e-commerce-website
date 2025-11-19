from django.test import TestCase
from decimal import Decimal
from users.models import User
from catalog.models import Category, Product
from .models import Order, OrderItem


class OrderModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.category = Category.objects.create(name='Electronics')
        self.product = Product.objects.create(
            name='Test Product',
            description='Test description',
            price=Decimal('99.99'),
            category=self.category,
            stock=10
        )

    def test_create_order(self):
        order = Order.objects.create(
            user=self.user,
            email=self.user.email,
            shipping_full_name='Test User',
            shipping_street_address='123 Test St',
            shipping_city='Test City',
            shipping_state='TS',
            shipping_postal_code='12345',
            shipping_phone='1234567890',
            subtotal=Decimal('99.99'),
            total_amount=Decimal('99.99')
        )
        self.assertEqual(order.status, 'PENDING')
        self.assertFalse(order.is_guest_order)
