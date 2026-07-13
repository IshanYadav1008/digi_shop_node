    const express           = require('express');
    const router            = express.Router();
    const productController = require('../controllers/productController');
    const { jwtAuthMiddleware, adminOnly } = require('../middleware/jwtAuth');

    const validate          = require('../middleware/validate');
    const productValidator  = require('../middleware/validators/productValidator');

    const { upload } = require('../config/cloudinary')

    // Public Routes
    router.get('/'   , productController.getAllProducts);
    router.get('/:id', productController.getProductById);

    // Admin Only Routes
    // router.post('/'     , jwtAuthMiddleware, adminOnly, upload.single('image'),
    //                     productValidator, validate, productController.createProduct); 

    // productRoutes.js mein temporarily ye karo
      router.post('/', jwtAuthMiddleware, adminOnly, upload.single('image'), 
                       productController.createProduct);
                        
    router.put('/:id'   , jwtAuthMiddleware, adminOnly, upload.single('image'), 
                        productController.updateProduct);
                        
    router.delete('/:id', jwtAuthMiddleware, adminOnly, productController.deleteProduct);

    module.exports = router;