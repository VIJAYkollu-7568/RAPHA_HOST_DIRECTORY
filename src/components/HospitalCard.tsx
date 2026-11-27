import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Bed, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Hospital {
  id: number;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  specialties: string[];
  image: string;
  beds: number;
  type: string;
  waitTime: string;
  available: boolean;
}

export default function HospitalCard({ hospital, index = 0 }: { hospital: Hospital; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(13,148,136,0.14)' }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm transition-all duration-300 cursor-pointer group"
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={hospital.image}
          alt={hospital.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 right-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
            hospital.available
              ? 'bg-emerald-500 text-white'
              : 'bg-slate-500 text-white'
          }`}>
            {hospital.available ? 'Open Now' : 'Closed'}
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold border border-white/30">
            {hospital.type}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-base font-bold text-slate-800 leading-tight">{hospital.name}</h3>
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg shrink-0 ml-2">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-amber-700">{hospital.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-3">
          <MapPin size={13} className="text-teal-500 shrink-0" />
          <span className="truncate">{hospital.location}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {hospital.specialties.slice(0, 2).map((s) => (
            <span key={s} className="px-2.5 py-0.5 bg-teal-50 text-teal-700 text-xs font-medium rounded-lg border border-teal-100">
              {s}
            </span>
          ))}
          {hospital.specialties.length > 2 && (
            <span className="px-2.5 py-0.5 bg-slate-50 text-slate-500 text-xs rounded-lg">
              +{hospital.specialties.length - 2}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Clock size={11} className="text-teal-500" /> {hospital.waitTime}</span>
            <span className="flex items-center gap-1"><Bed size={11} className="text-blue-500" /> {hospital.beds} beds</span>
          </div>
          <Link to={`/hospitals/${hospital.id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 text-teal-600 text-xs font-bold hover:text-teal-700"
            >
              View Details <ArrowRight size={13} />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
