import React from 'react';

function Features() {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                        <div className="text-5xl mb-4">⚡</div>
                        <h3 className="text-xl font-bold mb-2">Fast Service</h3>
                        <p className="text-gray-600">Same-day service available for urgent requests</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="text-5xl mb-4">🏆</div>
                        <h3 className="text-xl font-bold mb-2">Expert Technicians</h3>
                        <p className="text-gray-600">Certified professionals with 10+ years experience</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="text-5xl mb-4">✅</div>
                        <h3 className="text-xl font-bold mb-2">Satisfaction Guaranteed</h3>
                        <p className="text-gray-600">30-day warranty on all services</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Features;
