import React, { useState } from 'react';
import { 
  X, 
  Send, 
  CheckCircle2, 
  Building2, 
  Mail, 
  Phone, 
  User, 
  Sparkles,
  GraduationCap,
  Stethoscope
} from 'lucide-react';

const CONTACT_EMAIL = 'samialsayed63@gmail.com';

// The wrapper decides whether the popup is shown, so the hooks inside always run in the same order.
export default function ContactModal(props) {
  if (!props.isOpen) return null;
  return <ContactModalContent {...props} />;
}

function ContactModalContent({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    type: 'University Cafeteria',
    diners: '300 - 800 diners / day',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // The site has no backend, so the request is sent from the visitor's own email app.
  const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Cafeteria pilot request - ${formData.institution}`
  )}&body=${encodeURIComponent(
    [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Institution: ${formData.institution}`,
      `Phone: ${formData.phone}`,
      `Facility type: ${formData.type}`,
      `Daily diners: ${formData.diners}`,
      '',
      formData.message
    ].join('\n')
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = mailtoLink;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-brand-forest to-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Building2 className="w-6 h-6 text-brand-lime" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Request a Cafeteria Pilot
              </h3>
              <p className="text-xs text-emerald-100">
                30-day trial for universities & hospitals
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                One more step: press Send
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{formData.name || 'there'}</strong>. Your email app should open with the request filled in. It reaches us once you press Send. If nothing opened,{' '}
                <a href={mailtoLink} className="text-emerald-700 dark:text-emerald-400 font-semibold underline">
                  try again
                </a>{' '}
                or write to <strong>{CONTACT_EMAIL}</strong>.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all"
                >
                  Back to SmartCanteen
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Your Full Name *</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Asaduzzaman"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="admin@university.edu.bd"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Institution Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Institution / Organization *</label>
                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Central Medical College"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone / Mobile (WhatsApp) *</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="+880 1712-345678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Facility Type & Daily Volume */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Facility Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="University Cafeteria">University Cafeteria</option>
                    <option value="Hospital & Clinic Cafeteria">Hospital & Clinic Cafeteria</option>
                    <option value="Corporate / Tech Park Canteen">Corporate / Tech Park Canteen</option>
                    <option value="Independent Food Court">Independent Food Court</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Estimated Daily Diners</label>
                  <select
                    value={formData.diners}
                    onChange={(e) => setFormData({ ...formData, diners: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="Under 300 diners / day">Under 300 diners / day</option>
                    <option value="300 - 800 diners / day">300 - 800 diners / day</option>
                    <option value="800 - 2,000 diners / day">800 - 2,000 diners / day</option>
                    <option value="2,000+ diners / day">2,000+ diners / day</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">How can we assist you?</label>
                <textarea
                  rows="3"
                  placeholder="Tell us about your current cafeteria setup, counter rush hours, or desired launch date..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brand-forest to-emerald-600 hover:from-emerald-900 hover:to-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Pilot Demo Request</span>
                </button>
              </div>

              {/* Direct Contact & GitHub Links */}
              <div className="pt-2 text-center text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <span className="flex items-center gap-1">
                  <span>Email:</span>
                  <a
                    href="mailto:samialsayed63@gmail.com"
                    className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 font-semibold underline"
                  >
                    samialsayed63@gmail.com
                  </a>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span>GitHub:</span>
                  <a 
                    href="https://github.com/SAMi2037" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 font-semibold underline"
                  >
                    github.com/SAMi2037
                  </a>
                </span>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
