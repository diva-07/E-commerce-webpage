import React from 'react';

function Cart({ cart, onClose, onRemove, onUpdateQuantity, getTotal, onCheckout }) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
                <div className="p-6 border-b flex justify-between items-center">
                    <h3 className="text-2xl font-bold">Shopping Cart</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
                </div>
                <div className="p-6 overflow-y-auto max-h-[50vh]">
                    {cart.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                            <div className="text-6xl mb-4">🛒</div>
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {cart.map(item => (
                                <div key={item.id} className="flex items-center justify-between border-b pb-4">
                                    <div className="flex items-center space-x-4 flex-1">
                                        <div className="text-3xl">{item.icon}</div>
                                        <div className="flex-1">
                                            <h4 className="font-semibold">{item.name}</h4>
                                            <p className="text-sm text-gray-600">₹{item.price} × {item.quantity}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <button
                                            onClick={() => onUpdateQuantity(item.id, -1)}
                                            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                                        >
                                            -
                                        </button>
                                        <span className="font-semibold">{item.quantity}</span>
                                        <button
                                            onClick={() => onUpdateQuantity(item.id, 1)}
                                            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                                        >
                                            +
                                        </button>
                                        <button
                                            onClick={() => onRemove(item.id)}
                                            className="text-red-500 hover:text-red-700 ml-2"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {cart.length > 0 && (
                    <div className="p-6 border-t bg-gray-50">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xl font-bold">Total:</span>
                            <span className="text-2xl font-bold text-purple-600">₹{getTotal()}</span>
                        </div>
                        <button
                            onClick={onCheckout}
                            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;
