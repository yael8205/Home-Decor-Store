
# 🛋️ Home Decor Store: Full-Stack E-Commerce Platform

A full-stack **MERN** (MongoDB, Express, React, Node.js) e-commerce application for a furniture and home-decor store. The platform provides a category-based product catalog, JWT-based authentication with role-based access control, a live shopping cart, and a complete admin panel for inventory management, with a fully localized, RTL Hebrew user interface.

![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-black?logo=jsonwebtokens)
![PrimeReact](https://img.shields.io/badge/UI-PrimeReact-03C4E8)
![Redux](https://img.shields.io/badge/State-Redux%20Toolkit-764ABC?logo=redux&logoColor=white)

## 📑 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technical Highlights](#technical-highlights)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [API Reference](#api-reference)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Product Categories](#product-categories)
- [Access Control](#access-control)
- [Authors](#authors)

## Overview

Customers browse furniture across multiple categories, view detailed product information, and manage a personal shopping cart in real time. Store administrators get a dedicated panel to create, edit, and remove inventory through an interactive data table, completely separate from the customer-facing storefront.

## Key Features

### Client (React)

- Category-driven product catalog (mirrors, consoles, coffee tables, sofas, plant stands, wall art) with switchable list/grid views.
- Product detail modal showing image, description, and stock status (in stock / low stock / out of stock).
- Registration and login flows with inline validation and localized error messaging.
- JWT session management persisted through Redux and `localStorage`, with a confirmation dialog on logout.
- Slide-out shopping cart with live quantity updates, item removal, and running total calculation.
- Admin panel with a searchable, sortable data table supporting multi-select bulk delete and CSV export.
- Full RTL Hebrew interface built with PrimeReact and PrimeFlex.
- Centralized global state via Redux Toolkit (`authSlice`).

### Server (Node / Express)

- REST API built around three core resources: **products**, **users**, and **shopping carts**.
- Password hashing with `bcrypt` and stateless authentication via signed JWTs.
- Two-tier authorization middleware: `verifyJWT` for authenticated users and `verifyJWTAdmin` for admin-only mutations (create / update / delete products).
- MongoDB data layer via Mongoose, with `populate` used to resolve product details directly inside cart entries.
- Origin allow-list CORS configuration.
- Referential cleanup: deleting a product also removes every shopping-cart entry that references it, preventing orphaned records.

## Technical Highlights

- **Stateless auth over sessions:** JWTs carry the user's identity and role, so the API stays stateless and scales horizontally without a server-side session store.
- **Role-based middleware, not route-level checks:** Authorization logic lives in two composable Express middlewares (`verifyJWT`, `verifyJWTAdmin`) rather than being duplicated inside controllers, keeping the admin/user boundary in one place.
- **Client state persisted deliberately:** Only the JWT is stored in `localStorage`. Login status, role, and display name are decoded from the token on demand via `jwt-decode`, avoiding state duplication or drift.
- **Data integrity without a relational database:** `ShoppingCart` documents reference `Product` and `User` via `ObjectId` + `populate`, and product deletion cascades to cart cleanup.
- **Category-based dynamic routing:** A single Products route (`/Products/:category`) drives the entire catalog, filtering a shared dataset client-side instead of duplicating a page per category.

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React 19, React Router 7, Redux Toolkit, PrimeReact, PrimeFlex, Axios, jwt-decode |
| Backend | Node.js, Express 5, Mongoose, bcrypt, jsonwebtoken, cors, dotenv |
| Database | MongoDB |
| Testing | Testing Library, Jest (via react-scripts) |

## Project Structure

```
Project_web/
├── client/                     # React application
│   ├── public/                 # Static assets and product images
│   └── src/
│       ├── components/
│       │   ├── APP/            # Redux store and authSlice
│       │   ├── main/           # HomePage, AdminProduct, ShoppingCurt, SingelProd
│       │   ├── shared/         # Header, Footer, Layout
│       │   ├── user/           # Login, Register
│       │   └── service/        # Helper services (PhotoService)
│       └── App.js              # Route definitions
│
└── server/                     # Express server
    ├── config/                 # Database connection and CORS setup
    ├── controllers/            # Business logic per resource
    ├── middleware/             # JWT verification (user / admin)
    ├── models/                 # Mongoose schemas
    ├── routes/                 # API route definitions
    └── server.js               # Server entry point
```

## Architecture

```
┌──────────────────┐     HTTP / JSON (Axios)     ┌───────────────────┐
│   React Client   │ ──────────────────────────▶ │   Express Server  │
│ (Redux + Router) │ ◀────────────────────────── │ (REST API + JWT)  │
└──────────────────┘                             └─────────┬─────────┘
                                                           │ Mongoose
                                                           ▼
                                                 ┌───────────────────┐
                                                 │      MongoDB      │
                                                 │ Products / Users /│
                                                 │   ShoppingCart    │
                                                 └───────────────────┘
```

## API Reference

### Users: `/api/user`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register a new user | Public |
| POST | `/login` | Authenticate and receive a JWT | Public |

### Products: `/api/product`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | List all products | Public |
| GET | `/:id` | Get a single product | Public |
| POST | `/` | Create a new product | Admin only |
| PUT | `/` | Update an existing product | Admin only |
| DELETE | `/:id` | Delete a product | Admin only |

### Shopping Cart: `/api/shoppingCurt`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get the current user's cart | Authenticated |
| POST | `/:id` | Add or update product quantity in the cart | Authenticated |
| DELETE | `/:id` | Remove a product from the cart | Authenticated |

> Endpoints marked **Authenticated** or **Admin only** require an `Authorization: Bearer <token>` header.

## Screenshots

| Home page | Shopping cart | Admin panel |
|-----------|---------------|-------------|
| ![Home](screenshots/home.png) | ![Cart](screenshots/cart.png) | ![Admin](screenshots/admin.png) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A running MongoDB instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Server

```bash
cd server
npm install
# create a .env file as described in Environment Variables below
npm run dev
```

The API starts on the port defined in `.env` (default `http://localhost:5000`).

### Client

```bash
cd client
npm install
npm start
```

The client runs at `http://localhost:3000`.

## Environment Variables

Create a `.env` file inside `server/` (excluded from version control):

```env
PORT=5000
DATABASE_URI=mongodb://localhost:27017/project
ACCESS_TOKEN_SECRET=<a long, unique secret string for signing JWTs>
```

## Product Categories

| Database key | Display name |
|--------------|--------------|
| `mirror` | Mirrors |
| `console` | Consoles |
| `dresser` | Coffee tables |
| `sofa` | Sofas |
| `pot` | Plant stands |
| `picture` | Wall art |
| `all` | All products |

## Access Control

| Role | Permissions |
|------|-------------|
| Guest | Browse the product catalog |
| User | Browse, add to cart, and manage their personal cart |
| Admin | All user permissions, plus create, update, and delete products via the admin panel |

## Authors

Developed by **Yael Segal** ([yael8205](https://github.com/yael8205)) and **Mali** ([mali8573](https://github.com/mali8573)).
