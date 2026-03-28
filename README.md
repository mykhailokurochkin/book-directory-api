# Book Directory API

A robust RESTful API for managing a book collection, built with **Node.js**, **Express**, **TypeScript**, and **PostgreSQL**.

## 🚀 Features

- **Standard CRUD Operations**: GET (all/one), POST, PUT, DELETE.
- **Enterprise-Grade Validation**: Used **Zod** for request schema validation.
- **Modern ORM**: Integrated **Prisma** for type-safe database access and migrations.
- **Seed Script**: Automated database population using the provided example data.
- **Clean Architecture**: Separation of concerns with Routes, Controllers, and Services.

## 🛠 Tech Stack

- **Runtime**: Node.js (>= 18.0.0)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod
- **Security & Logging**: Helmet, Morgan, CORS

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

## 🧪 Testing with curl

### Create a book
```bash
curl -X POST http://localhost:3000/books \
     -H "Content-Type: application/json" \
     -d '{"title": "The Pragmatic Programmer", "authors": ["Andy Hunt"], "status": "PUBLISH"}'
```

---
Built with ❤️ during the technical task.
