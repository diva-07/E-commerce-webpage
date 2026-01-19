import React from 'react';

function About() {
    return (
        <section id="about" className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-8">About Dematrix Solutions</h2>
                <div className="max-w-3xl mx-auto text-center">
                    <p className="text-lg text-gray-700 mb-6">
                        Dematrix Solutions is your trusted partner for comprehensive computer services and IT support. 
                        With over 10 years of experience in the industry, we've helped thousands of customers solve 
                        their technical challenges with professionalism and expertise.
                    </p>
                    <p className="text-lg text-gray-700 mb-6">
                        Our team of certified technicians is dedicated to providing fast, reliable, and affordable 
                        solutions for all your computer needs. From simple repairs to complex custom builds, we handle 
                        it all with precision and care.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 mt-12">
                        <div className="bg-purple-50 p-6 rounded-lg">
                            <div className="text-4xl font-bold text-purple-600 mb-2">10+</div>
                            <p className="text-gray-700">Years Experience</p>
                        </div>
                        <div className="bg-purple-50 p-6 rounded-lg">
                            <div className="text-4xl font-bold text-purple-600 mb-2">5000+</div>
                            <p className="text-gray-700">Happy Clients</p>
                        </div>
                        <div className="bg-purple-50 p-6 rounded-lg">
                            <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
                            <p className="text-gray-700">Support Available</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
