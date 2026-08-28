require('dotenv').config();

const express   = require ('express')
const app       = express()
const cors      = require('cors');
const connectDB = require('./src/config/db');
const PORT      = process.env.PORT || 3000

const allowedOrigins = process.env.FRONTEND_URLS
  .split(",")
  .map(origin => origin.trim());

app.use(cors({
  origin: function (origin, callback) {

    // Postman, Thunder Client, curl etc.
    if (!origin) {
      return callback(null, true);
    }

    // Allowed Frontend URLs
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    // Block all other origins
    return callback(new Error("Not allowed by CORS"));
  }
}));

const logRequest = (req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.path}`);
    next();
  };  
app.use(express.json());
app.use(logRequest);

// Root Route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'DigiShop Backend API is running 🚀'
    });
});

const userRoutes = require('./src/routes/userRoutes');
app.use('/user', userRoutes);

const productRoutes = require('./src/routes/productRoutes');
app.use('/product', productRoutes);

const cartRoutes = require('./src/routes/cartRoutes');
app.use('/cart', cartRoutes);

const orderRoutes = require('./src/routes/orderRoutes');
app.use('/order', orderRoutes);

const errorHandler = require('./src/middleware/errorHandler');
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
};

startServer();