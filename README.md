# Book Directory API

A robust RESTful API for managing a book collection, built with **Node.js**, **Express**, **TypeScript**, and **PostgreSQL**.

## 🚀 Features

- **Standard CRUD Operations**: GET (all/one), POST, PUT, DELETE.
- **Enterprise-Grade Validation**: Used **Zod** for request schema validation and automatic data transformation.
- **Production-Ready Security**: Integrated **Helmet** for secure headers and **Rate Limiting** to prevent abuse.
- **Data Model Integrity**: Implemented a **Mapper** layer to ensure API responses strictly match the required JSON structure (`_id`, nested date).
- **Modern ORM**: Integrated **Prisma** for type-safe database access and migrations with PostgreSQL.
- **Seed Script**: Automated database population using the provided example data.
- **Clean Architecture**: Separation of concerns with Routes, Controllers, Middlewares, and Schemas.

## 🛠 Tech Stack

- **Runtime**: Node.js (>= 18.0.0)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod
- **Security & Logging**: Helmet, CORS, Express-Rate-Limit, Morgan

## 📋 Prerequisites

- **Node.js** installed on your machine.
- **PostgreSQL** server running locally or accessible via URL.

## ⚙️ Project Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configuration**
   Create a `.env` file in the root directory (you can copy from `.env.example`):
   ```bash
   PORT=3000
   NODE_ENV=development
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
   ```

3. **Database Initialization**
   Run the following commands to create the database schema and generate the Prisma Client:
   ```bash
   # Create the database tables
   npx prisma migrate dev --name init

   # Seed the database with sample data
   npx prisma db seed
   ```

## 🏃 Running the Application

### Development Mode
Runs the server with `tsx watch` for hot-reloading:
```bash
npm run dev
```

### Production Build
Compiles TypeScript to JavaScript (ESM) in the `dist` folder:
```bash
npm run build
npm start
```

## 🛣 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/books` | Retrieve all books |
| **GET** | `/books/:id` | Get book by ID |
| **POST** | `/books` | Create a new book |
| **PUT** | `/books/:id` | Update an existing book |
| **DELETE** | `/books/:id` | Remove a book from the list |

### Sample Data Structure (POST/PUT)
```json
{
  "title": "Clean Code",
  "pageCount": 464,
  "publishedDate": "2008-08-11T00:00:00.000Z",
  "thumbnailUrl": "https://example.com/image.jpg",
  "shortDescription": "A Handbook of Agile Software Craftsmanship",
  "authors": ["Robert C. Martin"],
  "status": "PUBLISH"
}
```

## 📐 Data Architecture & Compliance

To strictly adhere to the provided task requirements, the API implements:
- **Identifier Mapping**: Internal database `id` is automatically mapped to `_id` in all responses.
- **Flexible Date Ingestion**: The API accepts `publishedDate` as both a standard ISO string and the nested `{ date: "..." }` object format used in the example data.
- **Nested Response Formatting**: Dates are returned in the requested nested object structure using a dedicated Mapper layer.
- **Singleton Database Client**: Optimized Prisma connection handling to prevent resource leaks during development.

## 🧪 Testing with curl

### Create a book
```bash
curl -X POST http://localhost:3000/books \
     -H "Content-Type: application/json" \
     -d '{"title": "The Pragmatic Programmer", "authors": ["Andy Hunt"], "status": "PUBLISH"}'
```

---
Built with ❤️ during the technical task.
