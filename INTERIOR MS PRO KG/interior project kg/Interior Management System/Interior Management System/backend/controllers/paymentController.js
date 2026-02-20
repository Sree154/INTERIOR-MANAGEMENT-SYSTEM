const dotenv = require('dotenv');
dotenv.config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');

const checkout = async (req, res) => {
    try {
        const { orderId, cartItems } = req.body;

        if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('YOUR_STRIPE_SECRET_KEY')) {
            console.warn("Stripe Checkout: Simulation Mode Active (Using placeholder keys)");
            return res.status(200).json({
                success: true,
                url: `${process.env.FRONTEND_URL}/orders?payment_success=true&orderId=${orderId}`,
                isSimulated: true
            });
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: cartItems.map(item => {
                if (!item.product) {
                    throw new Error(`Product data missing for item in cart`);
                }
                return {
                    price_data: {
                        currency: 'inr',
                        product_data: {
                            name: item.product.name || 'Product',
                        },
                        unit_amount: (item.product.price || 0) * 100,
                    },
                    quantity: item.quantity || 1,
                };
            }),
            mode: 'payment',
            success_url: `${process.env.FRONTEND_URL}/orders?payment_success=true&orderId=${orderId}`,
            cancel_url: `${process.env.FRONTEND_URL}/cart?payment_cancel=true`,
            metadata: {
                orderId
            }
        });

        res.status(200).json({
            success: true,
            url: session.url
        });
    } catch (error) {
        console.error("Stripe Checkout Error:", error);

        // Handle Stripe Authentication Errors explicitly
        if (error.type === 'StripeAuthenticationError' || error.message.includes('Invalid API Key')) {
            return res.status(401).json({
                success: false,
                message: "Invalid Stripe API Key. Please update your backend/.env with a valid Secret Key from your Stripe Dashboard."
            });
        }

        res.status(500).json({
            success: false,
            message: "Error creating Stripe session. Please check your server logs."
        });
    }
};

const paymentVerification = async (req, res) => {
    try {
        const { orderId, paymentId, paymentStatus, paymentDetails } = req.body;

        const order = await Order.findById(orderId);
        if (order) {
            order.isPaid = true;
            order.paidAt = Date.now();
            order.paymentStatus = 'Paid';
            order.orderStatus = 'Processing';
            order.paymentResult = {
                id: paymentId || (paymentDetails?.id) || 'simulated_payment_id',
                status: paymentStatus || (paymentDetails?.status) || 'success',
                update_time: Date.now().toString(),
                email_address: paymentDetails?.email_address || order.paymentResult?.email_address,
            };
            await order.save();
            res.status(200).json({ success: true, order });
        } else {
            res.status(404).json({ success: false, message: "Order not found" });
        }
    } catch (error) {
        console.error("Payment Verification Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getKey = (req, res) => {
    res.status(200).json({ key: process.env.STRIPE_PUBLISHABLE_KEY });
};

module.exports = {
    checkout,
    paymentVerification,
    getKey
};
