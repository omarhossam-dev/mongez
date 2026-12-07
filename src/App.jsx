import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './pages/Home.jsx';
import FocusPage from './pages/Focus.jsx';
import StatsPage from './pages/Stats.jsx';
import NotFoundPage from './pages/NotFound.jsx';
import TopNavbar from './components/TopNavbar.jsx';
import BottomNavbar from './components/BottomNavbar.jsx';

// إعدادات حركة خفيفة جداً تعتمد على GPU (Transform & Opacity) لضمان السرعة على كل الهواتف
const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  duration: 0.15, // سرعة فائقة لا تشعر بها كمماطلة
  ease: "easeInOut",
};

function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" dir="rtl">
      <TopNavbar />
      
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 pt-4 pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNavbar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/focus" element={<FocusPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}