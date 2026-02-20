import React from 'react';
import HeroSection from '../components/HeroSection';
import Features from '../components/Features';
import Gallery from '../components/Gallery';
import ProductCard from '../components/ProductCard';
import { useProduct } from '../context/ProductContext';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Home = () => {
    // Get featured products
    const { products } = useProduct();
    const featuredProducts = products.filter(p => p.featured).slice(0, 3);

    return (
        <div className="animate-fade-in">
            <HeroSection />

            <Features />

            {/* Featured Collections Preview */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Curated Collections</h2>
                            <p className="text-gray-500">Explore our most popular categories</p>
                        </div>
                        <Link to="/products" className="hidden sm:flex items-center text-black font-medium hover:underline">
                            View All <FaArrowRight className="ml-2" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Living', image: '/images/collections/living_room.png' },
                            { name: 'Kitchen', image: '/images/collections/kitchen_dining.png' },
                            { name: 'Bedroom', image: '/images/collections/bedroom.png' },
                        ].map((category, index) => (
                            <Link
                                key={category.name}
                                to={`/products/${category.name}`}
                                className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/40 transition-all duration-500" />
                                <div className="absolute bottom-0 left-0 p-8">
                                    <h3 className="text-2xl font-bold text-white mb-2">{category.name} Room</h3>
                                    <span className="text-white font-medium flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                                        Shop Now <FaArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-8 text-center sm:hidden">
                        <Link to="/products" className="inline-flex items-center text-black font-medium hover:underline">
                            View All Collections <FaArrowRight className="ml-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Trending Now</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Discover the pieces that everyone is talking about.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <Link
                            to="/products"
                            className="inline-block px-8 py-3 bg-white border border-gray-200 rounded-full font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                        >
                            Shop All Products
                        </Link>
                    </div>
                </div>
            </section>

            <Gallery />

            {/* Newsletter / CTA */}
            <section className="py-24 bg-black text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Space?</h2>
                    <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                        Join thousands of happy customers who have elevated their homes with our premium furniture.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 min-w-[300px]"
                        />
                        <button className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-100 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
