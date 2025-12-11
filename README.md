# Downed Market - Digital Goods Store

A modern e-commerce platform for digital goods built with Next.js 14, featuring cryptocurrency payment integration, admin dashboard, and support ticket system.

**Live Demo:** [shop.downed.biz](https://shop.downed.biz)

**Developer:** [43cc/Haftentzug](https://github.com/43cc)

**Discord:** [discord](https://discord.dowmned.biz)


**Note:** This shop is/was part of the downed.biz economy.

## Features

### Customer Features
- Browse digital products by category (Gaming Accounts, Software Licenses, Streaming Accounts, VPN & Security)
- Shopping cart with real-time updates
- Cryptocurrency payment integration (Bitcoin, Ethereum, USDT, etc.)
- Coupon code system for discounts
- Order history and digital product delivery
- Support ticket system for customer inquiries
- Responsive design with dark theme

### Admin Features
- Complete admin dashboard
- Product management (CRUD operations)
- Category management
- Order tracking and fulfillment
- Inventory management for digital goods
- Coupon creation and management
- Support ticket management
- User management

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI:** React 18, Tailwind CSS, Framer Motion
- **Authentication:** NextAuth.js with JWT
- **Database:** Prisma ORM with SQLite (easily switchable to PostgreSQL/MySQL)
- **State Management:** Zustand
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Payment:** Cryptocurrency integration (NOWPayments API)
- **Process Manager:** PM2 for production deployment

## Prerequisites

- Node.js 18+ and npm
- Git

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/downed-market.git
cd downed-market
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and configure the following:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
CRYPTO_API_KEY="your-crypto-api-key"
CRYPTO_API_URL="https://api.nowpayments.io/v1"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="changeme123"
```

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
npm run seed
```

5. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5510`

## Production Deployment

### Using PM2

1. Build the application:
```bash
npm run build
```

2. Start with PM2:
```bash
npm run pm2:start
```

3. Other PM2 commands:
```bash
npm run pm2:stop
npm run pm2:restart
npm run pm2:logs
npm run pm2:delete
```

## Database Schema

The application uses the following main models:
- **User** - User accounts with admin flag
- **Category** - Product categories
- **Product** - Digital products with pricing and inventory
- **Inventory** - Stock management for digital goods
- **Order** - Customer orders with crypto payment tracking
- **OrderItem** - Individual items in orders
- **Coupon** - Discount codes
- **Ticket** - Customer support tickets
- **TicketMessage** - Support ticket messages

## API Routes

### Public APIs
- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - Authentication
- `POST /api/orders` - Create order
- `POST /api/tickets` - Create support ticket
- `POST /api/coupons/validate` - Validate coupon code

### Admin APIs
- `GET/POST /api/admin/products` - Product management
- `GET/POST /api/admin/categories` - Category management

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── admin/             # Admin dashboard pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── orders/            # Order history
│   └── support/           # Support tickets
├── components/            # React components
│   ├── admin/            # Admin components
│   ├── shop/             # Shop components
│   ├── support/          # Support components
│   └── ui/               # UI components
├── lib/                  # Utility libraries
│   ├── auth.ts          # NextAuth configuration
│   ├── prisma.ts        # Prisma client
│   └── store.ts         # Zustand store
├── prisma/              # Database schema and migrations
│   ├── schema.prisma    # Prisma schema
│   └── seed.ts          # Database seeding
└── public/              # Static assets
```

## Support

For issues and questions, please create a support ticket through the application or contact the developer.

## Disclaimer

This software is provided as-is without any warranty. The developer (43cc/Haftentzug) is not responsible for any misuse or issues arising from the use of this software. This shop was part of the downed.biz economy and is shared for educational and portfolio purposes.
