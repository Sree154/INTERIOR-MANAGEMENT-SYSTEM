import React from 'react';
import { FaShippingFast, FaAward, FaHeadset, FaLeaf } from 'react-icons/fa';

const features = [
  {
    icon: <FaShippingFast size={32} />,
    title: "Free Shipping",
    description: "On all orders over $500. Fast and secure delivery to your doorstep."
  },
  {
    icon: <FaAward size={32} />,
    title: "Premium Quality",
    description: "Crafted with the finest materials and attention to detail."
  },
  {
    icon: <FaHeadset size={32} />,
    title: "24/7 Support",
    description: "Our dedicated team is here to assist you with any queries."
  },
  {
    icon: <FaLeaf size={32} />,
    title: "Sustainable",
    description: "Eco-friendly materials and sustainable production processes."
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="mb-6 p-4 bg-gray-50 rounded-full text-gray-900 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
