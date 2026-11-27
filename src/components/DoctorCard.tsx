import { motion } from 'framer-motion';
import { Star, Clock, Stethoscope, ArrowRight, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  hospital: string;
  experience: number;
  rating: number;
  reviews: number;
  image: string;
  fee: number;
  available: boolean;
  nextSlot: string;
  education: string;
}

export default function DoctorCard({ doctor, index = 0 }: { doctor: Doctor; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(30,64,175,0.1)' }}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex gap-4 mb-4">
        <div className="relative shrink-0">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-teal-100">
            <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>
          {doctor.available && (
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <h3 className="text-sm font-bold text-slate-800 truncate">{doctor.name}</h3>
            <BadgeCheck size={15} className="text-teal-500 shrink-0" />
          </div>
          <div className="flex items-center gap-1 text-xs text-teal-600 font-medium mb-1">
            <Stethoscope size={11} />
            <span>{doctor.specialty}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-amber-700">{doctor.rating}</span>
          </div>
          <span className="text-xs text-slate-400">{doctor.reviews} reviews</span>
        </div>
      </div>

      <div className="flex items-center gap-4 py-3 border-y border-slate-50 mb-3 text-xs text-slate-500">
        <span className="font-semibold text-slate-700">{doctor.experience}y exp</span>
        <span>•</span>
        <span className="flex items-center gap-1">
          <Clock size={11} className="text-teal-500" />
          {doctor.nextSlot}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Consultation fee</span>
          <div className="text-base font-bold text-slate-800">₹{doctor.fee}</div>
        </div>
        <Link to={`/doctors/${doctor.id}`}>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white text-xs font-bold rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-1.5"
          >
            Book Now <ArrowRight size={12} />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}
