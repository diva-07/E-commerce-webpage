import React from 'react';

function LoginModal({ onClose, onLogin }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        onLogin(email, password);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
                <div className="p-6 border-b flex justify-between items-center">
                    <h3 className="text-2xl font-bold">Login</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
                </div>
                <form className="p-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Email</label>
                            <input 
                                type="email" 
                                name="email"
                                required 
                                placeholder="admin@dematrix.com"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Password</label>
                            <input 
                                type="password" 
                                name="password"
                                required 
                                placeholder="admin123"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                            />
                        </div>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
                            <p className="font-semibold text-blue-900 mb-2">Demo Credentials:</p>
                            <p className="text-blue-700 font-semibold">👑 Admin (Full Access):</p>
                            <p className="text-blue-700">📧 admin@dematrix.com</p>
                            <p className="text-blue-700">🔑 admin123</p>
                            <p className="text-blue-700 mt-2 font-semibold">👤 Regular User:</p>
                            <p className="text-blue-700">📧 user@dematrix.com</p>
                            <p className="text-blue-700">🔑 user123</p>
                        </div>
                        <button 
                            type="submit" 
                            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
                        >
                            Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default LoginModal;
