import React from 'react';
import { Link } from 'react-router-dom';

const collections = [
  {
    name: "Living Room",
    slug: "Living",
    image: "/images/collections/living_room.png",
    description: "Elegant and comfortable spaces designed for modern living."
  },
  {
    name: "Kitchen & Dining",
    slug: "Kitchen",
    image: "/images/collections/kitchen_dining.png",
    description: "Luxury culinary spaces where style meets functionality."
  },
  {
    name: "Bedroom",
    slug: "Bedroom",
    image: "/images/collections/bedroom.png",
    description: "Serene sanctuaries for restful nights and peaceful mornings."
  },
  {
    name: "Home Office",
    slug: "Office",
    image: "/images/collections/home_office.png",
    description: "Sophisticated workspaces tailored for peak productivity."
  },
  {
    name: "Outdoor Patio",
    slug: "Outdoor",
    image: "/images/collections/outdoor_patio.png",
    description: "Breath-taking outdoor retreats for ultimate relaxation."
  },
  {
    name: "Bathroom",
    slug: "Bathroom",
    image: "/images/collections/bathroom.png",
    description: "Modern spa-like bathrooms with luxury fixtures and serene ambiance."
  }
];

const ProductsIndex = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Our Curated <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-black">Collections</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover our signature collections, each meticulously designed to elevate your home with timeless style and premium quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {collections.map((collection, index) => (
            <Link
              key={collection.slug}
              to={`/products/${collection.slug}`}
              className={`group relative overflow-hidden rounded-3xl aspect-[4/5] block shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/40 transition-all duration-500" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                <h2 className="text-3xl font-bold mb-3 transform group-hover:translate-x-2 transition-transform duration-500">
                  {collection.name}
                </h2>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 line-clamp-2">
                  {collection.description}
                </p>
                <div className="mt-8 flex items-center justify-between">
                  <span className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 shadow-md">
                    Explore
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 group-hover:border-transparent">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsIndex;
