import React from 'react';

function Footer({ scrollToSection, setSelectedCategory }) {
    const handleServiceClick = (category) => {
        setSelectedCategory(category);
        scrollToSection("services");
    };

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8">
                    <div>
                        <h4 className="text-xl font-bold mb-4">Dematrix Solutions</h4>
                        <p className="text-gray-400">Your trusted partner for all computer services</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Services</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <button 
                                    onClick={() => handleServiceClick("Hardware")}
                                    className="hover:text-white transition"
                                >
                                    Computer Repair
                                </button>
                            </li>
                            <li>
                                <button 
                                    onClick={() => handleServiceClick("Data")}
                                    className="hover:text-white transition"
                                >
                                    Data Recovery
                                </button>
                            </li>
                            <li>
                                <button 
                                    onClick={() => handleServiceClick("Network")}
                                    className="hover:text-white transition"
                                >
                                    Network Setup
                                </button>
                            </li>
                            <li>
                                <button 
                                    onClick={() => handleServiceClick("Hardware")}
                                    className="hover:text-white transition"
                                >
                                    Custom Builds
                                </button>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>📞 +91 9876543210</li>
                            <li>✉️ info@dematrix.com</li>
                            <li>📍 123 Tech Street, Silicon Valley</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Hours</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>Mon-Fri: 9AM - 8PM</li>
                            <li>Saturday: 10AM - 6PM</li>
                            <li>Sunday: Closed</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; 2024 Dematrix Solutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
