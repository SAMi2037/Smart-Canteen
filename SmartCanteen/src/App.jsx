import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import HowItWorks from './components/HowItWorks';
import MenuPreview from './components/MenuPreview';
import SmartFeatures from './components/SmartFeatures';
import DashboardPreview from './components/DashboardPreview';
import Institutions from './components/Institutions';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import OrderTrackerModal from './components/OrderTrackerModal';
import QrModal from './components/QrModal';
import ContactModal from './components/ContactModal';
import FloatingCart from './components/FloatingCart';
import { MENU_ITEMS } from './data/mockData';

export default function App() {
  // Theme state ('light' | 'dark')
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('smartcanteen-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('smartcanteen-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Cart state (starts empty for customer)
  const [cartItems, setCartItems] = useState([]);

  // Selected table
  const [selectedTable, setSelectedTable] = useState('Table 14');

  // Modal Visibility states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [activePlacedOrder, setActivePlacedOrder] = useState(null);

  // Cart operations
  const handleAddToCart = (itemOrId) => {
    let itemObj = typeof itemOrId === 'string' 
      ? MENU_ITEMS.find((i) => i.id === itemOrId) 
      : itemOrId;
      
    if (!itemObj) return;

    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === itemObj.id);
      if (existing) {
        return prev.map((i) =>
          i.id === itemObj.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...itemObj, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity: newQty } : i))
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // When order is placed from Cart
  const handleOrderPlaced = (orderSummary) => {
    setIsCartOpen(false);
    setActivePlacedOrder(orderSummary);
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-slate-950 text-brand-navy dark:text-slate-100 flex flex-col font-sans selection:bg-brand-lime selection:text-white transition-colors duration-300">
      
      {/* 2. Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenQrScanner={() => setIsQrModalOpen(true)}
        onOpenContact={() => setIsContactModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* 3. Hero Section */}
        <Hero
          onOpenQrScanner={() => setIsQrModalOpen(true)}
          onAddToCart={handleAddToCart}
        />

        {/* 4. Problem & Solution Section */}
        <ProblemSolution />

        {/* 5. How It Works Section */}
        <HowItWorks
          onOpenQrScanner={() => setIsQrModalOpen(true)}
        />

        {/* 6. Food Menu Preview */}
        <MenuPreview
          onAddToCart={handleAddToCart}
          cartItems={cartItems}
          selectedTable={selectedTable}
        />

        {/* 7. Smart Features Section */}
        <SmartFeatures />

        {/* 8. Dashboard Preview Section */}
        <DashboardPreview />

        {/* 9. For Universities & Hospitals */}
        <Institutions
          onOpenContact={() => setIsContactModalOpen(true)}
        />

        {/* 10. Final CTA Section */}
        <CtaSection
          onOpenContact={() => setIsContactModalOpen(true)}
          onOpenQrScanner={() => setIsQrModalOpen(true)}
        />
      </main>

      {/* 11. Footer */}
      <Footer />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        selectedTable={selectedTable}
        onChangeTable={setSelectedTable}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Live Order Tracker Modal */}
      <OrderTrackerModal
        order={activePlacedOrder}
        onClose={() => setActivePlacedOrder(null)}
      />

      {/* QR Code Scanner Simulation Modal */}
      <QrModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        onSelectTable={(table) => {
          setSelectedTable(table);
        }}
      />

      {/* Request Pilot / Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {/* Always-visible Floating Cart Widget */}
      <FloatingCart
        cartItems={cartItems}
        selectedTable={selectedTable}
        isCartOpen={isCartOpen}
        onOpenCart={() => setIsCartOpen(true)}
      />

    </div>
  );
}
