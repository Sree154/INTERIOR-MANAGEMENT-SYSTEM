import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProduct } from '../context/ProductContext';

const ProductsPage = () => {
  const { category } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const { products, loading } = useProduct();

  // Calculate min and max price from products
  const { absoluteMinPrice, absoluteMaxPrice } = useMemo(() => {
    if (products.length === 0) return { absoluteMinPrice: 0, absoluteMaxPrice: 3000 };
    const prices = products.map(p => Number(p.price) || 0);
    return {
      absoluteMinPrice: Math.min(...prices),
      absoluteMaxPrice: Math.max(...prices, 3000)
    };
  }, [products]);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(3000);

  // Effect to update prices when products load
  useEffect(() => {
    setMinPrice(absoluteMinPrice);
    setMaxPrice(absoluteMaxPrice);
  }, [absoluteMinPrice, absoluteMaxPrice]);

  console.log('ProductsPage loaded. Products:', products);
  console.log('Category from URL:', category);
  console.log('Filtered max price:', maxPrice);
  const filteredProducts = useMemo(() => {
    console.log('Filtering Products. Total products:', products.length);
    return products.filter(product => {
      const pCategory = product.category ? String(product.category).toLowerCase() : '';
      const cSlug = category ? String(category).toLowerCase() : '';

      const matchesCategory = !category || pCategory === cSlug;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const price = Number(product.price) || 0;
      const matchesPrice = price >= minPrice && price <= maxPrice;

      if (matchesCategory && matchesSearch && matchesPrice) {
        return true;
      }
      return false;
    });
  }, [category, searchQuery, minPrice, maxPrice, products]);

  console.log('Filtered products count:', filteredProducts.length);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-black"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {category ? `${category} Collection` : 'All Products'}
          </h1>
          <p className="text-gray-500">
            {filteredProducts.length} items found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
            {/* Search */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Search</h3>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5"
              />
            </div>

            {/* Price Filter */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Price Range</h3>
              <div className="space-y-6">
                <div>
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2 block">Min Price: ${minPrice}</label>
                  <input
                    type="range"
                    min={absoluteMinPrice}
                    max={absoluteMaxPrice}
                    value={minPrice}
                    onChange={(e) => {
                      const val = Math.min(Number(e.target.value), maxPrice);
                      setMinPrice(val);
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2 block">Max Price: ${maxPrice}</label>
                  <input
                    type="range"
                    min={absoluteMinPrice}
                    max={absoluteMaxPrice}
                    value={maxPrice}
                    onChange={(e) => {
                      const val = Math.max(Number(e.target.value), minPrice);
                      setMaxPrice(val);
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>${absoluteMinPrice}</span>
                  <span>${absoluteMaxPrice}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id || product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                <button
                  onClick={() => { setSearchQuery(''); setMinPrice(absoluteMinPrice); setMaxPrice(absoluteMaxPrice); }}
                  className="mt-4 text-black underline hover:text-gray-700"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
