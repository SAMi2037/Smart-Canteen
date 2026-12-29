import React from 'react';
import { 
  QrCode, 
  Activity, 
  Compass, 
  WalletCards, 
  Boxes, 
  LayoutDashboard,
  CheckCircle,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { SMART_FEATURES } from '../data/mockData';

export default function SmartFeatures() {
  const iconComponents = {
    QrCode: QrCode,
    Activity: Activity,
    Compass: Compass,
    WalletCards: WalletCards,
    Boxes: Boxes,
    LayoutDashboard: LayoutDashboard,
  };

  const featureDetails = [
    {
      id: 'feat-1',
      perk: 'Zero App Installs',
      tech: 'Progressive Web App + Instant QR'
    },
    {
      id: 'feat-2',
      perk: 'Real-Time Sync',
      tech: 'WebSockets & Live Kitchen Queue'
    },
    {
      id: 'feat-3',
      perk: 'Transparent Status',
      tech: '4-Stage Live Progress Engine'
    },
    {
      id: 'feat-4',
      perk: 'Flexible Billing',
      tech: 'bKash, Nagad, Cards & Cash'
    },
    {
      id: 'feat-5',
      perk: 'Zero Food Waste',
      tech: 'Automated Threshold Alerts'
    },
    {
      id: 'feat-6',
      perk: 'Full Control',
      tech: 'Comprehensive Analytics & POS'
    }
  ];

  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-100/30 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-100/30 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Built for High Efficiency</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight">
            Everything Your Cafeteria Needs.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            From table-side QR orders to automated kitchen stock monitoring, SmartCanteen provides an end-to-end ecosystem that delight diners and streamlines cafeteria operations.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SMART_FEATURES.map((feature, idx) => {
            const Icon = iconComponents[feature.icon] || QrCode;
            const extra = featureDetails[idx];

            return (
              <div
                key={feature.id}
                className="group p-7 rounded-3xl bg-slate-50/70 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-600 hover:bg-white dark:hover:bg-slate-900 shadow-sm hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  
                  {/* Top Bar: Icon & Pill */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shadow-sm group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-colors">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 shadow-xs">
                      {extra.perk}
                    </span>
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Tech Detail */}
                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    {extra.tech}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
