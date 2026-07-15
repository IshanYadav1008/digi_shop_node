# DigiShop — Backend API

A full-featured REST API for an e-commerce application built with 
Node.js, Express, and MongoDB.

=============================================================================

## 🚀 Live URL
Coming Soon

## 1. Tech Stack
----------------

| Technology       | Usage                 |
|------------------|-----------------------|
| Node.js          | Runtime               |
| Express.js       | Framework             |
| MongoDB          | Database              |
| Mongoose         | ODM                   |
| JWT              | Authentication        |
| Bcrypt           | Password Hashing      |
| Cloudinary       | Image Storage         |
| Multer           | File Upload           |
| dotenv           | Environment Variables |
|Express Validator | Input Validation      |

=============================================================================

## 2. Features
--------------

- Role Based Access Control — Admin & User
- JWT Authentication with protected routes
- Password hashing with Bcrypt
- Product management with image upload via Cloudinary
- Stock management — auto updates on cart actions
- Cart management with real-time stock updates
- Order management with status tracking
- Search and filter products by name, category, price range
- Input validation with Express Validator


🖼️ Image Upload
---------------
- Product images are uploaded via Multer and stored on Cloudinary.
- Supported formats — jpg, jpeg, png, webp
- Images are auto resized to 800x800px
- Send image as form-data with key "image"

=============================================================================

## 3. Environment Variables
---------------------------
PORT=3000
MONGODB_URL_LOCAL=your_mongodb_url
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret

# Seed first admin
node src/scripts/seedAdmin.js

# Start server
npm run dev

=============================================================================

## 4. Add "API Documentation"
-----------------------------
## 📖 API Documentation

. All API endpoints return JSON responses.

. Authentication is handled using JWT tokens.

. Protected routes require: Authorization: Bearer <JWT_TOKEN>

=============================================================================

## 5. Add "Error Handling"
--------------------------
## ⚠️ Error Handling

Standard HTTP status codes are used.

- 200 — Success
- 201 — Resource Created
- 400 — Bad Request
- 401 — Unauthorized
- 403 — Forbidden
- 404 — Not Found
- 500 — Internal Server Error

=============================================================================

## 6. Security
--------------
- Passwords hashed using Bcrypt
- JWT Authentication
- Protected Routes
- Role Based Authorization
- Environment Variables using dotenv

=============================================================================

## 7. Add "Future Improvements"
-------------------------------
## 🚀 Future Improvements

- Product Reviews
- Wishlist
- Payment Gateway Integration
- Email Notifications
- Order Invoice
- Docker Support

=============================================================================

## 8. Setup & Installation
--------------------------
# Clone the repository
git clone https://github.com/IshanYadav1008/digi_shop_node.git

# Go to project folder
cd digi_shop_node

# Install dependencies
npm install

# Create .env file
touch .env

=============================================================================

## 9. Add Scripts Section
-------------------------
npm run dev      # Start development server

npm start        # Start production server

npm test         # Run tests (if available)

=============================================================================

## 10. Project Structure
-----------------------
src/
├── config/
|   └── cloudinary.js
│   └── db.js
|   
├── controllers/
│   ├── userController.js
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
|
├── middleware/
|   ── validators/
|      └── productValidator.js
|   └── errorHandler.js
│   └── jwtAuth.js
|   └── validate.js
|
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
|
├── routes/
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
|
└── scripts/
|   └── seedAdmin.js
|
└── utils/
    └── generateToken.js

=============================================================================

## 11. API Endpoints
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

## 🔑 Authentication
--------------------
Protected routes require a JWT token in the Authorization header.

Authorization: Bearer <your_jwt_token>

=============================================================================

## 12. Add Live Demo Section
----------------------------

## 🌐 Live Demo

Backend
-------
## 🌐 Live API: 
https://digi-shop-node.onrender.com

## 🌍 Live Frontend
https://digi-shop-react.vercel.app

## 🖥️ Frontend Repository
https://github.com/IshanYadav1008/digi_shop_react


## 👤 Author: Ishan Yadav