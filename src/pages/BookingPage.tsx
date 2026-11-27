import { motion, AnimatePresence } from 'framer-motion';
import { Check, Calendar, Clock, ChevronRight, Star, MapPin } from 'lucide-react';
import { useState } from 'react';
import { doctors } from '../data/mockData';

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
];

const unavailableSlots = ['10:00 AM', '11:30 AM', '2:30 PM', '4:00 PM'];

const steps = ['Choose Doctor', 'Select Time', 'Patient Info', 'Confirm'];

type StepKey = 0 | 1 | 2 | 3;

export default function BookingPage() {
  const [step, setStep] = useState<StepKey>(0);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', age: '', reason: '' });
  const [confirmed, setConfirmed] = useState(false);

  const doctor = doctors.find(d => d.id === selectedDoctor);

  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return { label: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }), value: d.toISOString().split('T')[0] };
  });

  const handleConfirm = () => {
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-white pt-20 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-center max-w-md px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
            className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check size={40} className="text-emerald-600" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-3xl font-black text-slate-800 mb-3">
            Appointment Confirmed!
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-slate-500 mb-6">
            Your appointment with <strong>{doctor?.name}</strong> is confirmed for <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong>.
          </motion.p>
          <div className="bg-teal-50 rounded-2xl p-6 border border-teal-100 mb-8">
            <div className="text-sm font-bold text-teal-700 mb-3">Booking Details</div>
            <div className="space-y-2 text-sm text-slate-600 text-left">
              <div className="flex justify-between"><span>Patient</span><span className="font-semibold">{form.name}</span></div>
              <div className="flex justify-between"><span>Doctor</span><span className="font-semibold">{doctor?.name}</span></div>
              <div className="flex justify-between"><span>Date & Time</span><span className="font-semibold">{selectedDate}, {selectedSlot}</span></div>
              <div className="flex justify-between"><span>Queue Token</span><span className="font-semibold text-teal-600">#14</span></div>
            </div>
          </div>
          <button onClick={() => { setConfirmed(false); setStep(0); setSelectedDoctor(null); }}
            className="px-8 py-3.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl text-sm">
            Book Another
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-teal-50 to-blue-50 border-b border-teal-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Quick & Easy</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mt-2 mb-3">Book Appointment</h1>
            <p className="text-slate-500">Complete your booking in a few simple steps.</p>
          </motion.div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mt-8">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                    i < step ? 'bg-teal-500 border-teal-500 text-white'
                    : i === step ? 'border-teal-500 text-teal-600 bg-white'
                    : 'border-slate-200 text-slate-400 bg-white'
                  }`}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </motion.div>
                <span className={`text-xs font-semibold hidden sm:block ${i === step ? 'text-teal-600' : 'text-slate-400'}`}>{s}</span>
                {i < steps.length - 1 && <div className={`w-6 md:w-10 h-0.5 ${i < step ? 'bg-teal-400' : 'bg-slate-200'}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          {/* Step 0 — Choose Doctor */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h2 className="text-xl font-black text-slate-800 mb-6">Select a Doctor</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctors.map(d => (
                  <motion.div
                    key={d.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedDoctor(d.id)}
                    className={`rounded-2xl border-2 p-5 cursor-pointer transition-all ${
                      selectedDoctor === d.id
                        ? 'border-teal-400 bg-teal-50/50 shadow-md'
                        : 'border-slate-100 bg-white hover:border-teal-200'
                    }`}
                  >
                    <div className="flex gap-3 items-start">
                      <img src={d.image} alt={d.name} className="w-14 h-14 rounded-2xl object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-800">{d.name}</div>
                        <div className="text-xs text-teal-600 font-medium">{d.specialty}</div>
                        <div className="flex items-center gap-1 mt-1">
                          <Star size={11} className="fill-amber-400 text-amber-400" />
                          <span className="text-xs text-slate-500">{d.rating} · {d.experience}y exp</span>
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                          <MapPin size={10} /> {d.hospital}
                        </div>
                      </div>
                      {selectedDoctor === d.id && (
                        <div className="ml-auto w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center shrink-0">
                          <Check size={12} className="text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
                      <span className="text-teal-600 font-bold">{d.nextSlot}</span>
                      <span className="font-semibold text-slate-700">₹{d.fee}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  disabled={!selectedDoctor}
                  onClick={() => setStep(1)}
                  className="px-8 py-3.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl text-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-teal-200"
                >
                  Continue <ChevronRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 1 — Time */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h2 className="text-xl font-black text-slate-800 mb-6">Choose Date & Time</h2>

              {/* Doctor summary */}
              {doctor && (
                <div className="flex items-center gap-3 p-4 bg-teal-50 rounded-2xl mb-6 border border-teal-100">
                  <img src={doctor.image} alt={doctor.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-bold text-slate-800">{doctor.name}</div>
                    <div className="text-xs text-teal-600">{doctor.specialty}</div>
                  </div>
                </div>
              )}

              {/* Dates */}
              <div className="mb-6">
                <div className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2"><Calendar size={15} className="text-teal-500" /> Select Date</div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {dates.map(d => (
                    <button
                      key={d.value}
                      onClick={() => setSelectedDate(d.label)}
                      className={`flex-shrink-0 px-4 py-3 rounded-2xl text-xs font-bold border-2 transition-all ${
                        selectedDate === d.label
                          ? 'border-teal-500 bg-teal-500 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time slots */}
              <div className="mb-8">
                <div className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2"><Clock size={15} className="text-teal-500" /> Available Slots</div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {timeSlots.map(slot => {
                    const isUnavail = unavailableSlots.includes(slot);
                    return (
                      <button
                        key={slot}
                        disabled={isUnavail}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-all ${
                          isUnavail
                            ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed line-through'
                            : selectedSlot === slot
                            ? 'border-teal-500 bg-teal-500 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between">
                <button onClick={() => setStep(0)} className="px-6 py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-2xl text-sm hover:bg-slate-50">Back</button>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  disabled={!selectedDate || !selectedSlot}
                  onClick={() => setStep(2)}
                  className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl text-sm disabled:opacity-40 flex items-center gap-2 shadow-lg shadow-teal-200"
                >
                  Continue <ChevronRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 2 — Patient Info */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h2 className="text-xl font-black text-slate-800 mb-6">Patient Information</h2>
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 sm:p-8 space-y-5 mb-8">
                {[
                  { key: 'name', label: 'Full Name', placeholder: 'John Doe', type: 'text' },
                  { key: 'phone', label: 'Phone Number', placeholder: '+91 98765 43210', type: 'tel' },
                  { key: 'age', label: 'Age', placeholder: '32', type: 'number' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-sm font-bold text-slate-700 mb-2 block">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 text-sm text-slate-700 outline-none focus:border-teal-400 transition-colors placeholder-slate-300"
                    />
                  </div>
                ))}
                <div>
                  <label className="text-sm font-bold text-slate-700 mb-2 block">Reason for Visit</label>
                  <textarea
                    rows={3}
                    placeholder="Describe your symptoms or reason for visit…"
                    value={form.reason}
                    onChange={e => setForm(prev => ({ ...prev, reason: e.target.value }))}
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 text-sm text-slate-700 outline-none focus:border-teal-400 transition-colors placeholder-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(1)} className="px-6 py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-2xl text-sm hover:bg-slate-50">Back</button>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  disabled={!form.name || !form.phone}
                  onClick={() => setStep(3)}
                  className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl text-sm disabled:opacity-40 flex items-center gap-2 shadow-lg shadow-teal-200"
                >
                  Review Booking <ChevronRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 3 — Confirm */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h2 className="text-xl font-black text-slate-800 mb-6">Review & Confirm</h2>
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl border border-teal-100 p-5 sm:p-8 mb-6">
                {doctor && (
                  <div className="flex gap-4 items-center mb-6 pb-6 border-b border-teal-100">
                    <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-2xl object-cover" />
                    <div>
                      <div className="text-base font-black text-slate-800">{doctor.name}</div>
                      <div className="text-sm text-teal-600 font-medium">{doctor.specialty}</div>
                      <div className="text-sm text-slate-500">{doctor.hospital}</div>
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-xs text-slate-400 mb-1">Date & Time</div>
                    <div className="font-bold text-slate-700">{selectedDate}</div>
                    <div className="text-teal-600 font-semibold">{selectedSlot}</div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-xs text-slate-400 mb-1">Patient</div>
                    <div className="font-bold text-slate-700">{form.name}</div>
                    <div className="text-slate-500">{form.phone}</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 col-span-2">
                    <div className="text-xs text-slate-400 mb-1">Consultation Fee</div>
                    <div className="text-xl font-black text-slate-800">₹{doctor?.fee}</div>
                    <div className="text-xs text-slate-400 mt-0.5">Payable at hospital</div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(2)} className="px-6 py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-2xl text-sm hover:bg-slate-50">Back</button>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={handleConfirm}
                  className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl text-sm flex items-center gap-2 shadow-lg shadow-teal-200"
                >
                  Confirm Appointment <Check size={16} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
