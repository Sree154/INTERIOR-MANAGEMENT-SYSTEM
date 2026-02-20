import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, password);
        if (success) {
            // Redirect based on role is handled in AuthContext or we can check user here
            // But since login updates state async, we might need to check the response or user object
            // For simplicity, we'll rely on the user object in context or local storage
            const user = JSON.parse(localStorage.getItem('user'));
            if (user && user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Column: Image Section */}
            <div className="hidden lg:block relative overflow-hidden">
                <img
                    src="/images/login_bg.png"
                    alt="Interior Design"
                    className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] flex flex-col justify-end p-12 text-white">
                    <div className="max-w-md">
                        <h1 className="text-5xl font-extrabold tracking-tight mb-4">Elevate Your Space</h1>
                        <p className="text-lg text-gray-100/90 leading-relaxed font-light">
                            Login to manage your premium interior selections and transform your home with elegance.
                        </p>
                    </div>
                </div>
                <div className="absolute top-8 left-8">
                    <img src="/logo.png" alt="Logo" className="h-12 w-auto brightness-0 invert" />
                </div>
            </div>

            {/* Right Column: Form Section */}
            <div className="flex items-center justify-center p-8 bg-white md:bg-gray-50/30">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <img src="/logo.png" alt="Logo" className="h-10 w-auto mx-auto lg:ml-0 mb-8 lg:hidden" />
                        <h2 className="text-4xl font-black text-gray-900 tracking-tighter">Welcome Back</h2>
                        <p className="text-gray-500 mt-2 font-medium">Please enter your details to sign in</p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">Email Address</label>
                            <input
                                type="email"
                                className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-black/5 focus:border-black transition-all outline-none text-gray-900 placeholder-gray-400"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Password</label>
                                <button type="button" className="text-xs font-bold text-gray-400 hover:text-black transition-colors">Forgot password?</button>
                            </div>
                            <div className="relative group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-black/5 focus:border-black transition-all outline-none text-gray-900"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black focus:outline-none transition-colors"
                                >
                                    {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 px-1">
                            <input type="checkbox" id="remember" className="w-5 h-5 rounded-lg border-gray-200 text-black focus:ring-black" />
                            <label htmlFor="remember" className="text-sm font-bold text-gray-500 cursor-pointer">Remember for 30 days</label>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-black text-white py-4 rounded-2xl font-bold text-lg hover:bg-gray-800 active:scale-[0.98] transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-2 group"
                        >
                            Sign In
                            <div className="w-5 h-5 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </div>
                        </button>
                    </form>

                    <div className="text-center space-y-4">
                        <p className="text-gray-500 font-medium">
                            Don't have an account? <Link to="/signup" className="text-black font-black hover:underline underline-offset-4">Create account</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
