import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaTrash, FaMinus, FaPlus, FaArrowRight } from 'react-icons/fa';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handlePayment = async () => {
        if (!user) {
            alert("Please login to checkout");
            navigate('/login');
            return;
        }

        try {
            const amount = getCartTotal();
            if (amount === 0) return alert("Cart is empty");

            // 1. Create Order in DB
            const orderData = {
                orderItems: cart.map(item => ({
                    name: item.product.name,
                    quantity: item.quantity,
                    image: item.product.image.startsWith('http') ? item.product.image : `http://localhost:5000${item.product.image}`,
                    price: item.product.price,
                    product: item.product._id || item.product,
                })),
                shippingAddress: {
                    address: "123 Main St",
                    city: "City",
                    postalCode: "123456",
                    country: "Country",
                },
                paymentMethod: "Stripe",
                itemsPrice: amount,
                taxPrice: 0,
                shippingPrice: 0,
                totalPrice: amount,
            };

            const createOrderRes = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify(orderData)
            });
            const createdOrder = await createOrderRes.json();

            if (!createdOrder._id) {
                throw new Error("Failed to create order");
            }

            // 2. Create Stripe Session
            const checkoutRes = await fetch('http://localhost:5000/api/payment/checkout', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    orderId: createdOrder._id,
                    cartItems: cart
                })
            });

            const checkoutData = await checkoutRes.json();

            if (checkoutData.success && checkoutData.url) {
                // 3. Redirect to Stripe
                window.location.href = checkoutData.url;
            } else {
                alert(checkoutData.message || "Error creating checkout session");
            }

        } catch (error) {
            console.error("Payment Error: ", error);
            alert("Payment failed: " + error.message);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                    <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                    <Link
                        to="/products"
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-black hover:bg-gray-800 transition-colors"
                    >
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Cart Items */}
                    <div className="flex-grow">
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                            <ul className="divide-y divide-gray-200">
                                {cart.map((item) => (
                                    <li key={item.product._id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                                        <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
                                            <img
                                                src={item.product.image && item.product.image.startsWith('http') ? item.product.image : (item.product.image ? `http://localhost:5000${item.product.image}` : 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800')}
                                                alt={item.product.name}
                                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800'; }}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="flex-grow text-center sm:text-left">
                                            <h3 className="text-lg font-medium text-black">
                                                <Link to={`/products/${item.product.category}/${item.product._id}`} className="hover:underline">
                                                    {item.product.name}
                                                </Link>
                                            </h3>
                                            <p className="mt-1 text-sm text-black">{item.product.category}</p>
                                            <p className="mt-1 text-sm font-medium text-black">${item.product.price}</p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center border border-gray-300 rounded-lg">
                                                <button
                                                    onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                                    className="p-2 hover:bg-gray-100 transition-colors"
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <FaMinus size={12} className="text-black" />
                                                </button>
                                                <span className="px-4 py-1 font-medium text-black">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                                    className="p-2 hover:bg-gray-100 transition-colors"
                                                >
                                                    <FaPlus size={12} className="text-black" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.product._id)}
                                                className="text-red-500 hover:text-red-700 p-2 transition-colors"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-96 flex-shrink-0">
                        <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                            <h2 className="text-lg font-medium text-black mb-6">Order Summary</h2>

                            <div className="space-y-4">
                                <div className="flex justify-between text-base text-black">
                                    <p>Subtotal</p>
                                    <p>${getCartTotal()}</p>
                                </div>
                                <div className="flex justify-between text-base text-black">
                                    <p>Shipping</p>
                                    <p className="text-green-600">Free</p>
                                </div>
                                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-black">
                                    <p>Total</p>
                                    <p>${getCartTotal()}</p>
                                </div>
                            </div>

                            <button
                                onClick={handlePayment}
                                className="w-full mt-8 bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                            >
                                Pay Now <FaArrowRight size={14} />
                            </button>

                            <p className="mt-4 text-xs text-center text-gray-500">
                                Secure checkout powered by Stripe
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
