import React from 'react';

function Contact({ onSubmit }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
        e.target.reset();
    };

    return (
        <section id="contact" className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-8">Contact Us</h2>
                <div className="max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">📍</span>
                                    <div>
                                        <p className="font-semibold">Address</p>
                                        <p className="text-gray-600">123 Tech Street, Silicon Valley, CA 94025</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">📞</span>
                                    <div>
                                        <p className="font-semibold">Phone</p>
                                        <p className="text-gray-600">+91 9876543210</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">✉️</span>
                                    <div>
                                        <p className="font-semibold">Email</p>
                                        <p className="text-gray-600">info@dematrix.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">🕒</span>
                                    <div>
                                        <p className="font-semibold">Business Hours</p>
                                        <p className="text-gray-600">Mon-Fri: 9AM - 8PM</p>
                                        <p className="text-gray-600">Saturday: 10AM - 6PM</p>
                                        <p className="text-gray-600">Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Send a Message</h3>
                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div>
                                    <input 
                                        type="text" 
                                        placeholder="Your Name" 
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                                    />
                                </div>
                                <div>
                                    <input 
                                        type="email" 
                                        placeholder="Your Email" 
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent" 
                                    />
                                </div>
                                <div>
                                    <textarea 
                                        rows="4" 
                                        placeholder="Your Message" 
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                                    ></textarea>
                                </div>
                                <button 
                                    type="submit" 
                                    className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
