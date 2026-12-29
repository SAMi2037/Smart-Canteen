import React from 'react';
import { ShoppingBag, ChevronUp } from 'lucide-react';

export default function FloatingCart({
  cartItems,
  selectedTable,
  isCartOpen,
  onOpenCart,
}) {
  if (isCartOpen) return null;

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <button
      type="button"
      onClick={onOpenCart}
      aria-label="Open floating cart menu"
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl transition-all duration-300 hover:-translate-y-1 active:scale-95 border ${
        totalCount > 0
          ? 'bg-gradient-to-r from-brand-forest to-emerald-600 text-white border-emerald-400/40 shadow-emerald-900/30'
          : 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-slate-800 dark:text-slate-100 border-emerald-200 dark:border-slate-700 hover:border-emerald-400 dark:hover:border-emerald-500'
      }`}
    >
      {/* Icon with count badge */}
      <div
        className={`relative w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
          totalCount > 0
            ? 'bg-white/15 text-white'
            : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
        }`}
      >
        <ShoppingBag className="w-5 h-5" />
        <span
          className={`absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm ${
            totalCount > 0
              ? 'bg-brand-lime text-brand-dark'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          {totalCount}
        </span>
      </div>

      {/* Labels */}
      <div className="text-left pr-1">
        <div className="text-xs font-bold leading-tight flex items-center gap-1.5">
          <span>{totalCount > 0 ? 'View Order Cart' : 'Your Tray'}</span>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
              totalCount > 0
                ? 'bg-white/15 text-emerald-100'
                : 'bg-emerald-100/80 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
            }`}
          >
            {selectedTable}
          </span>
        </div>
        <div
          className={`text-[11px] font-semibold mt-0.5 ${
            totalCount > 0
              ? 'text-emerald-100'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {totalCount > 0
            ? `${totalCount} ${totalCount === 1 ? 'item' : 'items'} • ৳${totalAmount}`
            : 'Empty • Add food from menu'}
        </div>
      </div>

      <ChevronUp
        className={`w-4 h-4 transition-transform group-hover:-translate-y-0.5 ${
          totalCount > 0 ? 'text-emerald-200' : 'text-slate-400'
        }`}
      />
    </button>
  );
}
