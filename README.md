# SOZANDO — AI Marketplace for Africa & Europe

A production-ready AI marketplace platform designed to serve Africa and Europe, with special focus on the Democratic Republic of the Congo, France, and Congo-Brazzaville.

Built by **Kevin B. (peupleaelionor)**.

## 🚀 Overview

SOZANDO is a modern, mobile-first marketplace platform optimized for regions with slow internet connections. It features AI-powered listing generation, price estimation, and content moderation.

## 🏗️ Architecture

This is a **Turborepo monorepo** with the following structure:

```
apps/
  web/          → Next.js 14 marketplace frontend (App Router)
  admin/        → Next.js 14 admin dashboard
  api/          → Express API server

packages/
  database/     → Prisma schema & client (PostgreSQL)
  ui/           → Shared UI components (Shadcn-style)
  auth/         → Authentication module
  search/       → Meilisearch integration
  payments/     → Stripe Connect, checkout, escrow
  ai/           → AI assistant, price estimator, moderation
  notifications/→ Notification system
  chat/         → Real-time messaging (Socket.io)
  analytics/    → Analytics tracking
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router), TypeScript
- **Styling**: TailwindCSS, Shadcn UI components
- **Database**: PostgreSQL with Prisma ORM
- **Search**: Meilisearch
- **Payments**: Stripe Connect
- **AI**: OpenAI API with streaming responses
- **Real-time**: Socket.io
- **State**: TanStack Query
- **Monorepo**: Turborepo + pnpm workspaces
- **Deployment**: Vercel

## 🌍 Localization

Supports three languages:
- 🇫🇷 **French** (default)
- 🇬🇧 **English**
- 🇨🇩 **Lingala**

Priority regions: DR Congo (Kinshasa), France, Congo-Brazzaville, Gabon, Ivory Coast.

## ✨ Features

### Marketplace
- Create, buy, and sell listings
- Advanced search with filters (city, category, price, distance)
- Real-time chat between buyers and sellers
- Secure payments with Stripe Connect
- Wallet system with payouts
- Review and rating system

### AI Features
- AI listing description generator
- AI price estimator
- AI content moderation
- AI support chatbot
- Streaming chat responses

### Admin Panel
- Listing moderation
- User management
- Dispute resolution
- Analytics dashboard
- Category management

### Performance
- PWA support with offline fallback
- Image compression
- Mobile-first responsive design
- Optimized for low-bandwidth environments

## 🏁 Getting Started

```bash
# Install dependencies
pnpm install

# Start development servers
pnpm dev

# Build all apps and packages
pnpm build
```

### Environment Variables

Create `.env` files in each app with the required variables:

```env
# Database
DATABASE_URL=postgresql://...

# Stripe
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...

# OpenAI
OPENAI_API_KEY=sk-...

# Meilisearch
MEILISEARCH_HOST=http://localhost:7700
MEILISEARCH_API_KEY=...

# Cloudinary
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

## 📄 License

This project is under the MIT License.

---
*Contact: [Kevin B. / peupleaelionor](https://github.com/peupleaelionor)*
