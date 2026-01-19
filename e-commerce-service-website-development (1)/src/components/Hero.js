import React from 'react';

function Hero({ scrollToSection, onRequestService }) {
    return (
        <section id="home" className="gradient-bg text-white py-20">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-5xl font-bold mb-4 animate-fade-in">Professional Computer Services</h2>
                <p className="text-xl mb-8 animate-fade-in">Expert solutions for all your tech needs - Fast, Reliable, Affordable</p>
                <div className="flex justify-center space-x-4">
                    <button 
                        onClick={() => scrollToSection("services")}
                        className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
                    >
                        Browse Services
                    </button>
                    <button 
                        onClick={onRequestService}
                        className="bg-transparent border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition transform hover:scale-105"
                    >
                        Request Service
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Hero;
