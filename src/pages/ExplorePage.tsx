import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, Brain, Bone, Baby, Eye, Activity, Stethoscope,
  ArrowRight, ChevronRight, Sparkles, Zap, Shield, Clock,
  TrendingUp, Star, Users, Award, Calendar
} from 'lucide-react';
import { hospitals, doctors, specialties } from '../data/mockData';

/* ─── Tilt Card ─────────────────────────────────────────────── */
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d', perspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Floating Orb ──────────────────────────────────────────── */
function FloatingOrb({ size, color, x, y, delay = 0 }: { size: number; color: string; x: string; y: string; delay?: number }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${color}`}
      style={{ width: size, height: size, left: x, top: y }}
      animate={{ scale: [1, 1.12, 1], opacity: [0.15, 0.28, 0.15] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

/* ─── Stat Counter ──────────────────────────────────────────── */
function StatCounter({ value, label, icon: Icon, color }: { value: string; label: string; icon: React.ElementType; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.06, y: -4 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 text-center group cursor-default"
    >
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
        <Icon size={22} className="text-white" />
      </div>
      <div className="text-3xl font-black text-slate-800 mb-1">{value}</div>
      <div className="text-sm text-slate-500 font-medium">{label}</div>
    </motion.div>
  );
}

/* ─── 3D Feature Card ───────────────────────────────────────── */
const featureCards = [
  {
    icon: Activity,
    title: 'Real-Time Queue',
    desc: 'AI tracks every patient ahead of you and predicts your exact wait time — accurate to within 2 minutes.',
    gradient: 'from-teal-400 to-cyan-500',
    bg: 'from-teal-50 to-cyan-50',
    delay: 0,
  },
  {
    icon: Calendar,
    title: 'Instant Booking',
    desc: 'Book same-day appointments with top doctors in under 60 seconds. No phone calls, no waiting on hold.',
    gradient: 'from-blue-500 to-indigo-600',
    bg: 'from-blue-50 to-indigo-50',
    delay: 0.08,
  },
  {
    icon: Shield,
    title: 'Verified Listings',
    desc: 'Every doctor and hospital is manually vetted with valid licenses, credentials, and authenticated patient reviews.',
    gradient: 'from-emerald-500 to-teal-600',
    bg: 'from-emerald-50 to-teal-50',
    delay: 0.16,
  },
  {
    icon: Zap,
    title: 'AI Diagnosis',
    desc: 'Describe your symptoms and our AI guides you to the right specialist, so you never see the wrong doctor.',
    gradient: 'from-violet-500 to-purple-600',
    bg: 'from-violet-50 to-purple-50',
    delay: 0.24,
  },
  {
    icon: TrendingUp,
    title: 'Health Analytics',
    desc: 'Track your health journey over time with smart dashboards, appointment history, and wellness insights.',
    gradient: 'from-amber-500 to-orange-500',
    bg: 'from-amber-50 to-orange-50',
    delay: 0.32,
  },
  {
    icon: Users,
    title: 'Family Profiles',
    desc: 'Manage appointments for your entire family from one account. Book, track, and receive care for everyone.',
    gradient: 'from-pink-500 to-rose-500',
    bg: 'from-pink-50 to-rose-50',
    delay: 0.40,
  },
];

/* ─── Specialty 3D Pill ─────────────────────────────────────── */
const specialtyIcons = [Heart, Brain, Bone, Baby, Eye, Activity, Stethoscope, Zap];

export default function ExplorePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveIdx(i => (i + 1) % doctors.length), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ══════════════════════════════════════════════
          HERO — Cinematic 3D Parallax
      ══════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-teal-50/40 to-blue-50/60">
        {/* Animated background orbs */}
        <FloatingOrb size={600} color="bg-teal-200" x="60%" y="-10%" delay={0} />
        <FloatingOrb size={400} color="bg-blue-200" x="-5%" y="40%" delay={2} />
        <FloatingOrb size={300} color="bg-violet-100" x="80%" y="60%" delay={1} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(#0d9488 1px, transparent 1px), linear-gradient(90deg, #0d9488 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-teal-200 text-teal-700 text-xs font-bold px-4 py-2 rounded-full mb-6 shadow-sm"
              >
                <Sparkles size={13} className="text-teal-500" />
                Explore RAPHA — The Future of Healthcare
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-800 leading-[1.06] tracking-tight mb-6"
              >
                Healthcare,
                <br />
                <span className="gradient-text">reimagined.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="text-lg text-slate-600 leading-relaxed mb-8 max-w-lg"
              >
                Discover hospitals, find doctors, book appointments and track your queue — all in one beautifully designed platform built for modern India.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="flex flex-wrap gap-3"
              >
                <Link to="/hospitals">
                  <motion.button
                    whileHover={{ scale: 1.04, boxShadow: '0 20px 40px rgba(13,148,136,0.3)' }}
                    whileTap={{ scale: 0.96 }}
                    className="px-7 py-3.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-teal-200 text-sm flex items-center gap-2"
                  >
                    Explore Hospitals <ChevronRight size={16} />
                  </motion.button>
                </Link>
                <Link to="/doctors">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="px-7 py-3.5 bg-white text-slate-700 font-bold rounded-2xl border-2 border-slate-200 text-sm flex items-center gap-2 hover:border-teal-400 hover:text-teal-600 transition-colors shadow-sm"
                  >
                    Find Doctors <ArrowRight size={16} />
                  </motion.button>
                </Link>
              </motion.div>
            </div>

            {/* Right — 3D rotating doctor showcase */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative flex justify-center"
            >
              <TiltCard className="w-full max-w-sm">
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/60 p-6 relative overflow-hidden">
                  {/* Accent stripe */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-blue-600 rounded-t-3xl" />

                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-xs font-bold text-emerald-600">Live Doctor Availability</span>
                  </div>

                  {/* Animated doctor card */}
                  <div className="relative h-72 overflow-hidden rounded-2xl">
                    {doctors.map((doc, i) => (
                      <motion.div
                        key={doc.id}
                        initial={false}
                        animate={{ opacity: activeIdx === i ? 1 : 0, y: activeIdx === i ? 0 : 20 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0"
                      >
                        <img src={doc.image} alt={doc.name} className="w-full h-40 object-cover rounded-2xl mb-3" />
                        <div className="px-1">
                          <div className="font-black text-slate-800 text-base">{doc.name}</div>
                          <div className="text-teal-600 text-sm font-semibold">{doc.specialty}</div>
                          <div className="text-slate-400 text-xs mb-3">{doc.hospital}</div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Star size={12} className="fill-amber-400 text-amber-400" />
                              <span className="text-xs font-bold text-slate-700">{doc.rating}</span>
                              <span className="text-xs text-slate-400">({doc.reviews})</span>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${doc.available ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                              {doc.available ? '● Available' : '● Booked'}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Dot indicators */}
                  <div className="flex justify-center gap-1.5 mt-4">
                    {doctors.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIdx(i)}
                        className={`rounded-full transition-all ${activeIdx === i ? 'w-5 h-2 bg-teal-500' : 'w-2 h-2 bg-slate-200'}`}
                      />
                    ))}
                  </div>
                </div>
              </TiltCard>

              {/* Floating badge — top right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-5 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-slate-100 text-xs font-bold text-slate-800 flex items-center gap-2"
              >
                <Award size={14} className="text-amber-500" /> #1 Healthcare App
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-slate-100 flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Clock size={15} className="text-teal-600" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-800">~12 min wait</div>
                  <div className="text-xs text-slate-400">Queue #3</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <StatCounter value="250+" label="Hospitals" icon={Shield} color="bg-teal-500" />
            <StatCounter value="1,800+" label="Verified Doctors" icon={Stethoscope} color="bg-blue-500" />
            <StatCounter value="500K+" label="Patients Served" icon={Users} color="bg-violet-500" />
            <StatCounter value="94%" label="AI Accuracy" icon={Zap} color="bg-amber-500" />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          3D SPECIALTY ORBIT
      ══════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-950 relative overflow-hidden">
        {/* Particle field */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              left: `${5 + (i * 3.1) % 90}%`,
              top: `${10 + (i * 2.7) % 80}%`,
              background: i % 3 === 0 ? '#0d9488' : i % 3 === 1 ? '#3b82f6' : '#a78bfa',
            }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.6, 1], y: [0, -20, 0] }}
            transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: (i * 0.2) % 3 }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">All Specialties</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
              Find care for every{' '}
              <span style={{ background: 'linear-gradient(90deg,#0d9488,#3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                condition
              </span>
            </h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto text-sm">48 specialties, 1,800+ verified doctors. Whatever you need, RAPHA has you covered.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {specialties.map((sp, i) => {
              const Icon = specialtyIcons[i % specialtyIcons.length];
              return (
                <motion.div
                  key={sp.name}
                  initial={{ opacity: 0, scale: 0.7, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  whileHover={{ scale: 1.1, y: -6 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2.5 cursor-pointer hover:bg-white/10 hover:border-teal-500/40 transition-all duration-300 group"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -15, 15, 0] }}
                    transition={{ duration: 0.5 }}
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-blue-500/20 flex items-center justify-center group-hover:from-teal-500/40 group-hover:to-blue-500/40 transition-all"
                  >
                    <Icon size={18} className="text-teal-300" />
                  </motion.div>
                  <span className="text-xs font-bold text-white/80 text-center leading-tight">{sp.name}</span>
                  <span className="text-xs text-teal-400 font-semibold">{sp.count} docs</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          3D FEATURE CARDS (Tilt on hover)
      ══════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Platform Features</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-2">Everything you need, nothing you don't</h2>
            <p className="text-slate-500 mt-3 max-w-2xl mx-auto">Built from the ground up for patients, not paperwork.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureCards.map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: card.delay }}
              >
                <TiltCard className="h-full">
                  <div className={`h-full bg-gradient-to-br ${card.bg} rounded-3xl border border-slate-100 p-7 group cursor-default`}
                    style={{ transform: 'translateZ(0)' }}>
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      style={{ transform: 'translateZ(30px)' }}>
                      <card.icon size={22} className="text-white" />
                    </div>

                    <h3 className="text-lg font-black text-slate-800 mb-3" style={{ transform: 'translateZ(20px)' }}>
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed" style={{ transform: 'translateZ(10px)' }}>
                      {card.desc}
                    </p>

                    <div className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold bg-gradient-to-r ${card.gradient} bg-clip-text text-transparent`}
                      style={{ transform: 'translateZ(15px)' }}>
                      Learn more <ArrowRight size={12} />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          HORIZONTAL HOSPITAL SCROLL
      ══════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Top Rated</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-1">Featured Hospitals</h2>
            </div>
            <Link to="/hospitals">
              <motion.button
                whileHover={{ scale: 1.04 }}
                className="hidden sm:flex items-center gap-2 text-teal-600 font-bold text-sm hover:text-teal-700"
              >
                View all <ArrowRight size={15} />
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Infinite horizontal scroll */}
        <div className="relative">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex gap-5 pl-6"
            style={{ width: 'max-content' }}
          >
            {[...hospitals, ...hospitals].map((h, i) => (
              <motion.div
                key={`${h.id}-${i}`}
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="shrink-0 w-72 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm cursor-pointer"
              >
                <div className="h-40 relative overflow-hidden">
                  <img src={h.image} alt={h.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${h.available ? 'bg-emerald-500 text-white' : 'bg-slate-500 text-white'}`}>
                      {h.available ? 'Open' : 'Closed'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-slate-800 text-sm">{h.name}</h4>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg">
                      <Star size={10} className="fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-amber-700">{h.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{h.location}</p>
                  <div className="flex flex-wrap gap-1">
                    {h.specialties.slice(0, 2).map(s => (
                      <span key={s} className="px-2 py-0.5 bg-teal-50 text-teal-700 text-xs rounded-lg">{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          3D PHONE MOCKUP — App Section
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-br from-teal-600 via-teal-700 to-blue-800 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-white/10"
              style={{ width: 150 + i * 100, height: 150 + i * 100, left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-teal-200 text-xs font-bold uppercase tracking-widest">Mobile App</span>
              <h2 className="text-3xl md:text-4xl font-black text-white mt-2 mb-4">
                RAPHA, always in your pocket
              </h2>
              <p className="text-teal-100 text-base leading-relaxed mb-8">
                Book, track, and manage your healthcare on the go. Queue updates, appointment reminders, and health records — all from your phone.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { store: 'Google Play', sub: 'Coming Soon', icon: 'M3.18 23.75c.33.18.7.25 1.07.21l11.5-11.5-2.63-2.63L3.18 23.75zM21.37 9.42l-2.95-1.65-3.11 3.12 3.11 3.11 2.96-1.66c.84-.48.84-1.44-.01-1.92zM2.01 1.08C1.68 1.37 1.5 1.84 1.5 2.46v19.08c0 .62.19 1.09.52 1.37l.07.06 10.69-10.7v-.25L2.01 1.08zM13.19 8.44l-1.4 1.4L3.07.84l.07-.06 10.05 7.66z' },
                  { store: 'App Store', sub: 'Coming Soon', icon: 'M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.06.04c-.22.14-2.19 1.28-2.17 3.83.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.39 2.76M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z' },
                ].map(btn => (
                  <motion.div
                    key={btn.store}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-3 cursor-pointer hover:bg-white/20 transition-all"
                  >
                    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white shrink-0">
                      <path d={btn.icon} />
                    </svg>
                    <div>
                      <div className="text-white/60 text-xs">{btn.sub}</div>
                      <div className="text-white text-sm font-bold">{btn.store}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-5">
                {[{ label: 'AI Queue', icon: Activity }, { label: 'Instant Booking', icon: Calendar }, { label: 'Health Records', icon: Shield }].map(f => (
                  <div key={f.label} className="flex items-center gap-2 text-teal-100 text-sm font-semibold">
                    <div className="w-7 h-7 bg-white/15 rounded-lg flex items-center justify-center">
                      <f.icon size={14} className="text-white" />
                    </div>
                    {f.label}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 3D Phone stack */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex justify-center items-end gap-4"
            >
              {/* Back phone (tilted) */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="relative"
                style={{ transform: 'rotate(-8deg) translateY(20px)' }}
              >
                <div className="w-44 h-80 bg-gradient-to-br from-teal-800 to-blue-900 rounded-[2.5rem] border-4 border-white/20 overflow-hidden shadow-2xl opacity-60">
                  <div className="p-4 h-full">
                    <div className="w-16 h-4 bg-black rounded-full mx-auto mt-2 mb-4" />
                    <div className="space-y-3">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="bg-white/10 rounded-xl h-10" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Front phone (main) */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10"
              >
                <div className="w-52 h-96 bg-white rounded-[3rem] border-4 border-white shadow-2xl overflow-hidden">
                  {/* Screen */}
                  <div className="h-full bg-gradient-to-b from-teal-50 to-white p-4 flex flex-col">
                    <div className="w-20 h-5 bg-black rounded-full mx-auto mb-4" />
                    {/* App header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-xs font-black text-teal-700">My Queue</div>
                        <div className="text-xs text-slate-400">3 patients ahead</div>
                      </div>
                      <div className="w-8 h-8 bg-teal-500 rounded-xl flex items-center justify-center">
                        <Activity size={14} className="text-white" />
                      </div>
                    </div>

                    {/* Queue ring */}
                    <div className="flex flex-col items-center py-4 mb-4">
                      <div className="relative w-20 h-20">
                        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                          <circle cx="40" cy="40" r="30" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                          <motion.circle
                            cx="40" cy="40" r="30" fill="none"
                            stroke="url(#qg)" strokeWidth="6" strokeLinecap="round"
                            strokeDasharray={188}
                            initial={{ strokeDashoffset: 188 }}
                            animate={{ strokeDashoffset: 70 }}
                            transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
                          />
                          <defs>
                            <linearGradient id="qg" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#0d9488" />
                              <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-lg font-black text-slate-800">#7</div>
                            <div className="text-xs text-slate-400">token</div>
                          </div>
                        </div>
                      </div>
                      <div className="text-xs font-bold text-teal-600 mt-2">~28 min wait</div>
                    </div>

                    {/* Doctor info */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-3 mb-3">
                      <div className="text-xs font-bold text-slate-800">Dr. Priya Sharma</div>
                      <div className="text-xs text-teal-600">Cardiologist · Apollo</div>
                    </div>

                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="flex items-center gap-2 bg-teal-500 rounded-xl px-3 py-2 justify-center"
                    >
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span className="text-white text-xs font-bold">Live Tracking Active</span>
                    </motion.div>
                  </div>
                </div>
                {/* Glow */}
                <div className="absolute inset-0 rounded-[3rem] bg-teal-400/20 blur-2xl -z-10 scale-90" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-teal-50 via-blue-50 to-violet-50 rounded-3xl p-10 md:p-16 border border-teal-100 overflow-hidden"
          >
            {/* Corner decorations */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-200/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-200/30 rounded-full blur-2xl" />

            <span className="relative text-xs font-bold text-teal-600 uppercase tracking-widest">Get Started</span>
            <h2 className="relative text-3xl md:text-4xl font-black text-slate-800 mt-2 mb-4">
              Your health journey starts here
            </h2>
            <p className="relative text-slate-500 text-base mb-10 max-w-xl mx-auto">
              Join 500,000+ patients who trust RAPHA. Book your first appointment today — it takes less than 60 seconds.
            </p>

            <div className="relative flex flex-wrap justify-center gap-4">
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(13,148,136,0.3)' }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-teal-200 text-sm flex items-center gap-2"
                >
                  Book Appointment <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link to="/hospitals">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 bg-white text-slate-700 font-bold rounded-2xl border-2 border-slate-200 text-sm hover:border-teal-400 hover:text-teal-600 transition-colors shadow-sm"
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
