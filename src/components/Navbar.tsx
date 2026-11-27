import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Menu } from 'lucide-react';

const navLinks = [
  { label: 'Home',      path: '/' },
  { label: 'Explore',   path: '/explore' },
  { label: 'Hospitals', path: '/hospitals' },
  { label: 'Doctors',   path: '/doctors' },
  { label: 'Services',  path: '/services' },
  { label: 'Queue',     path: '/queue' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  const navBg     = useTransform(scrollY, [0, 60], ['rgba(255,255,255,0.0)', 'rgba(255,255,255,0.97)']);
  const navShadow = useTransform(scrollY, [0, 60], ['0 0 0 rgba(0,0,0,0)', '0 2px 24px rgba(13,148,136,0.10)']);

  return (
    <>
      <motion.header
        style={{ backgroundColor: navBg, boxShadow: navShadow }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-transparent"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">

            {/* ── LOGO ── */}
            <Link to="/" className="flex items-center gap-2.5 group">
              {/* shield icon with animated glow */}
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 blur-md opacity-40"
                  animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -3 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="relative w-10 h-10 md:w-11 md:h-11"
                >
                  <svg viewBox="0 0 48 48" fill="none" className="w-full h-full drop-shadow-md">
                    <defs>
                      <linearGradient id="lg1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1d4ed8" />
                        <stop offset="0.5" stopColor="#0369a1" />
                        <stop offset="1" stopColor="#0d9488" />
                      </linearGradient>
                    </defs>
                    {/* shield */}
                    <path d="M24 2L4 11V23C4 33.5 12.9 43.3 24 46C35.1 43.3 44 33.5 44 23V11L24 2Z" fill="url(#lg1)" />
                    {/* cross */}
                    <rect x="20" y="15" width="8" height="18" rx="2" fill="white" />
                    <rect x="15" y="20" width="18" height="8" rx="2" fill="white" />
                  </svg>
                </motion.div>
              </div>

              {/* wordmark */}
              <div className="flex flex-col leading-none">
                <motion.span
                  whileHover={{ letterSpacing: '0.06em' }}
                  transition={{ duration: 0.2 }}
                  className="text-2xl md:text-3xl font-black tracking-tight"
                  style={{
                    background: 'linear-gradient(135deg, #1d4ed8 0%, #0d9488 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  RAPHA
                </motion.span>
                <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase -mt-0.5">
                  Healthcare
                </span>
              </div>
            </Link>

            {/* ── DESKTOP NAV ── */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link key={link.path} to={link.path}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer
                        ${isActive ? 'text-white' : 'text-slate-600 hover:text-teal-700'}`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600"
                          style={{ zIndex: -1 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                      {link.label}
                    </motion.div>
                  </Link>
                );
              })}
            </nav>

            {/* ── BOOK BUTTON ── */}
            <div className="hidden md:flex items-center gap-3">
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 8px 28px rgba(13,148,136,0.35)' }}
                  whileTap={{ scale: 0.96 }}
                  className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white
                             text-sm font-bold rounded-xl shadow-md shadow-teal-200 flex items-center gap-2"
                >
                  <span>Book Appointment</span>
                  <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>→</motion.span>
                </motion.button>
              </Link>
            </div>

            {/* ── MOBILE MENU BUTTON ── */}
            <motion.button
              onClick={() => setOpen(!open)}
              whileTap={{ scale: 0.9 }}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 text-slate-700"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* ── MOBILE DRAWER ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
            />
            {/* drawer */}
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 md:hidden shadow-2xl flex flex-col"
            >
              {/* drawer header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
                    <defs>
                      <linearGradient id="mlg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1d4ed8"/><stop offset="1" stopColor="#0d9488"/>
                      </linearGradient>
                    </defs>
                    <path d="M24 2L4 11V23C4 33.5 12.9 43.3 24 46C35.1 43.3 44 33.5 44 23V11L24 2Z" fill="url(#mlg)" />
                    <rect x="20" y="15" width="8" height="18" rx="2" fill="white" />
                    <rect x="15" y="20" width="18" height="8" rx="2" fill="white" />
                  </svg>
                  <span className="font-black text-lg"
                    style={{ background: 'linear-gradient(135deg,#1d4ed8,#0d9488)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    RAPHA
                  </span>
                </div>
                <button onClick={() => setOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100">
                  <X size={16} className="text-slate-600" />
                </button>
              </div>

              {/* links */}
              <div className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link key={link.path} to={link.path} onClick={() => setOpen(false)}>
                      <div className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors
                        ${isActive
                          ? 'bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-md'
                          : 'text-slate-700 hover:bg-teal-50 hover:text-teal-700'}`}>
                        {link.label}
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* book button */}
              <div className="px-4 pb-6">
                <Link to="/book" onClick={() => setOpen(false)}>
                  <div className="px-4 py-3.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white
                                  text-sm font-bold rounded-xl text-center shadow-lg shadow-teal-200">
                    Book Appointment →
                  </div>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
