# DigiShop Backend

A production-ready REST API for an e-commerce platform built with **Node.js**, 
**Express.js**, and **MongoDB**. The backend provides secure authentication, 
product management, cart management, order processing, image uploads, and 
role-based access control.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=jsonwebtokens)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)

---

# Live Links

|    Resource            |                       Link                          |
|------------------------|-----------------------------------------------------|
| 🌐 Frontend            | https://digi-shop-react.vercel.app                  |
| 🚀 Backend API         | https://digi-shop-node.onrender.com                 |
| 💻 Frontend Repository | https://github.com/IshanYadav1008/digishop-frontend |

---

## System Architecture

                                    DigiShop Architecture

                                         👤 User
                                            │
                                            │ HTTPS
                                            ▼
                    ┌──────────────────────────────────────────┐
                    │      React Frontend (Vercel)             │
                    │------------------------------------------│
                    │ • React.js                              │
                    │ • React Router                          │
                    │ • Axios                                 │
                    │ • Local Storage (JWT Token)             │
                    └──────────────────────────────────────────┘
                                            │
                                    REST API Calls
                                            │
                                            ▼
                ┌────────────────────────────────────────────────────┐
                │         Node.js + Express.js Backend               │
                │----------------------------------------------------│
                │ • JWT Authentication                               │
                │ • User Management                                  │
                │ • Product Management                               │
                │ • Cart Management                                  │
                │ • Order Management                                 │
                │ • Role-Based Authorization                         │
                │ • Express Validator                                │
                └────────────────────────────────────────────────────┘
                   │                  │                    │
                   │                  │                    │
                   ▼                  ▼                    ▼
        ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
        │ MongoDB Atlas  │  │ Cloudinary     │  │ Razorpay API   │
        │----------------│  │----------------│  │----------------│
        │ Users          │  │ Product Images │  │ Payment Create │
        │ Products       │  │ Image Storage  │  │ Verify Payment │
        │ Cart           │  └────────────────┘  └────────────────┘
        │ Orders         │
        └────────────────┘

---

# Features

### Authentication

- User Registration & Login
- JWT Authentication
- Role-Based Authorization (Admin & User)
- Password Hashing using Bcrypt

### Product Management

- Product CRUD Operations
- Cloudinary Image Upload
- Product Search
- Category Filtering
- Price Filtering
- Stock Management

### Cart & Orders

- Cart Management
- Real-time Stock Updates
- Order Placement
- Order Status Tracking

### Security

- Express Validator
- Protected Routes
- Environment Variables
- Password Encryption

---

# Tech Stack

| Technology        | Purpose               |
|-------------------|-----------------------|
| Node.js           | Runtime Environment   |
| Express.js        | Backend Framework     |
| MongoDB           | Database              |
| Mongoose          | ODM                   |
| JWT               | Authentication        |
| Bcrypt            | Password Hashing      |
| Cloudinary        | Image Storage         |
| Multer            | File Upload           |
| Express Validator | Request Validation    |
| dotenv            | Environment Variables |

---

# Project Structure

```
src
│
├── config
│   ├── db.js
│   └── cloudinary.js
│
├── controllers
│   ├── userController.js
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
│
├── middleware
│   ├── jwtAuth.js
│   ├── errorHandler.js
│   ├── validate.js
│   └── validators
│       └── productValidator.js
│
├── models
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
│
├── routes
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
│
├── scripts
│   └── seedAdmin.js
│
└── utils
    └── generateToken.js
```

---

# Installation

```bash
# Clone repository
git clone https://github.com/IshanYadav1008/digishop-backend.git

# Navigate to project
cd digishop-backend

# Install dependencies
npm install

# Create .env file

# Start development server
npm run dev
```

---

# Environment Variables

Create a `.env` file.

```env
PORT=3000

MONGODB_URL=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

Seed Admin

```bash
node src/scripts/seedAdmin.js
```

---

# Scripts

```bash
npm run dev      # Development

npm start        # Production
```

---

# API Endpoints

## Authentication

| Method | Endpoint           | Access |
|--------|--------------------|--------|
| POST   | /user/signup       | Public |
| POST   | /user/login        | Public |
| POST   | /user/create-admin | Admin  |

---

## Users

| Method | Endpoint      | Access    |
|--------|---------------|-----------|
| GET    | /user         | Admin     |
| GET    | /user/profile | User      |
| PUT    | /user/:id     | User      |
| DELETE | /user/account | User      |
| DELETE | /user/:id     | Admin     |

---

## Products

| Method | Endpoint     | Access |
|--------|--------------|--------|
| GET    | /product     | Public |
| GET    | /product/:id | Public |
| POST   | /product     | Admin  |
| PUT    | /product/:id | Admin  |
| DELETE | /product/:id | Admin  |

---

## Cart

| Method | Endpoint  | Access |
|--------|-----------|--------|
| GET    | /cart     | User   |
| POST   | /cart     | User   |
| PUT    | /cart/:id | User   |
| DELETE | /cart/:id | User   |

---

## Orders

| Method | Endpoint          | Access      |
|--------|-------------------|-------------|
| POST   | /order            | User        |
| GET    | /order/my-orders  | User        |
| PUT    | /order/cancel/:id | User        |
| GET    | /order            | Admin       |
| PUT    | /order/status/:id | Admin       |

---

# Security

- JWT Authentication
- Role-Based Authorization
- Password Hashing with Bcrypt
- Protected Routes
- Request Validation using Express Validator
- Environment Variables using dotenv

---

# Future Improvements

- Product Reviews
- Wishlist
- Email Notifications
- Order Invoice Generation
- Docker Support

---

# Author

**Ishan Yadav**

- GitHub: https://github.com/IshanYadav1008
- LinkedIn: https://www.linkedin.com/in/ishan-yadav-969b15120
