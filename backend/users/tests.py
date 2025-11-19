from django.test import TestCase
from .models import User, Address


class UserModelTest(TestCase):
    def test_create_user(self):
        user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.assertEqual(user.email, 'test@example.com')
        self.assertTrue(user.check_password('testpass123'))


class AddressModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )

    def test_create_address(self):
        address = Address.objects.create(
            user=self.user,
            full_name='Test User',
            street_address='123 Test St',
            city='Test City',
            state='TS',
            postal_code='12345',
            phone='1234567890'
        )
        self.assertEqual(address.user, self.user)
        self.assertEqual(address.city, 'Test City')
