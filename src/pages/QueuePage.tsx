import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Users, Activity, Zap, RefreshCw, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';

const queueData = [
  {
    id: 1,
    doctor: 'Dr. Priya Sharma',
    specialty: 'Cardiologist',
    hospital: 'Apollo Hospitals',
    myToken: 7,
    currentToken: 4,
    totalInQueue: 15,
    avgTime: 12,
    status: 'in_progress',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&q=80',
  },
  {
    id: 2,
    doctor: 'Dr. Ananya Reddy',
    specialty: 'Pediatrician',
    hospital: 'Yashoda Hospitals',
    myToken: 3,
    currentToken: 2,
    totalInQueue: 8,
    avgTime: 8,
    status: 'almost',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&q=80',
  },
];

const liveQueue = [
  { token: 1, name: 'Amit K.', status: 'consulting', time: '— in consultation' },
  { token: 2, name: 'Priya R.', status: 'waiting', time: '~8 min' },
  { token: 3, name: 'Suresh M.', status: 'waiting', time: '~16 min' },
  { token: 4, name: 'Deepa N.', status: 'waiting', time: '~24 min' },
  { token: 5, name: 'Ravi S.', status: 'waiting', time: '~32 min' },
];

function CountdownRing({ progress, size = 120 }: { progress: number; size?: number }) {
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progress / 100);

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
      <motion.circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke="url(#ring-grad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
      <defs>
        <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function QueuePage() {
  const [activeQueue, setActiveQueue] = useState(queueData[0]);
  const [refreshing, setRefreshing] = useState(false);
  const [currentToken, setCurrentToken] = useState(queueData[0].currentToken);

  const ahead = activeQueue.myToken - currentToken;
  const waitTime = ahead * activeQueue.avgTime;
  const progress = Math.max(0, Math.min(100, (currentToken / activeQueue.myToken) * 100));

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  // Simulate queue moving
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentToken(prev => {
        const q = queueData.find(q => q.id === activeQueue.id)!;
        return prev < q.myToken ? prev + 0 : prev; // static for demo
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [activeQueue]);

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 to-teal-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">AI-Powered</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mt-2 mb-3">Intelligent Queue</h1>
            <p className="text-slate-500 text-base max-w-xl">Know exactly when it's your turn. Our AI tracks the queue in real-time and predicts your wait with high accuracy.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — my queues */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-base font-bold text-slate-700 mb-4">My Active Queues</h2>
            {queueData.map((q) => (
              <motion.div
                key={q.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => { setActiveQueue(q); setCurrentToken(q.currentToken); }}
                className={`rounded-2xl border-2 p-5 cursor-pointer transition-all ${
                  activeQueue.id === q.id
                    ? 'border-teal-400 bg-teal-50/50 shadow-md'
                    : 'border-slate-100 bg-white hover:border-teal-200'
                }`}
              >
                <div className="flex gap-3 items-center mb-3">
                  <img src={q.avatar} alt={q.doctor} className="w-10 h-10 rounded-full object-cover" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-800 truncate">{q.doctor}</div>
                    <div className="text-xs text-teal-600">{q.specialty}</div>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Token #{q.myToken}</span>
                  <span className={`font-bold ${q.status === 'almost' ? 'text-amber-600' : 'text-teal-600'}`}>
                    {q.status === 'almost' ? '⚡ Almost your turn!' : '● Active'}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Legend */}
            <div className="bg-slate-50 rounded-2xl p-4 mt-4">
              <div className="text-xs font-bold text-slate-600 mb-3">Queue Status Legend</div>
              <div className="space-y-2 text-xs text-slate-500">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-teal-500" /> In Queue — Normal</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-amber-500" /> Almost Your Turn</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" /> Now Calling</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-300" /> Consultation Done</div>
              </div>
            </div>
          </div>

          {/* Center — live tracker */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main queue card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeQueue.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 sm:p-8"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-1">Queue Status</div>
                    <h3 className="text-xl font-black text-slate-800">{activeQueue.doctor}</h3>
                    <p className="text-sm text-slate-500">{activeQueue.hospital}</p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={handleRefresh}
                    className="p-2.5 rounded-xl bg-teal-50 text-teal-600 hover:bg-teal-100 transition-colors"
                  >
                    <motion.div animate={refreshing ? { rotate: 360 } : { rotate: 0 }} transition={{ duration: 0.8 }}>
                      <RefreshCw size={16} />
                    </motion.div>
                  </motion.button>
                </div>

                {/* Ring + stats */}
                <div className="flex flex-col sm:flex-row items-center gap-8 mb-8">
                  <div className="relative">
                    <CountdownRing progress={progress} size={140} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-3xl font-black text-slate-800">#{activeQueue.myToken}</div>
                      <div className="text-xs text-slate-400">Your token</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 flex-1">
                    {[
                      { label: 'Current Token', value: `#${currentToken}`, icon: Activity, color: 'teal' },
                      { label: 'Ahead of You', value: `${ahead} patients`, icon: Users, color: 'blue' },
                      { label: 'Est. Wait Time', value: `~${waitTime} min`, icon: Clock, color: 'violet' },
                      { label: 'AI Accuracy', value: '94%', icon: Zap, color: 'emerald' },
                    ].map((item) => (
                      <div key={item.label} className={`bg-${item.color}-50 rounded-2xl p-4`}>
                        <item.icon size={16} className={`text-${item.color}-500 mb-2`} />
                        <div className="text-lg font-black text-slate-800">{item.value}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mb-2 flex justify-between text-xs text-slate-400">
                  <span>Queue Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-teal-500 to-blue-500"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Live list */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-base font-bold text-slate-800">Live Queue List</h3>
                <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Live
                </span>
              </div>

              <div className="space-y-3">
                {liveQueue.map((item, i) => (
                  <motion.div
                    key={item.token}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`flex items-center gap-4 p-4 rounded-2xl ${
                      item.status === 'consulting'
                        ? 'bg-emerald-50 border border-emerald-100'
                        : item.token === 2
                        ? 'bg-amber-50 border border-amber-100'
                        : 'bg-slate-50'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                      item.status === 'consulting'
                        ? 'bg-emerald-500 text-white'
                        : item.token === 2
                        ? 'bg-amber-500 text-white'
                        : 'bg-white text-slate-600 border border-slate-200'
                    }`}>
                      {item.token}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-700">{item.name}</div>
                      <div className="text-xs text-slate-400">{item.time}</div>
                    </div>
                    <div className={`text-xs font-bold ${
                      item.status === 'consulting' ? 'text-emerald-600' : 'text-slate-400'
                    }`}>
                      {item.status === 'consulting' ? 'In Consultation' : 'Waiting'}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Notify me */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:justify-between"
            >
              <div>
                <div className="text-white font-bold text-sm mb-1">Get notified before your turn</div>
                <div className="text-teal-100 text-xs">We'll alert you 10 minutes before it's your turn</div>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 bg-white text-teal-600 text-sm font-bold px-4 py-2.5 rounded-xl hover:bg-teal-50 transition-colors shrink-0"
              >
                <Bell size={15} /> Enable
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
