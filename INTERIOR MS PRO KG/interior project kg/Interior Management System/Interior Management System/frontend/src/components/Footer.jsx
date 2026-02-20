import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold tracking-tight mb-4">INTERIOR</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Elevating spaces with timeless design and premium quality furniture.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/products" className="hover:text-white transition-colors">Collections</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                            <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                        </ul>
                    </div>

                    {/* Collections */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Collections</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/products/Living" className="hover:text-white transition-colors">Living Room</Link></li>
                            <li><Link to="/products/Kitchen" className="hover:text-white transition-colors">Kitchen</Link></li>
                            <li><Link to="/products/Bedroom" className="hover:text-white transition-colors">Bedroom</Link></li>
                            <li><Link to="/products/Office" className="hover:text-white transition-colors">Office</Link></li>
                            <li><Link to="/products/Bathroom" className="hover:text-white transition-colors">Bathroom</Link></li>
                            <li><Link to="/products/Outdoor" className="hover:text-white transition-colors">Outdoor Patio</Link></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaFacebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaTwitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaInstagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaLinkedin size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Interior Management System. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
