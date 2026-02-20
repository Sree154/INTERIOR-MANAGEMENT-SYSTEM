import React, { useState, useEffect } from 'react';
import { FaArrowRight, FaHome, FaCouch, FaShoppingCart } from 'react-icons/fa';

const WalkthroughScreen = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [step, setStep] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const steps = [
        {
            title: "Welcome to INTERIOR",
            description: "Experience premium design and elevate your living space with our curated collections.",
            icon: <FaHome size={48} className="text-white drop-shadow-lg" />
        },
        {
            title: "Discover Collections",
            description: "Explore our exclusive furniture for Living Room, Kitchen, Bedroom, and Office.",
            icon: <FaCouch size={48} className="text-white drop-shadow-lg" />
        },
        {
            title: "Easy Shopping",
            description: "Seamlessly browse, customize, and order your favorite pieces directly from our app.",
            icon: <FaShoppingCart size={48} className="text-white drop-shadow-lg" />
        }
    ];

    const handleNext = () => {
        if (isAnimating) return;

        if (step < steps.length - 1) {
            setIsAnimating(true);
            setTimeout(() => {
                setStep(step + 1);
                setIsAnimating(false);
            }, 300);
        } else {
            handleComplete();
        }
    };

    const handleComplete = () => {
        setIsVisible(false);
        setTimeout(onComplete, 800);
    };

    if (!isVisible) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] bg-black text-white flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
            {/* Background Elements for depth */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gray-800/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gray-800/20 rounded-full blur-[100px] animate-pulse delay-700" />
            </div>

            <div className="max-w-md w-full px-8 text-center relative z-10">
                {/* Content Container with Key-based Animation */}
                <div key={step} className={`transition-all duration-500 transform ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>

                    <div className="mb-12 flex justify-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-gray-800 to-black rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-white/5 ring-1 ring-white/10 animate-fade-in-up">
                            {steps[step].icon}
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight animate-fade-in-up delay-100 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        {steps[step].title}
                    </h2>

                    <p className="text-gray-400 text-lg mb-12 leading-relaxed animate-fade-in-up delay-200 min-h-[80px]">
                        {steps[step].description}
                    </p>

                </div>

                <div className="flex flex-col gap-4 animate-fade-in-up delay-300">
                    <button
                        onClick={handleNext}
                        className="w-full bg-white text-black py-4 rounded-xl font-bold text-lg hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                        {step === steps.length - 1 ? "Get Started" : "Next"}
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>

                    {step < steps.length - 1 && (
                        <button
                            onClick={handleComplete}
                            className="text-gray-500 hover:text-white transition-colors text-sm font-medium py-2"
                        >
                            Skip Intro
                        </button>
                    )}
                </div>

                {/* Progress Indicators */}
                <div className="flex justify-center gap-3 mt-12">
                    {steps.map((_, i) => (
                        <div
                            key={i}
                            className={`h-1.5 rounded-full transition-all duration-500 ease-out ${i === step ? 'bg-white w-8' : 'bg-gray-800 w-2'}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WalkthroughScreen;
