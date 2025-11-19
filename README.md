# Aurora Market - E-Commerce Platform

A modern, production-ready single-store e-commerce web application built with Next.js and Django.

## 🏗️ Tech Stack

### Frontend
- **Next.js 14+** (App Router)
- **React 18+** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **lucide-react** for icons
- **JWT authentication**

### Backend
- **Django 4.2+** (LTS)
- **Django REST Framework**
- **PostgreSQL** database
- **SimpleJWT** for authentication
- **CORS headers** for frontend integration

## 📁 Repository Structure

```
/
├── frontend/          # Next.js application
├── backend/           # Django REST API
├── docker-compose.yml # Docker orchestration
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm/pnpm
- **Python** 3.11+
- **PostgreSQL** 14+
- **Docker & Docker Compose** (optional)

### Option 1: Local Development

#### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Load sample data (optional)
python manage.py loaddata fixtures/sample_data.json

# Run development server
python manage.py runserver
```

The API will be available at `http://localhost:8000`

#### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local
# Edit .env.local with your API URL

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Option 2: Docker (Recommended)

```bash
# Build and start all services
docker-compose up --build

# Run migrations
docker-compose exec backend python manage.py migrate

# Create superuser
docker-compose exec backend python manage.py createsuperuser

# Load sample data (optional)
docker-compose exec backend python manage.py loaddata fixtures/sample_data.json
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- PostgreSQL: `localhost:5432`

## 📖 Features

### Customer Features
- Browse products by category
- Search and filter products
- Product details with image galleries
- Shopping cart (persistent)
- Guest and authenticated checkout
- User registration and authentication
- Account dashboard
- Order history and tracking

### Admin Features
- Django admin panel for managing:
  - Products and categories
  - Orders and order statuses
  - Users and addresses
  - Product variants and images

## 🔐 Environment Variables

### Backend (`/backend/.env`)

```env
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_URL=postgresql://user:password@localhost:5432/aurora_market
# OR individual settings:
DB_NAME=aurora_market
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:3000

# JWT Settings
JWT_ACCESS_TOKEN_LIFETIME=60  # minutes
JWT_REFRESH_TOKEN_LIFETIME=1440  # minutes (24 hours)
```

### Frontend (`/frontend/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_SITE_NAME=Aurora Market
NEXT_PUBLIC_CURRENCY=USD
```

## 📚 API Documentation

Once the backend is running, visit:
- Admin Panel: `http://localhost:8000/admin`
- API Root: `http://localhost:8000/api/`
- Browsable API: Available on all endpoints via DRF

### Key Endpoints

```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login (get JWT tokens)
POST   /api/auth/refresh           - Refresh access token
GET    /api/auth/me                - Get current user profile

GET    /api/categories/            - List categories
GET    /api/categories/{id}/       - Category detail

GET    /api/products/              - List products (with filters)
GET    /api/products/{slug}/       - Product detail

GET    /api/orders/                - User's orders
GET    /api/orders/{id}/           - Order detail
POST   /api/orders/create          - Create new order
```

## 🧪 Testing

### Backend Tests

```bash
cd backend
python manage.py test
```

### Frontend Tests

```bash
cd frontend
npm run test
```

## 🔧 Development

### Backend

- Follow Django best practices
- Use Django REST Framework serializers for validation
- Keep business logic in models and managers
- Use ViewSets for consistent API design

### Frontend

- Use TypeScript strict mode
- Follow Next.js App Router conventions
- Use Server Components where possible
- Client Components only when needed (interactivity, hooks)
- Keep API calls in centralized client (`lib/api.ts`)

## 📦 Production Deployment

### Backend

1. Set `DEBUG=False`
2. Configure proper `ALLOWED_HOSTS`
3. Set strong `SECRET_KEY`
4. Use production-grade PostgreSQL
5. Configure static file serving
6. Set up proper CORS origins
7. Use gunicorn/uwsgi for WSGI server

### Frontend

1. Build production bundle: `npm run build`
2. Set production API URL
3. Deploy to Vercel/Netlify or use `npm start`
4. Configure environment variables in deployment platform

## 🤝 Contributing

This is a starter template. Customize it for your specific needs:

- Add payment gateway integration (Stripe, PayPal)
- Implement email notifications
- Add product reviews and ratings
- Implement inventory management
- Add analytics and tracking
- Extend with marketing features (coupons, discounts)

## 📄 License

MIT License - feel free to use this template for your projects.

## 👥 Support

For issues and questions:
- Backend: Check Django and DRF documentation
- Frontend: Check Next.js documentation
- Database: Check PostgreSQL documentation

---

**Aurora Market** - Built with ❤️ using Next.js and Django
