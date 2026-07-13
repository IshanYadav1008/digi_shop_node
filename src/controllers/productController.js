const Product = require('../models/Product');
const { cloudinary } = require('../config/cloudinary')

exports.createProduct = async (req, res) => {
    
    console.log("BODY =", req.body);
    console.log("FILE =", req.file);
    console.log("USER =", req.user);

    try {
        const { name, description, price, category, stock } = req.body;

        const imageUrl = req.file ? req.file.path : 'default-product.png'

        const newProduct = new Product({
            name,
            description,
            price,
            category,
            stock,
            image : imageUrl,
            createdBy: req.user.id  
        });

        const savedProduct = await newProduct.save();
        res.status(201).json({ message: 'Product created', product: savedProduct });

    } catch (err) {
        console.log('ERROR NAME:', err.name);
        console.log('ERROR MSG:', err.message);
        console.log('FULL ERR:', JSON.stringify(err));
        res.status(500).json({ error: err.message });  // ← message bhi bhejo
    }
};

exports.getAllProducts = async (req, res) => {
    try {
        const { search, category, minPrice, maxPrice } = req.query;

        let query = {};

        if (search) {
            query.name = { $regex: search, $options: 'i' }
        }

        if (category) {
            query.category = category;
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        const products = await Product.find(query);
        res.status(200).json(products);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const product   = await Product.findById(productId)

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json(product);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const productId     = req.params.id;
        const updatedProduct = await Product.findByIdAndUpdate(
            productId,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({ message: 'Product updated', product: updatedProduct });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        if (!product) return res.status(404).json({ message: 'Product not found' })

        // Cloudinary se image delete karo
        if (product.image && product.image !== 'default-product.png') {
            const publicId = product.image.split('/').pop().split('.')[0]
            await cloudinary.uploader.destroy(`digishop_products/${publicId}`)
        }

        await Product.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: 'Product deleted' })

    } catch (err) {
        console.log(err)
        res.status(500).json({ error: 'Internal Server Error' })
    }
}