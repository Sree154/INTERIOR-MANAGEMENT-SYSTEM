import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProduct } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';
import { FaBox, FaEdit, FaTrash, FaPlus, FaCloudUploadAlt, FaCheck, FaTimes, FaSearch, FaHistory, FaCheckCircle, FaClock, FaTimesCircle, FaMoneyBillWave } from 'react-icons/fa';

const AdminPanel = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { products, fetchProducts } = useProduct();
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Living',
        description: '',
        image: null,
        featured: false,
    });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState('products'); // 'products' or 'orders'
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);

    const fetchOrders = async () => {
        setOrdersLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/orders', {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            const data = await res.json();
            setOrders(data);
        } catch (err) {
            console.error('Error fetching orders:', err);
        } finally {
            setOrdersLoading(false);
        }
    };

    useEffect(() => {
        if (user && user.role === 'admin') {
            fetchOrders();
        }
    }, [user]);

    const updateStatus = async (orderId, updates) => {
        try {
            const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify(updates),
            });
            if (res.ok) {
                const updatedOrder = await res.json();
                setOrders(orders.map(o => o._id === orderId ? updatedOrder : o));
            }
        } catch (err) {
            console.error('Error updating status:', err);
        }
    };

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
        }
    }, [user, navigate]);

    const handleInputChange = (e) => {
        if (e.target.name === 'image') {
            setFormData({ ...formData, image: e.target.files[0] });
        } else if (e.target.name === 'featured') {
            setFormData({ ...formData, featured: e.target.checked });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            let imageUrl = formData.image;
            if (formData.image && typeof formData.image !== 'string') {
                const uploadData = new FormData();
                uploadData.append('image', formData.image);
                const uploadRes = await fetch('http://localhost:5000/api/products/upload', {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                    body: uploadData,
                });
                imageUrl = await uploadRes.text();
            }

            const productData = {
                name: formData.name,
                price: formData.price,
                category: formData.category,
                description: formData.description,
                image: imageUrl,
                featured: formData.featured,
            };

            const url = editingId
                ? `http://localhost:5000/api/products/${editingId}`
                : 'http://localhost:5000/api/products';

            const method = editingId ? 'PUT' : 'POST';

            await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify(productData),
            });

            await fetchProducts();
            setFormData({ name: '', price: '', category: 'Living', description: '', image: null, featured: false });
            setEditingId(null);
        } catch (error) {
            console.error("Error submitting product:", error);
            alert("Failed to save product");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            price: product.price,
            category: product.category,
            description: product.description,
            image: product.image,
            featured: product.featured || false,
        });
        setEditingId(product._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            await fetch(`http://localhost:5000/api/products/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });
            await fetchProducts();
        }
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="max-w-[1920px] mx-auto">
                <div className="p-6 lg:p-10">
                    <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Admin Dashboard</h1>
                            <p className="text-gray-500 mt-1">Manage your catalog and orders</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setActiveTab('products')}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'products' ? 'bg-black text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
                            >
                                Products ({products.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('orders')}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'orders' ? 'bg-black text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
                            >
                                Orders & Payments ({orders.length})
                            </button>
                        </div>
                    </header>

                    {activeTab === 'products' ? (
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                            {/* Form Section */}
                            <div className="xl:col-span-4">
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8 sticky top-6">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className={`p-3 rounded-xl ${editingId ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                                            {editingId ? <FaEdit size={20} /> : <FaPlus size={20} />}
                                        </div>
                                        <h2 className="text-xl font-bold text-gray-900">
                                            {editingId ? 'Edit Product' : 'Add New Product'}
                                        </h2>
                                        {editingId && (
                                            <button
                                                onClick={() => {
                                                    setEditingId(null);
                                                    setFormData({ name: '', price: '', category: 'Living', description: '', image: null, featured: false });
                                                }}
                                                className="ml-auto text-sm text-gray-400 hover:text-gray-600"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black transition-all outline-none"
                                                placeholder="e.g. Modern Sofa"
                                                required
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Price ($)</label>
                                                <input
                                                    type="number"
                                                    name="price"
                                                    value={formData.price}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black transition-all outline-none"
                                                    placeholder="0.00"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                                                <select
                                                    name="category"
                                                    value={formData.category}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black transition-all outline-none cursor-pointer"
                                                >
                                                    <option value="Living">Living Room</option>
                                                    <option value="Bedroom">Bedroom</option>
                                                    <option value="Kitchen">Kitchen</option>
                                                    <option value="Office">Office</option>
                                                    <option value="Outdoor">Outdoor Patio</option>
                                                    <option value="Bathroom">Bathroom</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Image</label>
                                            <div className="relative group">
                                                <input
                                                    type="file"
                                                    name="image"
                                                    onChange={handleInputChange}
                                                    className="hidden"
                                                    id="file-upload"
                                                />
                                                <label
                                                    htmlFor="file-upload"
                                                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-black/30 hover:bg-gray-50 transition-all"
                                                >
                                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                        <FaCloudUploadAlt className="w-8 h-8 text-gray-400 mb-2 group-hover:text-gray-600" />
                                                        <p className="text-sm text-gray-500">
                                                            {formData.image && typeof formData.image === 'object'
                                                                ? formData.image.name
                                                                : 'Click to upload image'}
                                                        </p>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                                            <textarea
                                                name="description"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                rows="4"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black transition-all outline-none resize-none"
                                                placeholder="Enter product description..."
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                                            <input
                                                type="checkbox"
                                                name="featured"
                                                checked={formData.featured}
                                                onChange={handleInputChange}
                                                id="featured"
                                                className="w-5 h-5 text-black bg-white border-gray-300 rounded focus:ring-black"
                                            />
                                            <label htmlFor="featured" className="text-sm font-medium text-gray-700 cursor-pointer select-none">
                                                Featured Product
                                            </label>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-black text-white py-3.5 rounded-xl font-medium hover:bg-gray-800 transition-all focus:ring-4 focus:ring-gray-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {isSubmitting ? (
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <>
                                                    {editingId ? <FaCheck /> : <FaPlus />}
                                                    {editingId ? 'Update Product' : 'Add Product'}
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {/* List Section */}
                            <div className="xl:col-span-8">
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                                    <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                            <FaBox className="text-gray-400" />
                                            Product List
                                        </h2>
                                        <div className="relative">
                                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Search products..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black text-sm w-full sm:w-64"
                                            />
                                        </div>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100">
                                                {filteredProducts.map((product) => (
                                                    <tr key={product._id} className="hover:bg-gray-50/50 transition-colors group">
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-4">
                                                                <div className="h-12 w-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
                                                                    <img
                                                                        src={product.image && product.image.startsWith('http') ? product.image : (product.image ? `http://localhost:5000${product.image}` : 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800')}
                                                                        alt={product.name}
                                                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800'; }}
                                                                        className="h-full w-full object-cover"
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <div className="font-medium text-gray-900">{product.name}</div>
                                                                    {product.featured && (
                                                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 mt-1">
                                                                            Featured
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                                {product.category}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                            ${product.price}
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <button
                                                                    onClick={() => handleEdit(product)}
                                                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                                    title="Edit"
                                                                >
                                                                    <FaEdit size={16} />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDelete(product._id)}
                                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                                    title="Delete"
                                                                >
                                                                    <FaTrash size={16} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {filteredProducts.length === 0 && (
                                                    <tr>
                                                        <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                                                            No products found matching your search.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Orders Section */
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <FaHistory className="text-gray-400" />
                                    Order & Payment History
                                </h2>
                                <div className="flex items-center gap-4">
                                    <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl border border-green-100 text-sm font-bold flex items-center gap-2">
                                        <FaMoneyBillWave />
                                        Total Revenue: ${orders.reduce((acc, order) => acc + (order.isPaid ? order.totalPrice : 0), 0)}
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50/50 border-b border-gray-100">
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order Details</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Products</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment Info</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Status Updates</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {orders.map((order) => (
                                            <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="font-bold text-gray-900">#{order._id.substring(order._id.length - 8).toUpperCase()}</div>
                                                    <div className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleString()}</div>
                                                    <div className="text-lg font-black text-black mt-2">${order.totalPrice}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-medium text-gray-900">{order.user?.name || 'Unknown'}</div>
                                                    <div className="text-xs text-gray-500">{order.shippingAddress?.email || (order.user?.email)}</div>
                                                    <div className="text-xs text-gray-400 mt-1 italic">{order.shippingAddress?.city}, {order.shippingAddress?.country}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="max-w-xs space-y-1">
                                                        {order.orderItems.map((item, idx) => (
                                                            <div key={idx} className="text-xs flex justify-between gap-4 bg-gray-50 p-1.5 rounded-lg border border-gray-100">
                                                                <span className="truncate">{item.name}</span>
                                                                <span className="font-bold whitespace-nowrap">x{item.quantity}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="space-y-2">
                                                        <div className="text-xs font-bold text-gray-500 uppercase">Method: <span className="text-gray-900">{order.paymentMethod}</span></div>
                                                        <div className="text-xs">
                                                            <span className="text-gray-400">Trans ID:</span>
                                                            <code className="ml-1 bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-mono">{order.paymentResult?.id || 'N/A'}</code>
                                                        </div>
                                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase
                                                            ${(order.paymentStatus === 'Paid' || order.isPaid) ? 'bg-green-100 text-green-700 border border-green-200' :
                                                                order.paymentStatus === 'Failed' ? 'bg-red-100 text-red-700 border border-red-200' :
                                                                    'bg-yellow-100 text-yellow-700 border border-yellow-200'}`}>
                                                            {(order.paymentStatus === 'Paid' || order.isPaid) ? <FaCheckCircle /> :
                                                                order.paymentStatus === 'Failed' ? <FaTimesCircle /> : <FaClock />}
                                                            {order.paymentStatus || (order.isPaid ? 'Paid' : 'Pending')}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex flex-col gap-2 min-w-[140px] ml-auto">
                                                        <select
                                                            value={order.paymentStatus || (order.isPaid ? 'Paid' : 'Pending')}
                                                            onChange={(e) => updateStatus(order._id, { paymentStatus: e.target.value })}
                                                            className={`px-3 py-1.5 text-xs font-bold rounded-xl focus:outline-none focus:ring-2 focus:ring-black border-none cursor-pointer
                                                                ${(order.paymentStatus === 'Paid' || order.isPaid) ? 'bg-green-50 text-green-700' :
                                                                    order.paymentStatus === 'Failed' ? 'bg-red-50 text-red-700' : 'bg-yellow-50 text-yellow-700'}`}
                                                        >
                                                            <option value="Pending">Set Payment: Pending</option>
                                                            <option value="Paid">Set Payment: Paid</option>
                                                            <option value="Failed">Set Payment: Failed</option>
                                                        </select>
                                                        <select
                                                            value={order.orderStatus || (order.isDelivered ? 'Delivered' : 'Pending')}
                                                            onChange={(e) => updateStatus(order._id, { orderStatus: e.target.value })}
                                                            className={`px-3 py-1.5 text-xs font-bold rounded-xl focus:outline-none focus:ring-2 focus:ring-black border-none cursor-pointer
                                                                ${order.orderStatus === 'Delivered' ? 'bg-blue-50 text-blue-700' :
                                                                    order.orderStatus === 'Processing' ? 'bg-indigo-50 text-indigo-700' :
                                                                        order.orderStatus === 'Cancelled' ? 'bg-gray-50 text-gray-700' : 'bg-yellow-50 text-yellow-700'}`}
                                                        >
                                                            <option value="Pending">Set Order: Pending</option>
                                                            <option value="Processing">Set Order: Processing</option>
                                                            <option value="Delivered">Set Order: Delivered</option>
                                                            <option value="Cancelled">Set Order: Cancelled</option>
                                                        </select>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {orders.length === 0 && !ordersLoading && (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                                                    No orders found in the system.
                                                </td>
                                            </tr>
                                        )}
                                        {ordersLoading && (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-10 text-center">
                                                    <div className="w-8 h-8 border-4 border-black/10 border-t-black rounded-full animate-spin mx-auto" />
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
