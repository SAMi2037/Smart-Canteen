import React from 'react';
import { 
  GraduationCap, 
  Stethoscope, 
  CheckCircle2, 
  Clock, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  HeartPulse,
  BookOpen
} from 'lucide-react';

export default function Institutions({ onOpenContact }) {
  return (
    <section id="for-cafeterias" className="py-24 bg-white dark:bg-slate-950 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Tailored Operations</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight">
            Designed for Busy Cafeterias.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Whether serving thousands of ravenous students between 15-minute lecture breaks, or providing round-the-clock nourishment for emergency hospital staff.
          </p>
        </div>

        {/* 2 Focused Segment Cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* CARD 1: University Cafeterias */}
          <div className="rounded-3xl p-8 bg-gradient-to-b from-emerald-50/60 via-white to-slate-50/50 dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 border border-emerald-200/80 dark:border-emerald-800/50 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between group">
            <div>
              {/* Badge & Icon Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950 px-3 py-1 rounded-full">
                  Campus & Higher Ed
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                University Cafeterias
              </h3>

              {/* Tagline */}
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                Help students, teachers, and university staff order food without standing in long queues.
              </p>

              {/* Body */}
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                Campus cafeterias face huge surges during the 15-to-30 minute break between lectures. SmartCanteen allows hundreds of students to scan table QR codes simultaneously, ordering their favorite budget meals and beverages without overcrowding food counters.
              </p>

              {/* Key Benefits List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Zero Line Crowding:</strong> Distributes orders across tables so students can study or socialize while food is prepped.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Group Dining & Split Pay:</strong> Friends sitting together can add items to the same table order or pay individually.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Affordable & Mobile-Friendly:</strong> Instant web app with student-friendly snacks and local mobile wallets (bKash & Nagad).
                  </div>
                </div>
              </div>

              {/* Campus quote / testimonial */}
              <div className="mt-6 p-4 rounded-2xl bg-white dark:bg-slate-950/70 border border-emerald-100 dark:border-emerald-900/50 text-xs text-slate-600 dark:text-slate-300 italic">
                "During lunch hour, counter lines used to spill out of the cafeteria hallway. With SmartCanteen QR tables, average table turnaround jumped by 40%."
                <div className="mt-2 font-bold not-italic text-slate-900 dark:text-white text-[11px]">
                  — Prof. Harun Rashid, Campus Facilities Director
                </div>
              </div>
            </div>

            {/* Bottom action */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                Ideal for 500+ daily student diners
              </span>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300"
              >
                <span>Deploy Campus Pilot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CARD 2: Hospital Cafeterias */}
          <div className="rounded-3xl p-8 bg-gradient-to-b from-teal-50/60 via-white to-slate-50/50 dark:from-teal-950/30 dark:via-slate-900 dark:to-slate-900 border border-teal-200/80 dark:border-teal-800/50 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between group">
            <div>
              {/* Badge & Icon Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-teal-700 text-white flex items-center justify-center shadow-lg shadow-teal-700/30 group-hover:scale-105 transition-transform">
                  <Stethoscope className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold text-teal-800 dark:text-teal-300 bg-teal-100/80 dark:bg-teal-950 px-3 py-1 rounded-full">
                  Healthcare & Medical Centers
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                Hospital Cafeterias
              </h3>

              {/* Tagline */}
              <p className="text-sm font-semibold text-teal-700 dark:text-teal-400 mt-1">
                Make food ordering more convenient for doctors, nurses, patients, visitors, and hospital employees.
              </p>

              {/* Body */}
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                Hospital healthcare workers operate under unpredictable shifts and strict clinical sanitization requirements. SmartCanteen enables doctors and on-duty nurses to quickly order hot, fresh meals without waiting in crowded lines with visitors.
              </p>

              {/* Key Benefits List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Quiet & Sanitized Experience:</strong> Minimizes counter crowds and loud token calling in sensitive healthcare environments.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">24/7 Shift Support:</strong> Dynamic night menus and automated food inventory for late-night nursing and surgical staff.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Clear Dietary & Hygiene Badges:</strong> Transparent allergen, calorie, and dietary tags (low sodium, halal, diabetic-friendly).
                  </div>
                </div>
              </div>

              {/* Hospital quote / testimonial */}
              <div className="mt-6 p-4 rounded-2xl bg-white dark:bg-slate-950/70 border border-teal-100 dark:border-teal-900/50 text-xs text-slate-600 dark:text-slate-300 italic">
                "Our surgeons and nurses rarely get more than 15 minutes between rotations. SmartCanteen allows them to sit, scan, and eat without wasting a single second in line."
                <div className="mt-2 font-bold not-italic text-slate-900 dark:text-white text-[11px]">
                  — Dr. Nusrat Jahan, Medical Superintendent
                </div>
              </div>
            </div>

            {/* Bottom action */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-teal-800 dark:text-teal-400">
                24/7 Hospital Cafeteria Solution
              </span>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 hover:text-teal-900 dark:hover:text-teal-300"
              >
                <span>Request Healthcare Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
