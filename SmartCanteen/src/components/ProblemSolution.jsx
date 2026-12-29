import React from 'react';
import { 
  Clock, 
  AlertCircle, 
  Users, 
  QrCode, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  XCircle,
  TrendingDown,
  TrendingUp,
  Zap
} from 'lucide-react';
import { PROBLEMS, SOLUTIONS } from '../data/mockData';

export default function ProblemSolution() {
  const iconMap = {
    Clock: Clock,
    AlertCircle: AlertCircle,
    Users: Users,
    QrCode: QrCode,
    Sparkles: Sparkles,
    CheckCircle2: CheckCircle2,
  };

  return (
    <section className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      
      {/* Decorative backdrop patterns */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Transforming Cafeteria Dining</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight">
            Your Cafeteria Experience, <br className="hidden sm:inline" />
            <span className="text-emerald-600 dark:text-emerald-400">Without the Waiting.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Traditional cafeteria counters lead to long queues, rushed lunch breaks, and order chaos. 
            SmartCanteen redesigns the entire workflow from table to kitchen.
          </p>
        </div>

        {/* Side-by-Side Comparison Container */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* THE PROBLEMS (Red/Slate theme) */}
          <div className="rounded-3xl p-6 sm:p-8 bg-rose-50/40 dark:bg-rose-950/20 border border-rose-100/80 dark:border-rose-900/40 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-rose-200/60 dark:border-rose-900/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 flex items-center justify-center font-bold">
                    <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">The Old Cafeteria Hassle</h3>
                    <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">Counter congestion & lost break time</p>
                  </div>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-semibold">
                  Outdated
                </span>
              </div>

              {/* Problem Cards List */}
              <div className="mt-6 space-y-4">
                {PROBLEMS.map((prob, idx) => {
                  const IconComponent = iconMap[prob.icon] || AlertCircle;
                  return (
                    <div 
                      key={prob.id}
                      className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-rose-100 dark:border-rose-900/40 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{prob.title}</h4>
                            <span className="text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950 px-2 py-0.5 rounded">
                              {prob.stat}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                            {prob.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom summary metric */}
            <div className="mt-8 pt-4 border-t border-rose-200/60 dark:border-rose-900/50 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5 font-medium text-rose-700 dark:text-rose-400">
                <TrendingDown className="w-4 h-4" />
                Diners report 35% dissatisfaction in rush hours
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">Before SmartCanteen</span>
            </div>
          </div>

          {/* THE SOLUTIONS (Emerald/Lime theme) */}
          <div className="rounded-3xl p-6 sm:p-8 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/50 shadow-soft flex flex-col justify-between relative overflow-hidden">
            
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-200/40 dark:bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-6 border-b border-emerald-200/80 dark:border-emerald-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-md shadow-emerald-600/30">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">The SmartCanteen Way</h3>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">Table-side convenience & live kitchen sync</p>
                  </div>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-600 text-white font-semibold shadow-sm">
                  Smart Solution
                </span>
              </div>

              {/* Solution Cards List */}
              <div className="mt-6 space-y-4">
                {SOLUTIONS.map((sol, idx) => {
                  const IconComponent = iconMap[sol.icon] || CheckCircle2;
                  return (
                    <div 
                      key={sol.id}
                      className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-emerald-900/50 shadow-sm hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors flex items-center justify-center shrink-0 mt-0.5">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                              {sol.title}
                            </h4>
                            <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                              {sol.stat}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                            {sol.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom summary metric */}
            <div className="mt-8 pt-4 border-t border-emerald-200/80 dark:border-emerald-800/50 flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400">
                <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                99.4% Table order accuracy & 0s queue time
              </span>
              <span className="font-semibold text-brand-forest dark:text-emerald-300">Powered by SmartCanteen</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
