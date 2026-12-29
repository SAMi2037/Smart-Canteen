import React, { useState, useEffect } from 'react';
import { 
  Utensils, 
  QrCode, 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight,
  Sun,
  Moon
} from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, onOpenQrScanner, onOpenContact, theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Features', href: '#features' },
    { name: 'Menu Preview', href: '#menu-preview' },
    { name: 'Dashboard', href: '#dashboard-preview' },
    { name: 'For Cafeterias', href: '#for-cafeterias' },
    { name: 'Contact', href: '#contact' },
  ];

  const isDark = theme === 'dark';

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm border-b border-emerald-100/60 dark:border-slate-800 py-3' 
          : 'bg-white/80 dark:bg-slate-950/85 backdrop-blur-sm py-4 border-b border-emerald-50 dark:border-slate-800/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-forest via-emerald-700 to-brand-lime flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-display font-bold text-xl tracking-tight text-brand-navy dark:text-white">
                  Smart<span className="text-emerald-600 dark:text-emerald-400">Canteen</span>
                </span>
                <span className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/80 border border-emerald-300/80 dark:border-emerald-700/70 px-2 py-0.5 rounded-full shadow-xs">
                  powered by The Noobs
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium -mt-0.5 hidden sm:inline-block">
                QR-Based Cafeteria Platform
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-2 py-2 whitespace-nowrap text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-emerald-50/70 dark:hover:bg-slate-800/70 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Interactive Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 ml-auto xl:ml-0 whitespace-nowrap">
            {/* Quick QR Scanner Simulator Trigger */}
            <button
              onClick={onOpenQrScanner}
              type="button"
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800 rounded-xl transition-all hover:shadow-sm"
              title="Simulate scanning a cafeteria table QR code"
            >
              <QrCode className="w-4 h-4 text-emerald-600 dark:text-emerald-400 animate-pulse" />
              <span className="xl:hidden 2xl:inline">Scan Table QR</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              type="button"
              className="relative p-2.5 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 rounded-xl transition-all border border-slate-200/60 dark:border-slate-700"
              aria-label="View Order Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-600 text-white text-[11px] font-bold rounded-full flex items-center justify-center animate-bounce shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Primary CTA */}
            <button
              onClick={onOpenContact}
              type="button"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-forest to-emerald-600 hover:from-emerald-800 hover:to-emerald-700 rounded-xl shadow-md shadow-emerald-700/20 hover:shadow-lg transition-all active:scale-95"
            >
              <span>Get Started</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Dark / Light Theme Toggle right beside Get Started */}
            <button
              onClick={onToggleTheme}
              type="button"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200/80 dark:border-slate-700 shadow-sm transition-all active:scale-95"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-semibold text-slate-200 hidden xl:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-700" />
                  <span className="text-xs font-semibold text-slate-700 hidden xl:inline">Dark</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex xl:hidden items-center gap-2 sm:ml-2">
            <button
              onClick={onToggleTheme}
              type="button"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="sm:hidden p-2 text-slate-700 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 rounded-lg transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={onOpenCart}
              type="button"
              className="sm:hidden relative p-2 text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden max-h-[80vh] overflow-y-auto bg-white/98 dark:bg-slate-950/98 border-b border-emerald-100 dark:border-slate-800 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800 rounded-lg"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQrScanner();
              }}
              type="button"
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 rounded-xl"
            >
              <QrCode className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Simulate Table QR Scan</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                type="button"
                className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-gradient-to-r from-brand-forest to-emerald-600 rounded-xl shadow-md"
              >
                <span>Get Started / Book Demo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={onToggleTheme}
                type="button"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-700 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
