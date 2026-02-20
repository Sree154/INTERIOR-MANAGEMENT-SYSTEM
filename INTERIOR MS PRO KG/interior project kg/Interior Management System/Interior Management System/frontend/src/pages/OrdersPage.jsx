import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaBox, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';

const OrdersPage = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const location = useLocation();
    const navigate = useNavigate();
    const { clearCart } = useCart();
    const [verifying, setVerifying] = useState(false);

    useEffect(() => {
        const query = new URLSearchParams(location.search);
        const paymentSuccess = query.get('payment_success');
        const orderId = query.get('orderId');
        const sessionId = query.get('session_id');

        const verifyPayment = async () => {
            if (paymentSuccess === 'true' && orderId) {
                setVerifying(true);
                try {
                    const res = await fetch('http://localhost:5000/api/payment/paymentverification', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${user.token}`,
                        },
                        body: JSON.stringify({
                            orderId,
                            paymentId: sessionId || 'simulated_' + Math.random().toString(36).substring(7)
                        }),
                    });
                    const data = await res.json();
                    if (data.success) {
                        clearCart();
                        // Remove query params from URL
                        navigate('/orders', { replace: true });
                        fetchOrders();
                    }
                } catch (error) {
                    console.error("Verification error:", error);
                } finally {
                    setVerifying(false);
                }
            }
        };

        const fetchOrders = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/orders/myorders', {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                });
                const data = await res.json();
                setOrders(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching orders:", error);
                setLoading(false);
            }
        };

        if (user) {
            if (paymentSuccess === 'true' && orderId) {
                verifyPayment();
            } else {
                fetchOrders();
            }
        }
    }, [user, location.search, navigate, clearCart]);

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <p>Please login to view your orders.</p>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                        <FaBox className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
                        <p className="text-gray-500 mb-6">Looks like you haven't placed any orders yet.</p>
                        <Link
                            to="/products"
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-black hover:bg-gray-800 transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                                <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
                                    <div>
                                        <p className="text-sm text-gray-500">Order ID</p>
                                        <p className="font-medium text-gray-900">#{order._id.substring(order._id.length - 8).toUpperCase()}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Date</p>
                                        <p className="font-medium text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Total</p>
                                        <p className="font-medium text-gray-900">${order.totalPrice}</p>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-gray-500">Payment:</span>
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium 
                                                ${(order.paymentStatus === 'Paid' || order.isPaid) ? 'bg-green-100 text-green-800' :
                                                    order.paymentStatus === 'Failed' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {(order.paymentStatus === 'Paid' || order.isPaid) ? <FaCheckCircle size={12} /> :
                                                    order.paymentStatus === 'Failed' ? <FaTimesCircle size={12} /> : <FaClock size={12} />}
                                                {order.paymentStatus || (order.isPaid ? 'Paid' : 'Pending')}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-gray-500">Order:</span>
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium 
                                                ${order.orderStatus === 'Delivered' ? 'bg-blue-100 text-blue-800' :
                                                    order.orderStatus === 'Processing' ? 'bg-indigo-100 text-indigo-800' :
                                                        order.orderStatus === 'Cancelled' ? 'bg-gray-100 text-gray-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {order.orderStatus === 'Delivered' ? <FaCheckCircle size={12} /> :
                                                    order.orderStatus === 'Processing' ? <FaClock size={12} /> :
                                                        order.orderStatus === 'Cancelled' ? <FaTimesCircle size={12} /> : <FaClock size={12} />}
                                                {order.orderStatus || (order.isDelivered ? 'Delivered' : 'Pending')}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flow-root">
                                        <ul className="-my-6 divide-y divide-gray-200">
                                            {order.orderItems.map((item) => (
                                                <li key={item.product} className="py-6 flex">
                                                    <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                                                        <img
                                                            src={item.image && item.image.startsWith('http') ? item.image : (item.image ? `http://localhost:5000${item.image}` : 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800')}
                                                            alt={item.name}
                                                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800'; }}
                                                            className="w-full h-full object-center object-cover"
                                                        />
                                                    </div>
                                                    <div className="ml-4 flex-1 flex flex-col">
                                                        <div>
                                                            <div className="flex justify-between text-base font-medium text-gray-900">
                                                                <h3>
                                                                    <Link to={`/products/${item.product}`}>
                                                                        {item.name}
                                                                    </Link>
                                                                </h3>
                                                                <p className="ml-4">${item.price}</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex-1 flex items-end justify-between text-sm">
                                                            <p className="text-gray-500">Qty {item.quantity}</p>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    {order.isPaid && (
                                        <div className="mt-6 border-t border-gray-100 pt-4">
                                            <p className="text-sm text-green-600 font-medium flex items-center gap-2">
                                                <FaCheckCircle /> Payment Successful (ID: {order.paymentResult?.id})
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrdersPage;
