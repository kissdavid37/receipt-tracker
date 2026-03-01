# Receipt Tracker

A REST API for tracking receipts with runtime validation using Zod, built with Node.js, Express, TypeScript, and PostgreSQL (via Prisma).

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express 5
- **Database:** PostgreSQL (via Prisma)
- **ORM:** Prisma 6.19.2
- **Validation:** Zod
- **Dev server:** nodemon + ts-node
- **File watching:** Nodemon

## Features

- ✅ REST API for managing receipts
- ✅ Runtime validation with Zod schema
- ✅ PostgreSQL database with Prisma ORM
- ✅ TypeScript for type safety
- ✅ Hot reload development server
- ✅ Prisma Studio for database management

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm
- PostgreSQL 12+ installed and running locally

### Installation

1. Install dependencies:

```bash
npm install
```

2. **Set up PostgreSQL:**

**macOS (Homebrew):**
```bash
brew install postgresql@15
brew services start postgresql@15
createdb receipt_tracker
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo -u postgres createdb receipt_tracker
```

**Windows:**
- Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- Run PostgreSQL installer
- Create database `receipt_tracker` using pgAdmin or psql

3. The `.env` is already configured:

```env
PORT=3003
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/receipt_tracker"
```

Update username/password if your PostgreSQL setup is different.

### Database Setup & Development

**First Time Setup:**

```bash
npm run db:setup
```

This will:
1. ✅ Generate Prisma client to `src/generated/`
2. ✅ Run database migrations and create the Receipt table

**Start Development:**

```bash
npm run dev
```

This will:
- ✅ Generate Prisma client
- ✅ Start Express server with hot reload on port 3003
- ✅ Auto-restart on file changes (thanks to nodemon)

### View Database in Prisma Studio

```bash
npx prisma studio
```

Opens Prisma Studio at `http://localhost:5555` where you can:
- ✅ View all receipts
- ✅ Create, edit, or delete records
- ✅ Browse the database schema

**Important:** Prisma Studio requires the database connection to be active (Prisma dev server running).

## API Endpoints

### GET /receipts
Get all receipts from the database.

**Response:**
```json
[
  {
    "id": "clxxxxxx",
    "vendor": "Walmart",
    "date": "2026-03-01T00:00:00Z",
    "total": "50.99",
    "createdAt": "2026-03-01T18:30:00Z",
    "updatedAt": "2026-03-01T18:30:00Z"
  }
]
```

### POST /receipts
Create a new receipt. Validated with Zod schema.

**Request Body:**
```json
{
  "vendor": "Walmart",
  "date": "2026-03-01",
  "total": 50.99
}
```

**Validation Rules:**
- `vendor` (string): Required, minimum 1 character
- `date` (date): Valid ISO date format
- `total` (number): Must be positive and finite

**Response:**
```json
{
  "id": "clxxxxxx",
  "vendor": "Walmart",
  "date": "2026-03-01T00:00:00Z",
  "total": "50.99",
  "createdAt": "2026-03-01T18:30:00Z",
  "updatedAt": "2026-03-01T18:30:00Z"
}
```

**Error Response (Validation Failure):**
```json
{
  "error": "Validation failed",
  "details": [
    {
      "code": "too_small",
      "minimum": 1,
      "type": "string",
      "path": ["vendor"],
      "message": "Vendor name is required"
    }
  ]
}
```

## Project Structure

```
receipt-tracker/
├── prisma/
│   ├── schema.prisma          # Database schema (Receipt model)
│   └── migrations/            # Database migration files
├── src/
│   ├── models/
│   │   └── receipt.ts         # Zod validation schemas
│   ├── services/
│   │   └── receiptService.ts  # Business logic (Zod validation + DB)
│   ├── controllers/
│   │   └── receiptController.ts # HTTP request handlers
│   ├── routes/
│   │   └── receiptRoutes.ts   # API route definitions
│   ├── generated/             # AUTO-GENERATED Prisma client
│   ├── app.ts                 # Express app setup
│   └── server.ts              # Server entry point
├── .env                       # Environment variables
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## Available Scripts

```bash
npm run dev              # ⭐ Start development server with hot reload
npm run db:setup        # Set up database (migrations + Prisma client generation)
npm run db:push         # Push schema changes to database
npm run prisma:generate # Generate/regenerate Prisma client to src/generated/
npm run build           # Build TypeScript to JavaScript (dist/)
npm start               # Run production build
```

**Quick start on fresh clone:**
```bash
npm install
npm run db:setup
npm run dev
```

**View database:**
```bash
npx prisma studio
```

## How Zod Validation Works

1. **Input Validation:** POST request data is validated against `CreateReceiptSchema`
2. **Error Handling:** Invalid data returns 400 with detailed validation errors
3. **Type Safety:** Validated data is type-safe in the service layer
4. **Database:** Valid data is saved to PostgreSQL via Prisma

Example validation error:
```bash
curl -X POST http://localhost:3003/receipts \
  -H "Content-Type: application/json" \
  -d '{"vendor":"","date":"invalid","total":-10}'

# Returns 400 with validation error details
```

## Development

### Generate Prisma Client

After schema changes, regenerate the Prisma client:
```bash
npx prisma generate
```

### Create Database Migrations

After schema changes, create a migration:
```bash
npx prisma migrate dev --name add_feature
```

### Database Queries in Prisma Studio

Use `npx prisma studio` to visually browse and edit data.

## Troubleshooting

### Prisma Studio shows "Cannot fetch data from service"
**Solution:** Make sure `npm run dev:full` or `npx prisma dev` is running in another terminal. Prisma Studio needs an active database connection.

### "Cannot find module '../generated'" error
**Solution:** The Prisma client wasn't generated. Run:
```bash
npm run prisma:generate
```

### Changes to TypeScript files don't auto-reload
**Solution:** Make sure you're running `npm run dev` or `npm run dev:full` (which uses nodemon for file watching).

### Port 3003 already in use
**Solution:** Kill the process on that port or change PORT in `.env`:
```bash
lsof -ti:3003 | xargs kill -9  # Linux/Mac
# Or change PORT=3004 in .env
```

## Notes

- `src/generated/` is auto-generated by Prisma and excluded from git (.gitignore)
- `prisma/migrations/` contains database migration history
- Environment variables are loaded from `.env` via `dotenv`
- All database operations go through Prisma ORM
- Zod validation occurs before any database writes
- Nodemon watches `src/**/*.ts` for automatic server restarts during development