import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from "framer-motion";
import HomePage from './pages/Home.jsx';
import FocusPage from './pages/Focus.jsx';
import StatsPage from './pages/Stats.jsx';
import NotFoundPage from './pages/NotFound.jsx';
import TopNavbar from './components/TopNavbar.jsx';
import BottomNavbar from './components/BottomNavbar.jsx';

// حركات متجاوبة ومناسبة لاتجاه اليمين لليسار (RTL) بدون تسبب في شريط تمرير أفقي
const variants = {
  initial: { opacity: 0, y: 15, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit:    { opacity: 0, y: -15, scale: 0.99 },
};

function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col overflow-x-hidden font-sans" dir="rtl">
      <TopNavbar />
      
      {/* حاوية المحتوى مع مسافة آمنة للأشرطة العلوية والسفلية الثابتة */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 pt-4 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2, ease: "easeOut" }}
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