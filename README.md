# Receipt Tracker

A REST API for tracking receipts, built with Node.js, Express, TypeScript, and PostgreSQL (via Prisma).

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express 5
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Dev server:** ts-node-dev

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL database

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3005
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/receipt_tracker
```

### Database Setup

```bash
npx prisma migrate dev
npx prisma generate
```

### Running

```bash
# Development (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

## API

| Method | Route      | Description   |
|--------|------------|---------------|
| GET    | /initial   | Health check  |