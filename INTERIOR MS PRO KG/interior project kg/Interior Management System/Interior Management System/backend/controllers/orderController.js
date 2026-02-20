const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400).json({ message: 'No order items' });
        return;
    }

    if (!shippingAddress || !paymentMethod) {
        res.status(400).json({ message: 'Shipping address and payment method are required' });
        return;
    }

    // Filter valid items if needed, mostly handled by frontend/cart controller but good to be safe
    const validOrderItems = orderItems.filter(item => item.product);

    if (validOrderItems.length === 0) {
        res.status(400).json({ message: 'No valid order items found' });
        return;
    }

    const order = new Order({
        orderItems: validOrderItems,
        user: req.user._id,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
    const orders = await Order.find({}).populate('user', 'id name');
    res.json(orders);
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        order.orderStatus = req.body.orderStatus || order.orderStatus;
        order.paymentStatus = req.body.paymentStatus || order.paymentStatus;

        // Sync with booleans for backward compatibility
        if (order.paymentStatus === 'Paid') {
            order.isPaid = true;
            if (!order.paidAt) order.paidAt = Date.now();
        } else if (order.paymentStatus === 'Failed') {
            order.isPaid = false;
        }

        if (order.orderStatus === 'Delivered') {
            order.isDelivered = true;
            if (!order.deliveredAt) order.deliveredAt = Date.now();
        } else if (order.orderStatus === 'Cancelled') {
            order.isDelivered = false;
        }

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

module.exports = { addOrderItems, getMyOrders, getAllOrders, updateOrderStatus };
