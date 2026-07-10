const Cart    = require('../models/Cart');
const Product = require('../models/Product');

exports.addToCart = async (req, res) => {
    try {
        const userId    = req.user.id;  // JWT se
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (product.stock < quantity) {
            return res.status(400).json({ message: 'Insufficient stock' });
        }

        let cart = await Cart.findOne({ user: userId });

        if (!cart) {
            cart = new Cart({
                user : userId,
                items: [{ product: productId, quantity }]
            });

        } else {
            const itemIndex = cart.items.findIndex(
                item => item.product.toString() === productId
            );

            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({ product: productId, quantity });
            }
        }

        product.stock -= quantity;
        await product.save();

        const savedCart = await cart.save();
        res.status(200).json({ message: 'Added to cart', cart: savedCart });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findOne({ user: userId })
            .populate('items.product', 'name price image');

        if (!cart) {
            return res.status(404).json({ message: 'Cart is empty' });
        }

        res.status(200).json(cart);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.updateQuantity = async (req, res) => {
    try {
        const userId       = req.user.id;
        const itemId       = req.params.id;
        const { quantity } = req.body;

        const cart = await Cart.findOne({ user: userId });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        const item = cart.items.id(itemId);
        if (!item) return res.status(404).json({ message: 'Item not found' });

        const product    = await Product.findById(item.product);
        const difference = quantity - item.quantity;

        if (product.stock < difference) {
            return res.status(400).json({ message: 'Insufficient stock' });
        }

        product.stock -= difference;
        await product.save();

        item.quantity = quantity;
        await cart.save();

        res.status(200).json({ message: 'Quantity updated', cart });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const itemId = req.params.id;

        const cart = await Cart.findOne({ user: userId });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        const item = cart.items.find(
            item => item._id.toString() === itemId
        );
        if (!item) return res.status(404).json({ message: 'Item not found' });

        const product    = await Product.findById(item.product);
        product.stock   += item.quantity;
        await product.save();

        cart.items = cart.items.filter(
            item => item._id.toString() !== itemId
        );

        await cart.save();
        res.status(200).json({ message: 'Item removed', cart });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};