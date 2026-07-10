# DigiShop — Backend API

A full-featured REST API for an e-commerce application built with Node.js, Express, and MongoDB.

## 🚀 Live URL
Coming Soon

## 🛠️ Tech Stack

| Technology | Usage            |
|------------|------------------|
| Node.js    | Runtime          |
| Express.js | Framework        |
| MongoDB    | Database         |
| Mongoose   | ODM              |
| JWT        | Authentication   |
| Bcrypt     | Password Hashing |

## ✨ Features

- Role Based Access Control — Admin & User
- JWT Authentication with protected routes
- Password hashing with Bcrypt
- Product management with stock tracking
- Cart management with real-time stock updates
- Order management with status tracking
- Search and filter products

## 📁 Project Structure
-----------------------
src/
├── config/
│   └── db.js
├── controllers/
│   ├── userController.js
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
├── middleware/
│   └── jwtAuth.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
├── routes/
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
└── scripts/
    └── seedAdmin.js

## 🔗 API Endpoints
-------------------
### Auth Routes

| Method | Endpoint           | Access | Description       |
|--------|--------------------|--------|-------------------|
| POST   | /user/signup       | Public | Register new user |
| POST   | /user/login        | Public | Login user        |
| POST   | /user/create-admin | Admin  | Create new admin  |

### User Routes

| Method | Endpoint        | Access | Description          |
|--------|-----------------|--------|----------------------|
| GET    | /user           | Admin  | Get all users        |
| GET    | /user/profile   | User   | Get own profile      |
| PUT    | /user/:id       | User   | Update profile       |
| DELETE | /user/account   | User   | Delete own account   |
| DELETE | /user/:id       | Admin  | Delete any user      |

### Product Routes

| Method | Endpoint      | Access | Description       |
|--------|---------------|--------|-------------------|
| GET    | /product      | Public | Get all products  |
| GET    | /product/:id  | Public | Get single product|
| POST   | /product      | Admin  | Create product    |
| PUT    | /product/:id  | Admin  | Update product    |
| DELETE | /product/:id  | Admin  | Delete product    |

### Cart Routes

| Method | Endpoint   | Access | Description        |
|--------|------------|--------|--------------------|
| GET    | /cart      | User   | Get cart           |
| POST   | /cart      | User   | Add to cart        |
| PUT    | /cart/:id  | User   | Update quantity    |
| DELETE | /cart/:id  | User   | Remove from cart   |

### Order Routes

| Method | Endpoint              | Access | Description         |
|--------|-----------------------|--------|---------------------|
| POST   | /order                | User   | Place order         |
| GET    | /order/my-orders      | User   | Get own orders      |
| PUT    | /order/cancel/:id     | User   | Cancel order        |
| GET    | /order                | Admin  | Get all orders      |
| PUT    | /order/status/:id     | Admin  | Update order status |

## ⚙️ Setup & Installation
-------------------------
# Clone the repository
git remote add origin https://github.com/IshanYadav1008/digi_shop_node.git

# Go to project folder
cd digi_shop_node

# Install dependencies
npm install

# Create .env file
touch .env

# Add environment variables in .env
PORT=3000
MONGODB_URL_LOCAL=your_mongodb_url
JWT_SECRET=your_jwt_secret

# Seed first admin
node src/scripts/seedAdmin.js

# Start server
npm run dev

## 🔐 Environment Variables
---------------------------
PORT=3000
MONGODB_URL_LOCAL=your_mongodb_url
JWT_SECRET=your_jwt_secret
```

## 👤 Author: Ishan Yadav