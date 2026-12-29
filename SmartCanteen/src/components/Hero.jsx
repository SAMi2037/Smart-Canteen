import React from 'react';
import { 
  QrCode, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ChefHat, 
  Bell, 
  ShieldCheck, 
  Flame, 
  Utensils, 
  Plus,
  Play
} from 'lucide-react';

export default function Hero({ onOpenQrScanner, onAddToCart }) {
  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      
      {/* Background Decorative Ambient Gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-emerald-200/30 via-teal-100/20 to-transparent dark:from-emerald-500/10 dark:via-teal-500/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute -top-24 right-0 w-80 h-80 bg-brand-lightLime/40 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 -left-20 w-72 h-72 bg-emerald-100/40 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Copy, Action CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            {/* Front Round Circle Portrait Feature */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-5 pt-1">
              <div className="relative group shrink-0">
                {/* Glowing ambient ring */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-forest via-emerald-500 to-brand-lime rounded-full blur-md opacity-80 group-hover:opacity-100 transition duration-500" />
                
                {/* Round Circle Container with The_NooB logo */}
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 aspect-square rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl ring-4 ring-emerald-500/30 bg-white">
                  <img
                    src="/the-noob-logo.jpg"
                    alt="The_NooB - SmartCanteen"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Badge at bottom of circle */}
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 bg-slate-950/95 backdrop-blur-md text-brand-lime text-xs font-bold rounded-full shadow-lg border border-emerald-400/50 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>The Noobs</span>
                </div>
              </div>

              <div className="flex flex-col justify-center text-center sm:text-left space-y-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700/70 text-emerald-900 dark:text-emerald-300 text-xs sm:text-sm font-bold shadow-xs w-fit mx-auto sm:mx-0">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-300/50 animate-pulse" />
                  <span>SmartCanteen (powered by The Noobs)</span>
                </div>
                <div className="text-sm font-semibold text-emerald-800 dark:text-emerald-400">
                  Smart Food Ordering for Universities & Hospitals
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                  Next-generation digital dining infrastructure built for modern campuses and healthcare facilities.
                </p>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight leading-[1.12]">
              Skip the Queue. <br />
              <span className="bg-gradient-to-r from-brand-forest via-emerald-600 to-teal-500 dark:from-emerald-400 dark:via-brand-lime dark:to-teal-300 bg-clip-text text-transparent">
                Scan, Order & Enjoy!
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Enjoy a smarter cafeteria experience. Scan a QR code, explore the menu, order your favorite food, and get it served at your table without waiting in line.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <a
                href="#menu-preview"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-forest to-emerald-600 hover:from-emerald-900 hover:to-emerald-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-800/20 hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm sm:text-base shadow-sm hover:shadow transition-all"
              >
                <Play className="w-4 h-4 text-emerald-600 dark:text-emerald-400 fill-emerald-600 dark:fill-emerald-400" />
                <span>How It Works</span>
              </a>

              {/* Interactive Demo Scanner Button */}
              <button
                type="button"
                onClick={onOpenQrScanner}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100/90 dark:hover:bg-emerald-900/60 border border-emerald-300/80 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-medium text-xs sm:text-sm transition-all"
              >
                <QrCode className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Try QR Scan Demo</span>
              </button>
            </div>

            {/* Key Micro-Proof Highlights */}
            <div className="pt-4 grid grid-cols-3 gap-2 sm:gap-4 border-t border-slate-200/80 dark:border-slate-800 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl sm:text-2xl text-brand-forest dark:text-emerald-400">0 min</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Counter wait time</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl sm:text-2xl text-brand-forest dark:text-emerald-400">100%</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">No app download</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl sm:text-2xl text-brand-forest dark:text-emerald-400">Pay After</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Food is served</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Composition with Smartphone, Food, QR, Floating Cards */}
          <div className="lg:col-span-6 flex justify-center items-center relative">
            <div className="relative w-full max-w-md sm:max-w-lg">
              
              {/* Radial Backdrop Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 via-teal-300/20 to-lime-200/20 rounded-full blur-2xl transform scale-90 -z-10" />

              {/* Smartphone Mockup */}
              <div className="relative mx-auto w-[290px] sm:w-[320px] rounded-[42px] p-3.5 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 shadow-2xl ring-1 ring-slate-800/80 shadow-emerald-950/20">
                
                {/* Speaker & Camera Notch */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-slate-950 mr-2 border border-slate-800" />
                  <div className="w-10 h-1.5 bg-slate-800 rounded-full" />
                </div>

                {/* Smartphone Screen Content */}
                <div className="relative rounded-[32px] overflow-hidden bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 pt-8 pb-4 px-3.5 shadow-inner">
                  
                  {/* Digital Menu App Header */}
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                        SC
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">North Campus Canteen</div>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                          Table #14 • Connected
                        </div>
                      </div>
                    </div>
                    <div className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                      Live Menu
                    </div>
                  </div>

                  {/* Category Pills on Phone */}
                  <div className="flex items-center gap-1.5 py-2 overflow-x-auto text-[11px] no-scrollbar">
                    <span className="px-2.5 py-1 bg-emerald-600 text-white rounded-full font-semibold shrink-0">
                      All
                    </span>
                    <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-medium shrink-0">
                      Snacks
                    </span>
                    <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-medium shrink-0">
                      Meals
                    </span>
                    <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-medium shrink-0">
                      Drinks
                    </span>
                  </div>

                  {/* Phone Menu Food Item 1 */}
                  <div className="mt-1 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 flex gap-2.5 items-center group">
                    <img 
                      src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80" 
                      alt="Burger" 
                      className="w-14 h-14 rounded-lg object-cover shadow-sm shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">Crispy Burger</span>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">৳240</span>
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">Brioche bun, smoked mayo</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded font-semibold">
                          In Stock
                        </span>
                        <button 
                          onClick={() => onAddToCart && onAddToCart('food-1')}
                          className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700"
                          title="Add item"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Phone Menu Food Item 2 */}
                  <div className="mt-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 flex gap-2.5 items-center">
                    <img 
                      src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=200&q=80" 
                      alt="Pizza" 
                      className="w-14 h-14 rounded-lg object-cover shadow-sm shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">Artisan Pizza</span>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">৳420</span>
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">Fresh mozzarella & basil</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded font-semibold">
                          In Stock
                        </span>
                        <button 
                          onClick={() => onAddToCart && onAddToCart('food-2')}
                          className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700"
                          title="Add item"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Checkout Bar on Phone */}
                  <div className="mt-3 p-2 bg-gradient-to-r from-brand-forest to-emerald-700 rounded-xl text-white flex items-center justify-between text-xs">
                    <div>
                      <div className="text-[10px] text-emerald-200">Total (2 Items)</div>
                      <div className="font-bold">৳660</div>
                    </div>
                    <div className="px-3 py-1 bg-white text-emerald-900 rounded-lg font-bold text-[11px] shadow-sm flex items-center gap-1">
                      <span>Order to Table</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Floating Card 1: "Your Order is Preparing" (Top Left) */}
              <div className="absolute -top-6 -left-6 sm:-left-12 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-xl border border-emerald-100 dark:border-slate-700 max-w-[210px] sm:max-w-[240px] animate-float-slow z-20">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <ChefHat className="w-5 h-5 animate-bounce" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-white">Order is Preparing</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      <span>~5 mins left • Table #14</span>
                    </div>
                  </div>
                </div>
                {/* Visual Progress Bar */}
                <div className="mt-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-400 to-emerald-500 h-full rounded-full w-2/3 animate-pulse" />
                </div>
              </div>

              {/* Floating Card 2: "Order Ready!" (Bottom Right) */}
              <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-xl border border-emerald-200/80 dark:border-emerald-800/70 max-w-[220px] sm:max-w-[250px] animate-float-delayed z-20">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/30">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Order Ready!</span>
                      <Bell className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <p className="text-[10px] text-slate-600 dark:text-slate-300 mt-0.5">
                      Table #14 served freshly hot. Pay after meal.
                    </p>
                    <span className="inline-block mt-1 text-[9px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                      Paid: ৳350 (bKash/Cash)
                    </span>
                  </div>
                </div>
              </div>

              {/* QR Code Scanning Graphic (Floating Top Right) */}
              <div className="absolute top-12 -right-4 sm:-right-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-200 dark:border-slate-700 max-w-[140px] text-center z-10 hidden sm:block">
                <div className="relative w-16 h-16 mx-auto bg-slate-900 rounded-xl p-1.5 flex items-center justify-center overflow-hidden border border-slate-700">
                  <QrCode className="w-full h-full text-white" />
                  {/* Laser scan line animation */}
                  <div className="absolute left-0 right-0 h-0.5 bg-brand-lime shadow-glow animate-scan" />
                </div>
                <div className="text-[10px] font-bold text-slate-800 dark:text-white mt-1.5">Scan Table QR</div>
                <div className="text-[9px] text-slate-500 dark:text-slate-400">Auto Table Sync</div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
