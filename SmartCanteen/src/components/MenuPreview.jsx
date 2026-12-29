import React, { useState } from 'react';
import { 
  Plus, 
  Check, 
  Clock, 
  Flame, 
  Sparkles, 
  ShoppingBag, 
  Search, 
  Info, 
  ChevronRight,
  Star
} from 'lucide-react';
import { MENU_ITEMS, CATEGORIES } from '../data/mockData';

export default function MenuPreview({ onAddToCart, cartItems, selectedTable }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState(null);

  // Filter items
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (item) => {
    onAddToCart(item);
    setJustAddedId(item.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1200);
  };

  // Helper to get quantity already in cart
  const getItemCartQuantity = (id) => {
    const found = cartItems.find((i) => i.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu-preview" className="py-24 bg-brand-cream dark:bg-slate-950 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Live Kitchen Menu • {selectedTable} Active</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight">
              Explore What's Cooking Today.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              Freshly prepared meals, snacks, and chilled beverages. Real-time availability synced with the kitchen. Pay conveniently after food is served to your table.
            </p>
          </div>

          {/* Quick Notice Badge */}
          <div className="bg-white/80 dark:bg-slate-900/90 backdrop-blur-sm p-3.5 rounded-2xl border border-emerald-200/70 dark:border-emerald-800/70 shadow-sm flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold text-sm">
              ৳
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">Currency in Bangladeshi Taka</div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">Pay After Serving (bKash/Cash/Card)</div>
            </div>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-700/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search burgers, pasta, juice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent shadow-sm"
            />
          </div>

        </div>

        {/* Menu Cards Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => {
            const currentQty = getItemCartQuantity(item.id);
            const isJustAdded = justAddedId === item.id;

            return (
              <div
                key={item.id}
                className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-600 shadow-sm hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  
                  {/* Food Image Container */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient Overlay for contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-900 dark:text-white shadow-sm">
                        {item.badge}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-600/90 backdrop-blur-md text-white">
                        {item.dietary}
                      </span>
                    </div>

                    {/* Availability Badge */}
                    <div className="absolute bottom-3 left-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur-md flex items-center gap-1.5 shadow-sm ${
                        item.availabilityType === 'in-stock'
                          ? 'bg-emerald-500/95 text-white'
                          : 'bg-amber-500/95 text-white'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        {item.availability}
                      </span>
                    </div>

                    {/* Rating Pill */}
                    <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-2 py-1 rounded-xl shadow-sm flex items-center gap-1 text-xs font-bold text-slate-800 dark:text-white">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{item.rating}</span>
                    </div>

                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium mb-1.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Prep: {item.prepTime}</span>
                      </span>
                      <span>{item.calories}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                      {item.name}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                </div>

                {/* Bottom Bar: Price & Add to Cart Button */}
                <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between mt-auto">
                  <div>
                    <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Price</div>
                    <div className="text-xl font-display font-extrabold text-brand-navy dark:text-white">
                      ৳{item.price}
                    </div>
                  </div>

                  {/* Add to Cart button */}
                  <button
                    onClick={() => handleAdd(item)}
                    type="button"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 active:scale-95 shadow-sm ${
                      isJustAdded
                        ? 'bg-emerald-700 text-white shadow-emerald-700/30'
                        : currentQty > 0
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-4 h-4 animate-scaleUp" />
                        <span>Added!</span>
                      </>
                    ) : currentQty > 0 ? (
                      <>
                        <ShoppingBag className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                        <span>Added ({currentQty}) +</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Banner with Cart prompt */}
        {cartItems.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-brand-forest via-emerald-800 to-teal-800 rounded-3xl p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white font-bold">
                <ShoppingBag className="w-6 h-6 text-brand-lime" />
              </div>
              <div>
                <h4 className="text-lg font-bold">You have {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items in your tray</h4>
                <p className="text-xs text-emerald-200">{selectedTable} • No prepayment needed • Ready to send to kitchen</p>
              </div>
            </div>
            <a
              href="#dashboard-preview"
              onClick={(e) => {
                e.preventDefault();
                // trigger cart view
                const cartBtn = document.querySelector('[aria-label="View Order Cart"]');
                if (cartBtn) cartBtn.click();
              }}
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-emerald-900 font-bold text-sm shadow-md transition-all whitespace-nowrap flex items-center gap-2"
            >
              <span>View Cart & Place Order</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        )}

      </div>
    </section>
  );
}
