import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ComingSoonModal from './components/ComingSoonModal';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0,  transition: { duration: 0.4, ease: 'easeOut' as const } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.25, ease: 'easeIn' as const } },
};

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.div>
  );
}

// Only these two routes are actually live
const LIVE_ROUTES = new Set(['/', '/explore']);

function AppInner() {
  const location  = useLocation();
  const navigate  = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  // Track the last live path so we redirect back to it
  const lastLive  = useRef('/');
  // Guard flag: skip the effect that fires immediately after we redirect back
  const redirecting = useRef(false);

  useEffect(() => {
    const path = location.pathname;

    if (LIVE_ROUTES.has(path)) {
      lastLive.current = path;
      redirecting.current = false;
      // Don't close the modal here — let the user close it
      return;
    }

    // Not a live route — redirect back and show modal
    redirecting.current = true;
    navigate(lastLive.current, { replace: true });
    setModalOpen(true);
  // We only care when pathname changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white font-jakarta antialiased">
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"       element={<PageWrapper><HomePage /></PageWrapper>} />
          <Route path="/explore" element={<PageWrapper><ExplorePage /></PageWrapper>} />
          <Route path="*"       element={<PageWrapper><HomePage /></PageWrapper>} />
        </Routes>
      </AnimatePresence>

      <Footer />

      {/* Modal stays mounted until user clicks Close */}
      <ComingSoonModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

export default function App() {
  return <AppInner />;
}
