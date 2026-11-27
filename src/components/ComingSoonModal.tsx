import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, Bell } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ComingSoonModal({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop — clicking it does NOT close the modal */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]"
          />

          {/* Modal card */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.80, y: 40 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{   opacity: 0, scale: 0.80, y: 40  }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="fixed inset-0 z-[201] flex items-center justify-center px-4 pointer-events-none"
          >
            <div className="pointer-events-auto bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 relative overflow-hidden">

              {/* Decorative blobs */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />

              {/* Close — only way to dismiss */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors z-10"
              >
                <X size={15} className="text-slate-500" />
              </button>

              {/* Icon */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-20 mx-auto mb-6 relative"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-teal-200">
                  <Rocket size={36} className="text-white" />
                </div>
                {/* Pulse ring */}
                <motion.div
                  animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 rounded-2xl bg-teal-400"
                />
              </motion.div>

              {/* Text */}
              <h2 className="text-2xl font-black text-slate-800 text-center mb-3">
                Coming Soon 🚀
              </h2>
              <p className="text-slate-500 text-sm text-center leading-relaxed mb-7">
                We're working hard to bring this to you. RAPHA is launching soon — stay tuned!
              </p>

              {/* Notify CTA */}
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 12px 30px rgba(13,148,136,0.3)' }}
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="w-full py-3.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-2xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-100 mb-3"
              >
                <Bell size={15} /> Notify Me at Launch
              </motion.button>

              <button
                onClick={onClose}
                className="w-full py-2.5 text-slate-400 text-sm font-medium hover:text-slate-600 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
