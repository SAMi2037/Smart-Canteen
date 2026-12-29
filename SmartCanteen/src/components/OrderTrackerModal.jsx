import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  ChefHat, 
  BellRing, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Utensils
} from 'lucide-react';

// The wrapper decides whether the popup is shown, so the hooks inside always run in the same order.
export default function OrderTrackerModal(props) {
  if (!props.order) return null;
  return <OrderTrackerModalContent {...props} />;
}

function OrderTrackerModalContent({ order, onClose }) {
  // Stages: 0: Received, 1: Preparing, 2: Plating, 3: Served
  const [currentStage, setCurrentStage] = useState(1);
  const [minutesRemaining, setMinutesRemaining] = useState(8);

  const stages = [
    { title: 'Order Received', desc: 'Sent to Kitchen KDS terminal', icon: CheckCircle2 },
    { title: 'Chef Cooking', desc: 'Fresh ingredients on the grill', icon: ChefHat },
    { title: 'Plated & Quality Check', desc: 'Hot & ready for runner dispatch', icon: Utensils },
    { title: 'Served at Your Table', desc: 'Enjoy your hot meal!', icon: BellRing }
  ];

  const advanceStage = () => {
    if (currentStage < 3) {
      setCurrentStage((prev) => prev + 1);
      setMinutesRemaining((prev) => Math.max(0, prev - 3));
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 overflow-hidden">
        
        {/* Header Bar */}
        <div className="p-5 bg-gradient-to-r from-brand-forest to-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-brand-lime" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-emerald-200 font-bold">
                Live Order Tracking
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                Order #{order.id} • {order.table}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Card Body */}
        <div className="p-6 space-y-6">
          
          {/* Estimated Arrival Banner */}
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold">Estimated Time to Table</div>
                <div className="text-lg font-bold text-slate-900 dark:text-white">
                  {currentStage === 3 ? 'Delivered!' : `~${minutesRemaining} Minutes`}
                </div>
              </div>
            </div>

            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-200/70 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 font-bold">
              {stages[currentStage].title}
            </span>
          </div>

          {/* Stepper Visualization */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Preparation Progress</h4>
            
            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700">
              {stages.map((stg, idx) => {
                const Icon = stg.icon;
                const isPassed = idx <= currentStage;
                const isCurrent = idx === currentStage;

                return (
                  <div key={idx} className="relative flex items-start gap-4">
                    {/* Step circle */}
                    <div className={`absolute -left-6 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCurrent
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-100 dark:ring-emerald-950 shadow-sm'
                        : isPassed
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                    }`}>
                      {isPassed ? '✓' : idx + 1}
                    </div>

                    <div className="flex-1">
                      <div className={`text-sm font-bold ${isPassed ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                        {stg.title}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {stg.desc}
                      </p>
                    </div>

                    {isCurrent && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 animate-pulse">
                        In Progress
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary Pill */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-white">
              <span>Items on Table #{order.table.replace('Table ', '')}</span>
              <span className="text-emerald-700 dark:text-emerald-400">Total: ৳{order.total}</span>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 divide-y divide-slate-100 dark:divide-slate-700">
              {order.items.map((i, idx) => (
                <div key={idx} className="py-1 flex justify-between">
                  <span>{i.quantity}x {i.name}</span>
                  <span className="font-semibold text-slate-800 dark:text-white">৳{i.price * i.quantity}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
              <span>Payment: Pay After Serving (Cash/bKash)</span>
              <span>Placed at: {order.placedAt}</span>
            </div>
          </div>

          {/* Interactive Simulation Controls */}
          <div className="pt-2 flex items-center justify-between gap-3">
            {currentStage < 3 ? (
              <button
                type="button"
                onClick={advanceStage}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <span>Simulate Next Stage ({stages[currentStage + 1].title})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="w-full py-2.5 px-4 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 font-bold text-xs text-center border border-emerald-300 dark:border-emerald-700">
                🎉 Meal Served! Enjoy your food at {order.table}.
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 text-center">
          <button
            onClick={onClose}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white font-semibold"
          >
            Close & Keep Browsing
          </button>
        </div>

      </div>
    </div>
  );
}
