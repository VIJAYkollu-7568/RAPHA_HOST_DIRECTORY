import { Heart, Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 44 44" fill="none" className="w-9 h-9">
                <path d="M22 2L4 10V22C4 31.9 11.8 41.2 22 44C32.2 41.2 40 31.9 40 22V10L22 2Z" fill="url(#fg)" />
                <path d="M19 14H25V19H30V25H25V30H19V25H14V19H19V14Z" fill="white" />
                <defs>
                  <linearGradient id="fg" x1="4" y1="2" x2="40" y2="44">
                    <stop stopColor="#1e40af" /><stop offset="1" stopColor="#0d9488" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-xl font-black text-white tracking-tight">rapha</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Your trusted healthcare companion. Discover hospitals, book appointments, and track your queue — all in one place.
            </p>
            <div className="flex gap-3">
              {(['𝕏', 'in', '📷', 'f'] as const).map((label, i) => (
                <motion.a key={i} href="#" whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-teal-400 hover:bg-teal-900/40 transition-colors text-xs font-bold">
                  {label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {['Find Doctors', 'Explore Hospitals', 'Book Appointment', 'Queue Tracking', 'Health Records'].map(s => (
                <li key={s}><a href="#" className="hover:text-teal-400 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {['About Us', 'Careers', 'Press', 'Blog', 'Privacy Policy', 'Terms of Service'].map(s => (
                <li key={s}><a href="#" className="hover:text-teal-400 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5"><Phone size={14} className="text-teal-400 shrink-0" /> 1800-RAPHA-CARE</li>
              <li className="flex items-center gap-2.5"><Mail size={14} className="text-teal-400 shrink-0" /> hello@rapha.health</li>
              <li className="flex items-start gap-2.5"><MapPin size={14} className="text-teal-400 shrink-0 mt-0.5" /> HITEC City, Hyderabad, Telangana 500081</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-slate-500">
          <span>© 2026 RAPHA Health Technologies Pvt. Ltd. All rights reserved.</span>
          <span className="flex items-center gap-1">Made with <Heart size={12} className="text-red-400 fill-red-400" /> for better healthcare</span>
        </div>
      </div>
    </footer>
  );
}
