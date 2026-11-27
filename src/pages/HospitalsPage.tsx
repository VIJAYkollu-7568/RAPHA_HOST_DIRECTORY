import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState, useMemo } from 'react';
import HospitalCard from '../components/HospitalCard';
import { hospitals } from '../data/mockData';

const types = ['All', 'Multi-Specialty', 'Super Specialty'];

export default function HospitalsPage() {
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(false);

  const filtered = useMemo(() => {
    return hospitals.filter(h => {
      const matchQ = query === '' || h.name.toLowerCase().includes(query.toLowerCase()) || h.location.toLowerCase().includes(query.toLowerCase()) || h.specialties.some(s => s.toLowerCase().includes(query.toLowerCase()));
      const matchType = selectedType === 'All' || h.type === selectedType;
      const matchAvail = !availableOnly || h.available;
      return matchQ && matchType && matchAvail;
    });
  }, [query, selectedType, availableOnly]);

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-teal-50 to-blue-50 border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Discover</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mt-2 mb-3">Top Hospitals</h1>
            <p className="text-slate-500 text-base max-w-xl">Find and compare the best hospitals near you, with verified ratings and real-time availability.</p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 max-w-2xl"
          >
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 flex items-center gap-3 px-5 py-3.5">
              <Search size={18} className="text-teal-500 shrink-0" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search hospitals, locations, specialties…"
                className="flex-1 text-sm text-slate-700 placeholder-slate-400 outline-none"
              />
              {query && (
                <button onClick={() => setQuery('')}>
                  <X size={16} className="text-slate-400 hover:text-slate-600" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <SlidersHorizontal size={15} /> Filters:
          </div>
          {types.map(t => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                selectedType === t
                  ? 'bg-teal-500 text-white border-teal-500 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
              }`}
            >
              {t}
            </button>
          ))}
          <button
            onClick={() => setAvailableOnly(!availableOnly)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
              availableOnly
                ? 'bg-emerald-500 text-white border-emerald-500'
                : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300'
            }`}
          >
            Open Now
          </button>

          <span className="ml-auto text-sm text-slate-400 font-medium">{filtered.length} results</span>
        </motion.div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((h, i) => <HospitalCard key={h.id} hospital={h} index={i} />)}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="text-5xl mb-4">🏥</div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">No hospitals found</h3>
            <p className="text-slate-400 text-sm">Try adjusting your search or filters.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
