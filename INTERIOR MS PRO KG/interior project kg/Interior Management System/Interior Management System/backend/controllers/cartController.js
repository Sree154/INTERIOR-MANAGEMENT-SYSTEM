const User = require('../models/User');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('cart.product');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // Filter out null products (in case product was deleted)
        const cartItems = (user.cart || []).filter(item => item.product !== null);
        res.json(cartItems);
    } catch (error) {
        console.error("Get cart error:", error);
        res.status(500).json({ message: error.message, stack: error.stack });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        if (!productId) {
            return res.status(400).json({ message: 'Product ID is required' });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Initialize cart if it doesn't exist
        if (!user.cart) {
            user.cart = [];
        }

        // Filter out null/invalid products from the cart before processing
        // Check if item.product exists (is likely an ObjectId)
        user.cart = user.cart.filter(item => item.product);

        const itemIndex = user.cart.findIndex(item => item.product.toString() === productId);

        if (itemIndex > -1) {
            user.cart[itemIndex].quantity += quantity || 1;
        } else {
            user.cart.push({ product: productId, quantity: quantity || 1 });
        }

        await user.save();

        // Populate and return
        const updatedUser = await User.findById(req.user._id).populate('cart.product');
        // Filter out any products that might have been deleted from the Product collection 
        // (populate returns null for those)
        const validCartItems = (updatedUser.cart || []).filter(item => item.product != null);

        res.json(validCartItems);
    } catch (error) {
        console.error("Add to cart error:", error);
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Filter out null/invalid products first
        user.cart = (user.cart || []).filter(item => item.product);

        user.cart = user.cart.filter(item => item.product.toString() !== req.params.id);

        await user.save();
        const updatedUser = await User.findById(req.user._id).populate('cart.product');
        const validCartItems = (updatedUser.cart || []).filter(item => item.product != null);
        res.json(validCartItems);
    } catch (error) {
        console.error("Remove from cart error:", error);
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        user.cart = [];
        await user.save();
        res.json(user.cart);
    } catch (error) {
        console.error("Clear cart error:", error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
// @access  Private
const updateCartQuantity = async (req, res) => {
    try {
        const { quantity } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const itemIndex = user.cart.findIndex(item => item.product.toString() === req.params.id);

        if (itemIndex > -1) {
            user.cart[itemIndex].quantity = quantity;
            await user.save();
        }

        const updatedUser = await User.findById(req.user._id).populate('cart.product');
        const validCartItems = (updatedUser.cart || []).filter(item => item.product != null);
        res.json(validCartItems);
    } catch (error) {
        console.error("Update cart error:", error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getCart, addToCart, removeFromCart, clearCart, updateCartQuantity };
