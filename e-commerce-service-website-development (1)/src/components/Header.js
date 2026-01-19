import React from 'react';

function Header({ scrollToSection, isLoggedIn, isAdmin, userName, onLogout, onLoginClick, onAddServiceClick, cart, onCartClick }) {
    return (
        <header className="gradient-bg text-white shadow-lg sticky top-0 z-40">
            <nav className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">💻</span>
                        <h1 className="text-2xl font-bold">Dematrix Solutions</h1>
                    </div>
                    <div className="hidden md:flex space-x-6">
                        <button onClick={() => scrollToSection("home")} className="hover:text-gray-200 transition">Home</button>
                        <button onClick={() => scrollToSection("services")} className="hover:text-gray-200 transition">Services</button>
                        <button onClick={() => scrollToSection("about")} className="hover:text-gray-200 transition">About</button>
                        <button onClick={() => scrollToSection("contact")} className="hover:text-gray-200 transition">Contact</button>
                        {isAdmin && (
                            <button onClick={onAddServiceClick} className="bg-yellow-400 text-purple-900 px-3 py-1 rounded-lg font-semibold hover:bg-yellow-300 transition">
                                ➕ Add Service
                            </button>
                        )}
                    </div>
                    <div className="flex items-center space-x-4">
                        {isLoggedIn ? (
                            <div className="flex items-center space-x-3">
                                <span className="text-white">👋 {userName} {isAdmin && '(Admin)'}</span>
                                <button 
                                    onClick={onLogout}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button 
                                onClick={onLoginClick}
                                className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
                            >
                                🔐 Login
                            </button>
                        )}
                        <button 
                            onClick={onCartClick}
                            className="relative bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
                        >
                            🛒 Cart
                            {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;
