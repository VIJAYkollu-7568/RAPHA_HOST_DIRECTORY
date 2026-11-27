import { motion } from 'framer-motion';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useState, useMemo } from 'react';
import DoctorCard from '../components/DoctorCard';
import { doctors } from '../data/mockData';

const specialties = ['All', 'Cardiologist', 'Neurologist', 'Pediatrician', 'Orthopedic Surgeon', 'Dermatologist', 'Gastroenterologist'];

export default function DoctorsPage() {
  const [query, setQuery] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'fee' | 'experience'>('rating');

  const filtered = useMemo(() => {
    let list = doctors.filter(d => {
      const matchQ = query === '' || d.name.toLowerCase().includes(query.toLowerCase()) || d.specialty.toLowerCase().includes(query.toLowerCase()) || d.hospital.toLowerCase().includes(query.toLowerCase());
      const matchSpec = selectedSpec === 'All' || d.specialty === selectedSpec;
      const matchAvail = !availableOnly || d.available;
      return matchQ && matchSpec && matchAvail;
    });
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'fee') list = [...list].sort((a, b) => a.fee - b.fee);
    if (sortBy === 'experience') list = [...list].sort((a, b) => b.experience - a.experience);
    return list;
  }, [query, selectedSpec, availableOnly, sortBy]);

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 to-teal-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Find</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mt-2 mb-3">Trusted Doctors</h1>
            <p className="text-slate-500 text-base max-w-xl">Consult verified specialists with years of experience. Book instantly with real-time slot availability.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8 max-w-2xl">
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 flex items-center gap-3 px-5 py-3.5">
              <Search size={18} className="text-blue-500 shrink-0" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search doctors, specialties, hospitals…"
                className="flex-1 text-sm text-slate-700 placeholder-slate-400 outline-none"
              />
              {query && <button onClick={() => setQuery('')}><X size={16} className="text-slate-400" /></button>}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Specialty filter chips — horizontal scroll */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-6 overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            {specialties.map(s => (
              <button
                key={s}
                onClick={() => setSelectedSpec(s)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border whitespace-nowrap transition-all ${
                  selectedSpec === s
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Secondary filters */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="flex flex-wrap items-center gap-3 mb-8">
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <SlidersHorizontal size={15} /> Sort by:
          </div>
          {(['rating', 'fee', 'experience'] as const).map(s => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                sortBy === s
                  ? 'bg-teal-500 text-white border-teal-500'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
          <button
            onClick={() => setAvailableOnly(!availableOnly)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
              availableOnly ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            Available Now
          </button>
          <span className="ml-auto text-sm text-slate-400 font-medium">{filtered.length} doctors</span>
        </motion.div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((d, i) => <DoctorCard key={d.id} doctor={d} index={i} />)}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="text-5xl mb-4">👨‍⚕️</div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">No doctors found</h3>
            <p className="text-slate-400 text-sm">Try adjusting your filters.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
