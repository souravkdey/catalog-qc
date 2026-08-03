# Catalog Management & Quality Control System

A full-stack MERN application for managing product catalogs with quality control features.

The application allows administrators to manage products and variants, import products through CSV files, validate catalog data, and track product changes through an activity log.

---

## Features

- JWT authentication
- Role-based authorization
- Product management
- Product variants with price and stock
- Product search and stock filtering
- Bulk CSV import
- CSV validation and error reporting
- Product activity log
- Responsive UI

---

## Tech Stack

### Frontend

- React
- Vite
- Axios
- CSS

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- csv-parser

### Testing

- Jest
- MongoDB Memory Server

---

## Project Structure

```text
catalog-qc/
├── backend/
└── frontend/
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/souravkdey/catalog-qc.git
cd catalog-qc
```

### Backend

```bash
cd backend
npm install
npm run seed
npm run dev
```

The seed script creates the default administrator account used for the demo.

### Frontend

Open a new terminal:

```bash
cd catalog-qc/frontend
npm install
npm run dev
```

---

## Environment Variables

### Backend

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3001
```

### Frontend

```env
VITE_API_URL=http://localhost:3001
```

---

## Live Demo

**Frontend:** https://catalog-qc-eight.vercel.app

**Backend API:** https://catalog-qc-backend.onrender.com

---

## Demo Login

**Email:** `admin@catalogqc.local`

**Password:** `CatalogAdmin@123`

---

## Future Improvements

- Product images
- Pagination
- Advanced filtering
- Dashboard analytics
