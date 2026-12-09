import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './pages/Home';
import StatsPage from './pages/Stats';
import NotFoundPage from './pages/NotFound';
import TopNavbar from './components/TopNavbar';
import BottomNavbar from './components/BottomNavbar';
import NewMissionPage from './pages/NewMission';
import MissionDetailPage from './pages/MissionDetail';
import FocusPage from './pages/Focus';
import StorePage from './pages/Store';
import WelcomePage from './pages/Welcome';
import PwaInstallBanner from './components/ui/PwaBannerInstall';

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
            <PwaInstallBanner />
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
          <Route path="/mission/new" element={<NewMissionPage />} />
          <Route path="/mission/:id" element={<MissionDetailPage />} />
          <Route path="/focus" element={<FocusPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}