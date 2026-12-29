import React, { useState } from 'react';
import { 
  ScanLine, 
  UtensilsCrossed, 
  Receipt, 
  ArrowRight, 
  Smartphone, 
  Sparkles, 
  Check, 
  CreditCard,
  ChefHat,
  BellRing
} from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';

export default function HowItWorks({ onOpenQrScanner }) {
  const [activeStep, setActiveStep] = useState(0);

  const stepDetails = [
    {
      previewTitle: "Step 1: Point Phone Camera",
      previewSub: "Table #14 Detected",
      badge: "Instant Progressive Web Menu",
      content: (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-2xl bg-slate-900 p-2 flex items-center justify-center relative mb-3">
            <ScanLine className="w-10 h-10 text-emerald-400 animate-pulse" />
            <div className="absolute inset-x-2 top-2 h-0.5 bg-emerald-400 shadow-glow animate-scan" />
          </div>
          <div className="text-xs font-bold text-slate-800 dark:text-white">Canteen Table #14</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Camera reads URL instantly • Zero app download</p>
          <div className="mt-2.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold border border-emerald-200 dark:border-emerald-800">
            ✓ Connected to Kitchen Queue
          </div>
        </div>
      )
    },
    {
      previewTitle: "Step 2: Customize & Place Order",
      previewSub: "Live Inventory & Pricing in ৳",
      badge: "Straight to Kitchen KDS",
      content: (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white">
            <span>Your Selected Items</span>
            <span className="text-emerald-600 dark:text-emerald-400">Table #14</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 py-1">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded font-bold flex items-center justify-center text-[10px]">1x</span>
              <span>Crispy Chicken Burger</span>
            </div>
            <span className="font-semibold">৳240</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 py-1">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded font-bold flex items-center justify-center text-[10px]">1x</span>
              <span>Fresh Mango Juice</span>
            </div>
            <span className="font-semibold">৳110</span>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
            <span>Total to Pay After Serving</span>
            <span className="text-emerald-700 dark:text-emerald-400">৳350</span>
          </div>
        </div>
      )
    },
    {
      previewTitle: "Step 3: Table Service & Payment",
      previewSub: "Chef Plated → Table Handoff",
      badge: "Pay via bKash, Card, or Cash",
      content: (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-2">
            <BellRing className="w-6 h-6 animate-bounce" />
          </div>
          <div className="text-xs font-bold text-slate-900 dark:text-white">Meal Served Hot at Table #14</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Enjoy your meal! The attendant brings your check.</p>
          <div className="mt-3 grid grid-cols-3 gap-2 w-full text-[10px] font-semibold text-slate-700 dark:text-slate-300">
            <span className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">bKash QR</span>
            <span className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Nagad</span>
            <span className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Cash / Card</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-slate-50 via-emerald-50/20 to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Effortless Flow</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight">
            Three Simple Steps to <br />
            <span className="text-emerald-600 dark:text-emerald-400">Enjoy Your Meal.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            No long counter queues, no confusing token calling, no app downloads. 
            Experience cafeteria dining the way it should be.
          </p>
        </div>

        {/* 3 Step Connected Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Subtle connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[18%] right-[18%] h-0.5 bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200 dark:from-emerald-900 dark:via-emerald-600 dark:to-emerald-900 -translate-y-12 z-0" />

          {/* Step 1 */}
          <div 
            onClick={() => setActiveStep(0)}
            className={`relative z-10 rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900 border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
              activeStep === 0 
                ? 'border-emerald-500 shadow-soft-lg ring-2 ring-emerald-500/20 -translate-y-2' 
                : 'border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-display font-bold text-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  01
                </span>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                  Step 1
                </span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center mb-5 shadow-md shadow-emerald-700/20">
                <ScanLine className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                Scan the QR Code
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                Scan the QR code placed on your cafeteria table to open the digital menu. Works instantly with any smartphone camera.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Zero App Download</span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenQrScanner();
                }}
                className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-bold flex items-center gap-1"
              >
                <span>Test QR</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div 
            onClick={() => setActiveStep(1)}
            className={`relative z-10 rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900 border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
              activeStep === 1 
                ? 'border-emerald-500 shadow-soft-lg ring-2 ring-emerald-500/20 -translate-y-2' 
                : 'border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-display font-bold text-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  02
                </span>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                  Step 2
                </span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 text-white flex items-center justify-center mb-5 shadow-md shadow-emerald-700/20">
                <UtensilsCrossed className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                Choose & Order
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                Explore food items, check prices and availability, add items to your cart, and place your order directly to the kitchen display.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Live Kitchen Sync</span>
              <a href="#menu-preview" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-bold flex items-center gap-1">
                <span>View Menu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Step 3 */}
          <div 
            onClick={() => setActiveStep(2)}
            className={`relative z-10 rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900 border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
              activeStep === 2 
                ? 'border-emerald-500 shadow-soft-lg ring-2 ring-emerald-500/20 -translate-y-2' 
                : 'border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-display font-bold text-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  03
                </span>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                  Step 3
                </span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-900 text-white flex items-center justify-center mb-5 shadow-md shadow-emerald-900/20">
                <Receipt className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                Receive & Pay
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                Track your food preparation, receive your meal at your table, and pay after serving using cash, bKash, Nagad, or cards.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Pay After Serving</span>
              <span className="text-slate-400 font-medium">bKash • Nagad • Cash</span>
            </div>
          </div>

        </div>

        {/* Interactive Step Preview Inspector */}
        <div className="mt-12 max-w-2xl mx-auto rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Live Simulation Preview
              </span>
              <h4 className="text-lg font-bold text-white">
                {stepDetails[activeStep].previewTitle}
              </h4>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800 p-1 rounded-xl">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    activeStep === idx 
                      ? 'bg-emerald-600 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Step {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-md mx-auto">
            {stepDetails[activeStep].content}
          </div>
        </div>

      </div>
    </section>
  );
}
