import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronRight, Star, Shield, Clock, Zap } from 'lucide-react';
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import HospitalCard from '../components/HospitalCard';
import DoctorCard from '../components/DoctorCard';
import bgVideo from '../assets/video.mp4';
import { hospitals, doctors, specialties, testimonials } from '../data/mockData';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'doctors' | 'hospitals'>('doctors');
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div className="min-h-screen bg-white">
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

        {/* Your uploaded video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={bgVideo} type="video/mp4" />
          </video>
          {/* gradient — darker so white text reads clearly over video */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        {/* text + journey chart — perfectly centred */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 bg-white/90 border border-teal-200
                       text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
          >
            <Zap size={11} className="text-teal-500" />
            AI-Powered Healthcare Platform
          </motion.div>

          {/* Slogan */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white drop-shadow-lg leading-tight tracking-tight mb-3"
          >
            Your Health,{' '}
            <span className="gradient-text">Your Time,</span>{' '}
            Your Care.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm text-white/90 drop-shadow leading-relaxed mb-6 max-w-md mx-auto"
          >
            Book a doctor in seconds, track your queue live, and walk out healthy — all in under 10 minutes.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          >
            <Link to="/doctors">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white
                           font-bold rounded-xl shadow-lg text-xs flex items-center gap-1.5">
                Find a Doctor <ChevronRight size={13} />
              </motion.button>
            </Link>
            <Link to="/hospitals">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="px-5 py-2.5 bg-white/95 text-slate-700 font-bold rounded-xl
                           shadow-lg text-xs flex items-center gap-1.5
                           hover:bg-white transition-colors">
                Explore Hospitals <ChevronRight size={13} />
              </motion.button>
            </Link>
          </motion.div>

          {/* ── Journey Steps Chart ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="bg-white/15 backdrop-blur-md rounded-2xl border border-white/30 p-4 shadow-xl"
          >
            <div className="flex items-center justify-center gap-0">
              {[
                { icon: '📱', label: 'Book\nAppointment',  color: 'from-teal-400 to-teal-500',   time: 'Step 1' },
                { icon: '🚗', label: 'Travel\nTracking',   color: 'from-blue-400 to-blue-500',   time: 'Step 2' },
                { icon: '🏥', label: 'Hospital\nArrived',  color: 'from-violet-400 to-violet-500', time: 'Step 3' },
                { icon: '👨‍⚕️', label: 'Doctor\nConsult',   color: 'from-orange-400 to-orange-500', time: 'Step 4' },
                { icon: '✅', label: 'Done in\n10 Minutes', color: 'from-emerald-400 to-emerald-500', time: 'Step 5' },
              ].map((step, i) => (
                <div key={i} className="flex items-center">
                  {/* Step card */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1, type: 'spring', stiffness: 200 }}
                    className="flex flex-col items-center gap-1.5 w-20 sm:w-24"
                  >
                    {/* Icon circle */}
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${step.color}
                                    flex items-center justify-center shadow-lg text-lg
                                    ring-2 ring-white/60`}>
                      {step.icon}
                    </div>
                    {/* Step number */}
                    <span className="text-[9px] font-bold text-white/70 uppercase tracking-widest">
                      {step.time}
                    </span>
                    {/* Label */}
                    <div className="text-center">
                      {step.label.split('\n').map((line, j) => (
                        <p key={j} className="text-[10px] font-bold text-white leading-tight">{line}</p>
                      ))}
                    </div>
                  </motion.div>

                  {/* Arrow connector */}
                  {i < 4 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.7 + i * 0.1, duration: 0.3 }}
                      className="flex items-center mx-1"
                    >
                      <div className="h-px w-6 sm:w-8 bg-white/40" />
                      <svg width="8" height="10" viewBox="0 0 8 10" className="text-white/60 shrink-0">
                        <path d="M1 1l6 4-6 4" stroke="currentColor" strokeWidth="1.5"
                          fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Timer bar */}
            <div className="mt-4 flex items-center gap-3">
              <span className="text-[10px] text-white/70 font-semibold whitespace-nowrap">Total time</span>
              <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-teal-400 via-blue-400 to-emerald-400"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.5, delay: 1.0, ease: 'easeOut' }}
                />
              </div>
              <span className="text-[10px] font-black text-emerald-300 whitespace-nowrap">~10 min ✓</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── SPECIALTIES ── */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Browse by</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-2">Top Specialties</h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto">Find specialists across all major medical departments with verified credentials and real patient reviews.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {specialties.map((sp, i) => (
              <motion.div
                key={sp.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ scale: 1.08, y: -4 }}
                className={`bg-gradient-to-br ${sp.color} border ${sp.border} rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer group transition-all duration-300`}
              >
                <motion.span
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl"
                >
                  {sp.icon}
                </motion.span>
                <span className="text-xs font-bold text-slate-700 text-center leading-tight">{sp.name}</span>
                <span className="text-xs text-slate-400">{sp.count} docs</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOSPITALS & DOCTORS tabs ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Discover</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-2">Hospitals & Doctors</h2>
            </div>
            {/* Tab switcher */}
            <div className="flex bg-slate-100 rounded-xl p-1">
              {(['doctors', 'hospitals'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${
                    activeTab === tab
                      ? 'bg-white text-teal-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'hospitals' ? (
              <motion.div
                key="hospitals"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {hospitals.slice(0, 6).map((h, i) => <HospitalCard key={h.id} hospital={h} index={i} />)}
              </motion.div>
            ) : (
              <motion.div
                key="doctors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {doctors.slice(0, 6).map((d, i) => <DoctorCard key={d.id} doctor={d} index={i} />)}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-center mt-10">
            <Link to={activeTab === 'hospitals' ? '/hospitals' : '/doctors'}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3.5 border-2 border-teal-500 text-teal-600 font-bold rounded-xl hover:bg-teal-50 transition-colors text-sm"
              >
                View All {activeTab === 'hospitals' ? 'Hospitals' : 'Doctors'} →
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-gradient-to-br from-teal-50/50 to-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Simple Process</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-2">How RAPHA Works</h2>
            <p className="text-slate-500 mt-3">From search to consultation in four simple steps.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                emoji: '🔍',
                svg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
                    <circle cx="22" cy="22" r="14" stroke="#0d9488" strokeWidth="3" fill="#f0fdf4"/>
                    <line x1="32" y1="32" x2="42" y2="42" stroke="#0d9488" strokeWidth="3" strokeLinecap="round"/>
                    <circle cx="22" cy="22" r="7" fill="#99f6e4"/>
                  </svg>
                ),
                title: 'Search',
                desc: 'Find doctors and hospitals by specialty, location, or name.',
                color: 'from-teal-500 to-emerald-500',
                bg: 'bg-teal-50',
                border: 'border-teal-100',
              },
              {
                step: '02',
                emoji: '⭐',
                svg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
                    <polygon points="24,4 29,18 44,18 32,27 37,42 24,33 11,42 16,27 4,18 19,18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round"/>
                    <polygon points="24,10 28,20 38,20 30,26 33,37 24,31 15,37 18,26 10,20 20,20" fill="#fbbf24"/>
                  </svg>
                ),
                title: 'Compare',
                desc: 'Read ratings, reviews and check availability at a glance.',
                color: 'from-amber-500 to-orange-500',
                bg: 'bg-amber-50',
                border: 'border-amber-100',
              },
              {
                step: '03',
                emoji: '📅',
                svg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
                    <rect x="6" y="10" width="36" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2.5"/>
                    <line x1="6" y1="20" x2="42" y2="20" stroke="#3b82f6" strokeWidth="2"/>
                    <rect x="14" y="8" width="4" height="8" rx="2" fill="#3b82f6"/>
                    <rect x="30" y="8" width="4" height="8" rx="2" fill="#3b82f6"/>
                    <rect x="14" y="26" width="6" height="6" rx="1.5" fill="#bfdbfe"/>
                    <rect x="22" y="26" width="6" height="6" rx="1.5" fill="#93c5fd"/>
                    <rect x="30" y="26" width="6" height="6" rx="1.5" fill="#3b82f6"/>
                    <rect x="14" y="34" width="6" height="4" rx="1.5" fill="#bfdbfe"/>
                    <rect x="22" y="34" width="6" height="4" rx="1.5" fill="#bfdbfe"/>
                  </svg>
                ),
                title: 'Book',
                desc: 'Pick your preferred time slot and confirm your appointment.',
                color: 'from-blue-500 to-indigo-500',
                bg: 'bg-blue-50',
                border: 'border-blue-100',
              },
              {
                step: '04',
                emoji: '📍',
                svg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
                    <circle cx="24" cy="20" r="12" fill="#f0fdf4" stroke="#10b981" strokeWidth="2.5"/>
                    <circle cx="24" cy="20" r="5" fill="#10b981"/>
                    <path d="M24 32 C24 32 10 44 10 44" stroke="#10b981" strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
                    <path d="M24 32 C24 32 38 44 38 44" stroke="#10b981" strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
                    {/* signal waves */}
                    <path d="M14 14 Q24 6 34 14" stroke="#34d399" strokeWidth="2" fill="none" strokeLinecap="round"/>
                    <path d="M10 10 Q24 0 38 10" stroke="#6ee7b7" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                  </svg>
                ),
                title: 'Track',
                desc: 'Monitor your live queue position with AI-estimated wait time.',
                color: 'from-emerald-500 to-teal-500',
                bg: 'bg-emerald-50',
                border: 'border-emerald-100',
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative"
              >
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(13,148,136,0.12)' }}
                  className={`bg-white rounded-2xl p-6 shadow-sm border ${item.border} h-full transition-all duration-300`}
                >
                  {/* step number */}
                  <div className="text-6xl font-black text-slate-100 leading-none mb-3 select-none">{item.step}</div>

                  {/* icon badge */}
                  <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-4 border ${item.border}`}>
                    {item.svg}
                  </div>

                  {/* gradient bar */}
                  <div className={`w-10 h-1 bg-gradient-to-r ${item.color} rounded-full mb-3`} />

                  <h3 className="text-base font-black text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </motion.div>

                {/* connector arrow */}
                {i < 3 && (
                  <div className="hidden md:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10
                                  w-8 h-8 bg-white border border-slate-200 rounded-full
                                  items-center justify-center shadow-sm">
                    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY RAPHA ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-2 mb-6">Healthcare, reimagined for the modern age</h2>
              <p className="text-slate-500 leading-relaxed mb-8">RAPHA combines intelligent technology with compassionate care to give you a seamless healthcare experience from search to consultation.</p>

              <div className="space-y-5">
                {[
                  { icon: Shield, title: 'Verified Doctors & Hospitals', desc: 'Every listing is vetted with valid medical credentials and licenses.', color: 'teal' },
                  { icon: Clock, title: 'Real-Time Queue Management', desc: 'AI predicts your wait time so you never waste hours sitting at a clinic.', color: 'blue' },
                  { icon: Zap, title: 'Instant Appointment Booking', desc: 'Book in under 60 seconds. Same-day slots available at top hospitals.', color: 'violet' },
                ].map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-${f.color}-50 flex items-center justify-center shrink-0`}>
                      <f.icon size={18} className={`text-${f.color}-500`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 mb-1">{f.title}</h4>
                      <p className="text-sm text-slate-500">{f.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-teal-100">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=85"
                  alt="Doctor consulting patient"
                  className="w-full h-80 md:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/20 to-transparent" />
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-slate-100"
              >
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <span className="text-lg">✅</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">Appointment Confirmed</div>
                  <div className="text-xs text-slate-400">Queue #3 · Est. 12 min</div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl p-4 border border-slate-100"
              >
                <div className="text-xs text-slate-400 mb-1">Patients helped today</div>
                <div className="text-2xl font-black text-teal-600">1,284</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Patient Stories</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-2">Trusted by thousands</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-bold text-slate-800">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APP DOWNLOAD ── */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-blue-700 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-teal-200 text-xs font-bold uppercase tracking-widest">Mobile App</span>
              <h2 className="text-3xl md:text-4xl font-black text-white mt-2 mb-4">
                RAPHA in your pocket
              </h2>
              <p className="text-teal-100 text-base leading-relaxed mb-8">
                Book appointments, track your queue position in real-time, access your health records, and get reminders — right from your phone.
              </p>

              <div className="flex flex-wrap gap-4">
                {/* Google Play */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-3 bg-black/30 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-3 cursor-pointer hover:bg-black/40 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white shrink-0">
                    <path d="M3.18 23.75c.33.18.7.25 1.07.21l11.5-11.5-2.63-2.63L3.18 23.75zM21.37 9.42l-2.95-1.65-3.11 3.12 3.11 3.11 2.96-1.66c.84-.48.84-1.44-.01-1.92zM2.01 1.08C1.68 1.37 1.5 1.84 1.5 2.46v19.08c0 .62.19 1.09.52 1.37l.07.06 10.69-10.7v-.25L2.01 1.08zM13.19 8.44l-1.4 1.4L3.07.84l.07-.06 10.05 7.66z"/>
                  </svg>
                  <div>
                    <div className="text-white/70 text-xs">Coming Soon on</div>
                    <div className="text-white text-sm font-bold">Google Play</div>
                  </div>
                </motion.div>

                {/* App Store */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-3 bg-black/30 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-3 cursor-pointer hover:bg-black/40 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white shrink-0">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.06.04c-.22.14-2.19 1.28-2.17 3.83.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.39 2.76M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <div>
                    <div className="text-white/70 text-xs">Coming Soon on</div>
                    <div className="text-white text-sm font-bold">App Store</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* ── PHONE MOCKUP ── */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                {/* Phone shell */}
                <div className="w-[260px] h-[540px] bg-slate-900 rounded-[3.5rem] shadow-2xl border-[6px] border-slate-800 overflow-hidden relative flex flex-col">

                  {/* Status bar */}
                  <div className="flex items-center justify-between px-5 pt-3 pb-1 bg-white shrink-0">
                    <span className="text-[9px] font-bold text-slate-700">9:41</span>
                    {/* Dynamic Island */}
                    <div className="w-16 h-4 bg-black rounded-full" />
                    <div className="flex items-center gap-1">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-slate-700"><path d="M1.5 8.5C5.08 4.92 9.79 3 12 3s6.92 1.92 10.5 5.5L21 11c-2.42-2.42-5.49-4-9-4s-6.58 1.58-9 4L1.5 8.5z"/><circle cx="12" cy="17" r="2" /></svg>
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-slate-700"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/></svg>
                    </div>
                  </div>

                  {/* App screen */}
                  <div className="flex-1 bg-white overflow-hidden flex flex-col">

                    {/* App header */}
                    <div className="bg-gradient-to-r from-teal-500 to-blue-600 px-4 pt-3 pb-4">
                      <div className="flex items-center justify-between mb-3">
                        {/* RAPHA logo in app */}
                        <div className="flex items-center gap-1.5">
                          <svg viewBox="0 0 44 44" fill="none" className="w-6 h-6">
                            <path d="M22 2L4 10V22C4 31.9 11.8 41.2 22 44C32.2 41.2 40 31.9 40 22V10L22 2Z" fill="white" fillOpacity="0.9"/>
                            <path d="M19 14H25V19H30V25H25V30H19V25H14V19H19V14Z" fill="url(#app-shield-g)"/>
                            <defs>
                              <linearGradient id="app-shield-g" x1="14" y1="14" x2="30" y2="30">
                                <stop stopColor="#0d9488"/><stop offset="1" stopColor="#1e40af"/>
                              </linearGradient>
                            </defs>
                          </svg>
                          <span className="text-white font-black text-sm tracking-tight">rapha</span>
                        </div>
                        {/* Avatar */}
                        <div className="w-7 h-7 rounded-full bg-white/30 border-2 border-white/60 flex items-center justify-center">
                          <span className="text-white text-[10px] font-bold">AK</span>
                        </div>
                      </div>
                      <p className="text-white/80 text-[10px] mb-0.5">Good morning,</p>
                      <p className="text-white font-black text-sm">Arjun Kumar 👋</p>
                    </div>

                    {/* Queue alert banner */}
                    <motion.div
                      animate={{ opacity: [0.85, 1, 0.85] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="mx-3 mt-3 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse shrink-0" />
                      <span className="text-[10px] font-bold text-amber-700">Queue update · 3 patients ahead</span>
                    </motion.div>

                    {/* Section label */}
                    <div className="px-3 mt-3 mb-2">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">My Appointments</span>
                    </div>

                    {/* Appointment card 1 — active */}
                    <div className="mx-3 bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-3 border border-teal-100 mb-2 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <img
                          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&q=80"
                          alt="Dr. Priya"
                          className="w-8 h-8 rounded-xl object-cover border-2 border-white shadow-sm shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] font-black text-slate-800 truncate">Dr. Priya Sharma</div>
                          <div className="text-[10px] text-teal-600 font-semibold">Cardiologist</div>
                        </div>
                        <span className="bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0">Today</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1.5">
                        <span>⏰ 3:00 PM · Apollo Hospital</span>
                      </div>
                      {/* Queue progress bar */}
                      <div className="flex items-center gap-1.5">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: '0%' }}
                            animate={{ width: '65%' }}
                            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"
                          />
                        </div>
                        <span className="text-[9px] font-bold text-teal-600 shrink-0">Queue #7 · ~18 min</span>
                      </div>
                    </div>

                    {/* Appointment card 2 — scheduled */}
                    <div className="mx-3 bg-white rounded-2xl p-3 border border-slate-100 mb-2 shadow-sm">
                      <div className="flex items-center gap-2">
                        <img
                          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80&q=80"
                          alt="Dr. Rajesh"
                          className="w-8 h-8 rounded-xl object-cover border-2 border-slate-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] font-black text-slate-800 truncate">Dr. Rajesh Kumar</div>
                          <div className="text-[10px] text-blue-500 font-semibold">Neurologist</div>
                        </div>
                        <span className="bg-blue-50 text-blue-600 text-[9px] font-bold px-2 py-0.5 rounded-full border border-blue-100 shrink-0">Nov 29</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1.5">⏰ 10:00 AM · KIMS Hospital</div>
                    </div>

                    {/* Bottom nav */}
                    <div className="mt-auto border-t border-slate-100 px-2 py-2 flex justify-around bg-white">
                      {[
                        { icon: '🏠', label: 'Home',   active: false },
                        { icon: '📅', label: 'Book',   active: true  },
                        { icon: '🔔', label: 'Queue',  active: false },
                        { icon: '👤', label: 'Profile',active: false },
                      ].map(item => (
                        <div key={item.label} className="flex flex-col items-center gap-0.5">
                          <span className="text-sm">{item.icon}</span>
                          <span className={`text-[8px] font-bold ${item.active ? 'text-teal-600' : 'text-slate-400'}`}>
                            {item.label}
                          </span>
                          {item.active && <div className="w-1 h-1 bg-teal-500 rounded-full" />}
                        </div>
                      ))}
                    </div>

                  </div>
                </div>

                {/* Glow behind phone */}
                <div className="absolute inset-0 rounded-[3.5rem] bg-teal-400/25 blur-2xl -z-10 scale-90" />

                {/* Floating notification badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, x: 20 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, type: 'spring', stiffness: 300 }}
                  animate={{ y: [0, -5, 0] }}
                  className="absolute -right-8 top-20 bg-white rounded-2xl shadow-xl border border-slate-100 px-3 py-2.5 flex items-center gap-2 min-w-[140px]"
                >
                  <div className="w-7 h-7 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm">✅</span>
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-800">Booking Confirmed</div>
                    <div className="text-[9px] text-slate-400">Dr. Priya · Today 3 PM</div>
                  </div>
                </motion.div>

                {/* Queue badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, x: -20 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.0, type: 'spring', stiffness: 300 }}
                  animate={{ y: [0, 5, 0] }}
                  className="absolute -left-10 bottom-28 bg-white rounded-2xl shadow-xl border border-slate-100 px-3 py-2.5"
                >
                  <div className="text-[9px] text-slate-400 mb-0.5">Your position</div>
                  <div className="text-lg font-black text-teal-600">#7</div>
                  <div className="text-[9px] text-slate-500">~18 min wait</div>
                </motion.div>

              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl p-10 md:p-14 border border-teal-100"
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">Ready to take charge of your health?</h2>
            <p className="text-slate-500 text-base mb-8">Join over 500,000 patients who trust RAPHA for a better healthcare experience.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-teal-200 text-sm"
                >
                  Book Your First Appointment
                </motion.button>
              </Link>
              <Link to="/hospitals">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 bg-white text-teal-600 font-bold rounded-2xl border-2 border-teal-200 text-sm hover:bg-teal-50 transition-colors"
                >
                  Explore Hospitals
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
