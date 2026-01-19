import React, { useState } from 'react';

function EditServiceModal({ service, onClose, onSave }) {
    const [editingService, setEditingService] = useState({...service});

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(editingService);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white">
                    <h3 className="text-2xl font-bold">✏️ Edit Service</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
                </div>
                <form className="p-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Service Name *</label>
                            <input 
                                type="text" 
                                value={editingService.name}
                                onChange={(e) => setEditingService({...editingService, name: e.target.value})}
                                required 
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                            />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Category *</label>
                                <select
                                    value={editingService.category}
                                    onChange={(e) => setEditingService({...editingService, category: e.target.value})}
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                                >
                                    <option value="Hardware">Hardware</option>
                                    <option value="Software">Software</option>
                                    <option value="Security">Security</option>
                                    <option value="Network">Network</option>
                                    <option value="Support">Support</option>
                                    <option value="Data">Data</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Icon (Emoji)</label>
                                <input 
                                    type="text" 
                                    value={editingService.icon}
                                    onChange={(e) => setEditingService({...editingService, icon: e.target.value})}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                                />
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Price (₹) *</label>
                                <input 
                                    type="number" 
                                    step="0.01"
                                    value={editingService.price}
                                    onChange={(e) => setEditingService({...editingService, price: parseFloat(e.target.value)})}
                                    required 
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Duration *</label>
                                <input 
                                    type="text" 
                                    value={editingService.duration}
                                    onChange={(e) => setEditingService({...editingService, duration: e.target.value})}
                                    required 
                                    placeholder="e.g., 2-4 hours"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Description *</label>
                            <textarea 
                                rows="3"
                                value={editingService.description}
                                onChange={(e) => setEditingService({...editingService, description: e.target.value})}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                            ></textarea>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Features (comma separated) *</label>
                            <textarea 
                                rows="3"
                                value={editingService.features.join(', ')}
                                onChange={(e) => setEditingService({...editingService, features: e.target.value.split(',').map(f => f.trim())})}
                                required
                                placeholder="Feature 1, Feature 2, Feature 3"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                            ></textarea>
                        </div>
                        <div className="flex gap-3">
                            <button 
                                type="submit" 
                                className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
                            >
                                💾 Save Changes
                            </button>
                            <button 
                                type="button"
                                onClick={onClose}
                                className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition font-semibold"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditServiceModal;
