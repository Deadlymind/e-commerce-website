# Aurora Market - Backend API

Django REST Framework backend for Aurora Market e-commerce platform.

## Tech Stack

- Django 4.2 (LTS)
- Django REST Framework
- PostgreSQL
- SimpleJWT for authentication
- django-filter for filtering
- django-cors-headers for CORS

## Project Structure

```
backend/
├── aurora_backend/      # Main project settings
├── users/              # User authentication and profiles
├── catalog/            # Products and categories
├── orders/             # Order management
├── fixtures/           # Sample data
├── manage.py
├── requirements.txt
└── Dockerfile
```

## Setup

### Local Development

1. Create and activate virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Create PostgreSQL database:
```bash
createdb aurora_market
```

5. Run migrations:
```bash
python manage.py migrate
```

6. Create superuser:
```bash
python manage.py createsuperuser
```

7. (Optional) Load sample data:
```bash
python manage.py loaddata fixtures/sample_data.json
```

8. Run development server:
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000`

### Docker

See root `docker-compose.yml` for Docker setup.

## Apps

### users
- Custom User model with email as primary identifier
- Address model for shipping/billing addresses
- JWT-based authentication endpoints

### catalog
- Category model (hierarchical)
- Product model with variants
- Product images
- Filtering, search, and pagination

### orders
- Order model (supports guest checkout)
- OrderItem model
- Order status management
- Stock validation on order creation

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (get JWT tokens)
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/me` - Update user profile

### Categories
- `GET /api/categories/` - List all categories
- `GET /api/categories/{id}/` - Category detail

### Products
- `GET /api/products/` - List products (with filters)
  - Query params: `category`, `search`, `min_price`, `max_price`, `ordering`
- `GET /api/products/{slug}/` - Product detail

### Orders
- `GET /api/orders/` - List user's orders (authenticated)
- `GET /api/orders/{id}/` - Order detail (authenticated, owner only)
- `POST /api/orders/create` - Create new order

## Admin Panel

Access the Django admin at `http://localhost:8000/admin`

Features:
- Manage products, categories, and variants
- View and update order statuses
- Manage users and addresses
- Upload product images

## Testing

Run tests:
```bash
python manage.py test
```

Run with coverage:
```bash
coverage run --source='.' manage.py test
coverage report
```

## Production Deployment

1. Set environment variables:
   - `DEBUG=False`
   - Strong `SECRET_KEY`
   - Proper `ALLOWED_HOSTS`
   - Production database credentials
   - Configure `CORS_ALLOWED_ORIGINS`

2. Collect static files:
```bash
python manage.py collectstatic
```

3. Run with production WSGI server:
```bash
gunicorn aurora_backend.wsgi:application --bind 0.0.0.0:8000
```

## Environment Variables

See `.env.example` for all available configuration options.

Required variables:
- `SECRET_KEY` - Django secret key
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `DB_HOST` - Database host
- `DB_PORT` - Database port

Optional variables:
- `DEBUG` - Debug mode (default: True)
- `ALLOWED_HOSTS` - Comma-separated allowed hosts
- `CORS_ALLOWED_ORIGINS` - Comma-separated CORS origins
- `JWT_ACCESS_TOKEN_LIFETIME` - Access token lifetime in minutes
- `JWT_REFRESH_TOKEN_LIFETIME` - Refresh token lifetime in minutes
