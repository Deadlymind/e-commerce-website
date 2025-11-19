from django.test import TestCase
from decimal import Decimal
from .models import Category, Product


class CategoryModelTest(TestCase):
    def test_create_category(self):
        category = Category.objects.create(
            name='Electronics',
            description='Electronic devices'
        )
        self.assertEqual(category.slug, 'electronics')


class ProductModelTest(TestCase):
    def setUp(self):
        self.category = Category.objects.create(
            name='Electronics',
            description='Electronic devices'
        )

    def test_create_product(self):
        product = Product.objects.create(
            name='Test Product',
            description='Test description',
            price=Decimal('99.99'),
            category=self.category,
            stock=10
        )
        self.assertEqual(product.slug, 'test-product')
        self.assertTrue(product.is_in_stock)
