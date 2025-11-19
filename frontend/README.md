# Aurora Market - Frontend

Next.js frontend for Aurora Market e-commerce platform.

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript (strict mode)
- Tailwind CSS
- shadcn/ui components
- lucide-react icons
- React Hook Form + Zod validation

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── (auth)/       # Auth pages (login, register)
│   │   ├── (shop)/       # Shop pages (products, cart, checkout)
│   │   ├── account/      # Account pages
│   │   └── layout.tsx    # Root layout
│   ├── components/       # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── layout/       # Layout components (Header, Footer)
│   │   └── ...           # Feature components
│   └── lib/              # Utilities and helpers
│       ├── api.ts        # API client
│       ├── auth.ts       # Auth utilities
│       ├── cart.ts       # Cart management
│       └── utils.ts      # General utilities
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Setup

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_SITE_NAME=Aurora Market
NEXT_PUBLIC_CURRENCY=USD
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

```bash
npm run build
npm start
```

## Features

### Pages

- `/` - Home page with featured products
- `/products` - Product listing with filters
- `/products/[slug]` - Product detail page
- `/cart` - Shopping cart
- `/checkout` - Checkout flow
- `/auth/login` - Login page
- `/auth/register` - Registration page
- `/account` - Account dashboard
- `/account/orders` - Order history
- `/account/orders/[id]` - Order detail

### Components

Built with shadcn/ui for consistency and accessibility:

- Button, Input, Card, Dialog, Sheet
- Form components with validation
- Toast notifications
- Loading skeletons
- Empty states

### State Management

- Auth state: Context API + localStorage
- Cart state: Context API + localStorage
- Server state: React Server Components + fetch

## API Integration

The frontend communicates with the Django backend via REST API:

- JWT authentication
- Type-safe API client
- Error handling
- Loading states

See `src/lib/api.ts` for API client implementation.

## Styling

- Tailwind CSS for utility-first styling
- shadcn/ui for component library
- CSS variables for theming
- Responsive design mobile-first

## Type Safety

- TypeScript strict mode enabled
- Type definitions for API responses
- Form validation with Zod
- Type-safe routing

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Docker

```bash
docker build -t aurora-market-frontend .
docker run -p 3000:3000 aurora-market-frontend
```

### Self-hosted

```bash
npm run build
npm start
```

Or use a process manager like PM2:

```bash
pm2 start npm --name "aurora-frontend" -- start
```

## Environment Variables

Required variables:
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_SITE_NAME` - Site name for meta tags
- `NEXT_PUBLIC_CURRENCY` - Currency code (USD, EUR, etc.)
