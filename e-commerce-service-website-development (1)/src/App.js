import React, { useState, useEffect } from 'react';
import { initialServicesData } from './data/servicesData';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Cart from './components/Cart';
import ServiceRequestForm from './components/ServiceRequestForm';
import LoginModal from './components/LoginModal';
import EditServiceModal from './components/EditServiceModal';
import AddServiceModal from './components/AddServiceModal';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Notification from './components/Notification';

function App() {
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [notification, setNotification] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [showRequestForm, setShowRequestForm] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [showLogin, setShowLogin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [userName, setUserName] = useState("");
    const [services, setServices] = useState([]);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);

    const categories = ["All", "Hardware", "Software", "Security", "Network", "Support", "Data"];

    // Load services from localStorage or use initial data
    useEffect(() => {
        const savedServices = localStorage.getItem('dematrixServices');
        if (savedServices) {
            setServices(JSON.parse(savedServices));
        } else {
            setServices(initialServicesData);
        }
    }, []);

    // Save services to localStorage whenever they change
    useEffect(() => {
        if (services.length > 0) {
            localStorage.setItem('dematrixServices', JSON.stringify(services));
        }
    }, [services]);

    // Scroll to section
    const scrollToSection = (section) => {
        setActiveSection(section);
        const element = document.getElementById(section);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    // Handle login
    const handleLogin = (email, password) => {
        if (email === "admin@dematrix.com" && password === "admin123") {
            setIsLoggedIn(true);
            setIsAdmin(true);
            setUserName("Admin User");
            setShowLogin(false);
            showNotification("Welcome back, Admin! You have full editing rights.");
        } else if (email === "user@dematrix.com" && password === "user123") {
            setIsLoggedIn(true);
            setIsAdmin(false);
            setUserName("Guest User");
            setShowLogin(false);
            showNotification("Welcome back!");
        } else {
            showNotification("Invalid credentials! Try admin@dematrix.com / admin123");
        }
    };

    // Handle logout
    const handleLogout = () => {
        setIsLoggedIn(false);
        setIsAdmin(false);
        setUserName("");
        showNotification("Logged out successfully");
    };

    // Handle Edit Service
    const handleEditService = (service) => {
        setEditingService({...service});
        setShowEditModal(true);
    };

    // Save Edited Service
    const saveEditedService = (updatedService) => {
        const updatedServices = services.map(s => 
            s.id === updatedService.id ? updatedService : s
        );
        setServices(updatedServices);
        setShowEditModal(false);
        setEditingService(null);
        showNotification("Service updated successfully!");
    };

    // Add New Service
    const addNewService = (newService) => {
        const serviceWithId = {
            ...newService,
            id: Math.max(...services.map(s => s.id), 0) + 1
        };
        setServices([...services, serviceWithId]);
        setShowAddModal(false);
        showNotification("New service added successfully!");
    };

    // Delete Service
    const deleteService = (id) => {
        if (window.confirm("Are you sure you want to delete this service?")) {
            setServices(services.filter(s => s.id !== id));
            showNotification("Service deleted successfully!");
        }
    };

    // Add to cart function
    const addToCart = (service) => {
        const existingItem = cart.find(item => item.id === service.id);
        if (existingItem) {
            setCart(cart.map(item => 
                item.id === service.id 
                ? {...item, quantity: item.quantity + 1}
                : item
            ));
        } else {
            setCart([...cart, {...service, quantity: 1}]);
        }
        showNotification(`${service.name} added to cart!`);
    };

    // Remove from cart
    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
        showNotification("Item removed from cart");
    };

    // Update quantity
    const updateQuantity = (id, change) => {
        setCart(cart.map(item => {
            if (item.id === id) {
                const newQuantity = item.quantity + change;
                return newQuantity > 0 ? {...item, quantity: newQuantity} : item;
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    // Show notification
    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    // Calculate total
    const getTotal = () => {
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    };

    // Filter services
    const filteredServices = selectedCategory === "All" 
        ? services 
        : services.filter(s => s.category === selectedCategory);

    return (
        <div className="min-h-screen">
            <Notification message={notification} />

            <Header 
                scrollToSection={scrollToSection}
                isLoggedIn={isLoggedIn}
                isAdmin={isAdmin}
                userName={userName}
                onLogout={handleLogout}
                onLoginClick={() => setShowLogin(true)}
                onAddServiceClick={() => setShowAddModal(true)}
                cart={cart}
                onCartClick={() => setShowCart(!showCart)}
            />

            <Hero 
                scrollToSection={scrollToSection}
                onRequestService={() => setShowRequestForm(true)}
            />

            <Features />

            <Services 
                filteredServices={filteredServices}
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                onAddToCart={addToCart}
                isAdmin={isAdmin}
                onEditService={handleEditService}
                onDeleteService={deleteService}
            />

            {showCart && (
                <Cart 
                    cart={cart}
                    onClose={() => setShowCart(false)}
                    onRemove={removeFromCart}
                    onUpdateQuantity={updateQuantity}
                    getTotal={getTotal}
                    onCheckout={() => {
                        setShowCart(false);
                        setShowRequestForm(true);
                    }}
                />
            )}

            {showRequestForm && (
                <ServiceRequestForm 
                    cart={cart}
                    getTotal={getTotal}
                    onClose={() => setShowRequestForm(false)}
                    onSubmit={() => {
                        showNotification("Service request submitted successfully! We'll contact you soon.");
                        setShowRequestForm(false);
                        setCart([]);
                    }}
                />
            )}

            {showLogin && (
                <LoginModal 
                    onClose={() => setShowLogin(false)}
                    onLogin={handleLogin}
                />
            )}

            {showEditModal && editingService && (
                <EditServiceModal 
                    service={editingService}
                    onClose={() => setShowEditModal(false)}
                    onSave={saveEditedService}
                />
            )}

            {showAddModal && (
                <AddServiceModal 
                    onClose={() => setShowAddModal(false)}
                    onAdd={addNewService}
                />
            )}

            <About />
            <Contact 
                onSubmit={() => {
                    showNotification("Message sent successfully! We'll get back to you soon.");
                }}
            />

            <Footer 
                scrollToSection={scrollToSection}
                setSelectedCategory={setSelectedCategory}
            />
        </div>
    );
}

export default App;
