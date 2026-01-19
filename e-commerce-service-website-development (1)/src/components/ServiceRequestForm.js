import React from 'react';

function ServiceRequestForm({ cart, getTotal, onClose, onSubmit }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b flex justify-between items-center">
                    <h3 className="text-2xl font-bold">Service Request Form</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
                </div>
                <form className="p-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Full Name *</label>
                            <input type="text" required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Email *</label>
                                <input type="email" required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Phone *</label>
                                <input type="tel" required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Address</label>
                            <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Preferred Date</label>
                            <input type="date" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Selected Services</label>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                {cart.length > 0 ? (
                                    cart.map(item => (
                                        <div key={item.id} className="flex justify-between mb-2">
                                            <span>{item.name} × {item.quantity}</span>
                                            <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500">No services selected</p>
                                )}
                                {cart.length > 0 && (
                                    <div className="border-t mt-2 pt-2 flex justify-between font-bold">
                                        <span>Total:</span>
                                        <span className="text-purple-600">₹{getTotal()}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Additional Notes</label>
                            <textarea rows="4" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold">
                            Submit Request
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ServiceRequestForm;
