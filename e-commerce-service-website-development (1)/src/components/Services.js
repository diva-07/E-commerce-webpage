import React from 'react';

function Services({ filteredServices, categories, selectedCategory, onCategoryChange, onAddToCart, isAdmin, onEditService, onDeleteService }) {
    return (
        <section id="services" className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-4">Our Services</h2>
                <p className="text-center text-gray-600 mb-8">Choose from our wide range of professional computer services</p>
                
                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => onCategoryChange(category)}
                            className={`px-6 py-2 rounded-full font-semibold transition ${
                                selectedCategory === category
                                ? 'bg-purple-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredServices.map(service => (
                        <div key={service.id} className="service-card bg-white rounded-xl shadow-md overflow-hidden relative">
                            {isAdmin && (
                                <div className="absolute top-2 right-2 flex gap-2 z-10">
                                    <button
                                        onClick={() => onEditService(service)}
                                        className="bg-blue-500 text-white px-3 py-1 rounded-lg text-xs font-semibold hover:bg-blue-600 transition"
                                    >
                                        ✏️ Edit
                                    </button>
                                    <button
                                        onClick={() => onDeleteService(service.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-semibold hover:bg-red-600 transition"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            )}
                            <div className="p-6">
                                <div className="text-5xl mb-4">{service.icon}</div>
                                <div className="text-sm text-purple-600 font-semibold mb-2">{service.category}</div>
                                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                                <div className="mb-4">
                                    {service.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center text-sm text-gray-600 mb-1">
                                            <span className="text-green-500 mr-2">✓</span>
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <div className="text-2xl font-bold text-purple-600">₹{service.price}</div>
                                        <div className="text-xs text-gray-500">⏱️ {service.duration}</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => onAddToCart(service)}
                                    className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition transform hover:scale-105"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;
