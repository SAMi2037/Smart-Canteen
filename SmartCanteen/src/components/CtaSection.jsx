import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  PhoneCall, 
  Mail, 
  QrCode,
  CheckCircle,
  Building2
} from 'lucide-react';

export default function CtaSection({ onOpenContact, onOpenQrScanner }) {
  return (
    <section className="py-20 bg-brand-cream dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Card */}
        <div className="relative rounded-[36px] bg-gradient-to-br from-brand-forest via-emerald-900 to-slate-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden border border-emerald-500/20">
          
          {/* Ambient glowing circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-lime/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-brand-lime" />
              <span>Modernize Your Cafeteria Today</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight leading-tight text-white">
              Ready to Make Cafeteria Ordering Smarter?
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl mx-auto">
              Say goodbye to long queues and welcome a faster, more organized cafeteria experience with SmartCanteen.
            </p>

            {/* Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-brand-lime hover:bg-emerald-400 text-brand-dark font-display font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-display font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-emerald-300" />
                <span>Contact Us</span>
              </button>

              <button
                type="button"
                onClick={onOpenQrScanner}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-slate-900/60 hover:bg-slate-900/90 border border-emerald-500/30 text-emerald-300 font-display font-semibold text-sm sm:text-base transition-all"
              >
                <QrCode className="w-4 h-4 text-brand-lime" />
                <span>Try Instant QR Demo</span>
              </button>
            </div>

            {/* Guarantee / trust highlights */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-emerald-200/80">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-brand-lime" />
                <span>Zero hardware installation costs</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-brand-lime" />
                <span>Works on all iOS & Android phones</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-brand-lime" />
                <span>30-Day Free Pilot for Campuses & Hospitals</span>
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
