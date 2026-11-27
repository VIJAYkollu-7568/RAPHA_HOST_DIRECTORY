import { motion } from 'framer-motion';
import {
  Calendar, Activity, Brain, Heart, Shield, Zap,
  Clock, Users, Award, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Calendar,
    title: 'Appointment Booking',
    desc: 'Book same-day or advance appointments with any verified doctor in under 60 seconds. Instant confirmation via SMS and email.',
    color: 'teal',
    features: ['Real-time slot availability', 'Instant confirmation', 'Easy rescheduling', 'Reminder notifications'],
  },
  {
    icon: Activity,
    title: 'Queue Tracking',
    desc: 'Know exactly where you stand in the consultation queue. AI predicts your wait time so you can plan your arrival perfectly.',
    color: 'blue',
    features: ['Live queue position', 'AI wait estimation', 'Walk-in & online unified', 'SMS alerts'],
  },
  {
    icon: Heart,
    title: 'Health Records',
    desc: 'Store and access all your medical records, prescriptions, lab results, and consultation notes securely in one place.',
    color: 'red',
    features: ['Secure cloud storage', 'Share with doctors', 'Prescription history', 'Lab report upload'],
  },
  {
    icon: Brain,
    title: 'AI Diagnosis Support',
    desc: 'Get preliminary health insights powered by our AI model. Understand your symptoms before your consultation.',
    color: 'violet',
    features: ['Symptom checker', 'Specialty recommendation', 'Drug interaction alerts', 'Health score tracking'],
  },
  {
    icon: Shield,
    title: 'Verified Listings',
    desc: 'Every doctor and hospital on RAPHA is manually verified with valid medical credentials, licenses, and patient-verified reviews.',
    color: 'emerald',
    features: ['License verification', 'Background check', 'Real patient reviews', 'Regular audits'],
  },
  {
    icon: Zap,
    title: 'Emergency Services',
    desc: 'Find the nearest available emergency care instantly. Connect with ambulance services and emergency departments in seconds.',
    color: 'amber',
    features: ['Nearest ER locator', 'Ambulance booking', '24/7 helpline', 'Trauma centre network'],
  },
];

const stats = [
  { label: 'Appointments Booked', value: '1.2M+', icon: Calendar },
  { label: 'Hours Saved', value: '800K+', icon: Clock },
  { label: 'Satisfied Patients', value: '98%', icon: Users },
  { label: 'Award-Winning App', value: '#1', icon: Award },
];

const colorMap: Record<string, string> = {
  teal: 'bg-teal-50 text-teal-600 border-teal-100',
  blue: 'bg-blue-50 text-blue-600 border-blue-100',
  red: 'bg-red-50 text-red-600 border-red-100',
  violet: 'bg-violet-50 text-violet-600 border-violet-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-teal-50 via-blue-50 to-violet-50 border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">What We Offer</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mt-2 mb-4">
              Everything you need for{' '}
              <span className="gradient-text">better health</span>
            </h1>
            <p className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
              From discovery to consultation, RAPHA provides a complete healthcare ecosystem built on intelligence, trust, and compassion.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-gradient-to-r from-teal-600 to-blue-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-black text-white mb-1">{s.value}</div>
                <div className="text-teal-200 text-sm font-medium">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Services grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(13,148,136,0.1)' }}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm p-7 group transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 border ${colorMap[s.color]}`}>
                <s.icon size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-5">{s.desc}</p>
              <ul className="space-y-2">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How AI helps */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-950 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-teal-400 rounded-full"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
              transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">AI-Powered</span>
              <h2 className="text-3xl md:text-4xl font-black mt-2 mb-6">Intelligent queue management</h2>
              <p className="text-slate-300 text-base leading-relaxed mb-8">
                Our AI model analyzes consultation patterns, appointment types, and doctor efficiency to give you a precise estimated wait time — not a rough guess.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'Prediction Accuracy', value: 94 },
                  { label: 'Time Saved per Patient', value: 78 },
                  { label: 'Patient Satisfaction', value: 97 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-300">{item.label}</span>
                      <span className="text-teal-400 font-bold">{item.value}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="h-2 rounded-full bg-gradient-to-r from-teal-400 to-blue-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
            >
              <div className="text-sm text-teal-400 font-bold mb-4 flex items-center gap-2">
                <Activity size={15} /> Live Queue Dashboard
              </div>
              {[
                { name: 'Dr. Priya Sharma', queue: 3, wait: '12 min', status: 'active' },
                { name: 'Dr. Rajesh Kumar', queue: 7, wait: '28 min', status: 'busy' },
                { name: 'Dr. Ananya Reddy', queue: 1, wait: '5 min', status: 'active' },
              ].map((q, i) => (
                <motion.div
                  key={q.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-center justify-between py-4 border-b border-white/10 last:border-0"
                >
                  <div>
                    <div className="text-white font-semibold text-sm">{q.name}</div>
                    <div className="text-slate-400 text-xs mt-0.5">Queue: {q.queue} patients ahead</div>
                  </div>
                  <div className="text-right">
                    <div className="text-teal-400 font-bold text-sm">{q.wait}</div>
                    <div className={`text-xs mt-0.5 ${q.status === 'active' ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {q.status === 'active' ? '● Active' : '● Busy'}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl p-10 border border-teal-100">
            <h2 className="text-3xl font-black text-slate-800 mb-4">Start your healthcare journey today</h2>
            <p className="text-slate-500 mb-8">Book your first appointment in under 60 seconds. No sign-up required to browse.</p>
            <Link to="/book">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-teal-200 text-sm flex items-center gap-2 mx-auto">
                Book Appointment <ChevronRight size={16} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
