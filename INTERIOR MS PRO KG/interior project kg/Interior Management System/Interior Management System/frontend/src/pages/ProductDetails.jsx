import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProduct } from '../context/ProductContext';
import { FaArrowLeft, FaStar, FaTruck, FaShieldAlt } from 'react-icons/fa';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products } = useProduct();

  const product = products.find(p => p._id === id || p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
          <button onClick={() => navigate(-1)} className="mt-4 text-blue-600 hover:underline">Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-500 hover:text-black mb-8 transition-colors"
        >
          <FaArrowLeft className="mr-2" /> Back to products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={product.image && product.image.startsWith('http') ? product.image : (product.image ? `http://localhost:5000${product.image}` : 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800')}
                alt={product.name}
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800'; }}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnail placeholder - in a real app these would be additional images */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-75 transition-opacity">
                  <img
                    src={product.image && product.image.startsWith('http') ? product.image : (product.image ? `http://localhost:5000${product.image}` : 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800')}
                    alt="Thumbnail"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800'; }}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div>
            <div className="mb-2">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">{product.category}</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

            <div className="flex items-center mb-6">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => <FaStar key={i} />)}
              </div>
              <span className="text-gray-500 text-sm">(24 reviews)</span>
            </div>

            <p className="text-3xl font-bold text-gray-900 mb-8">${product.price}</p>

            <div className="prose prose-gray mb-8">
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Specs */}
            <div className="border-t border-b border-gray-100 py-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Specifications</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-sm text-gray-500">{key}</dt>
                    <dd className="text-sm font-medium text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl active:scale-[0.98] transform duration-150"
              >
                Add to Cart
              </button>
              <button className="px-4 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center text-sm text-gray-600">
                <FaTruck className="mr-2 text-gray-400" />
                Free Delivery
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <FaShieldAlt className="mr-2 text-gray-400" />
                2 Year Warranty
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
