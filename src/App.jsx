import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from "framer-motion"; // for smooth animation when moving between pages
import HomePage from './pages/Home.jsx';
import FocusPage from './pages/Focus.jsx';
import GoalsPage from './pages/Goals.jsx';
import TopNavbar from './components/TopNavbar.jsx';

const variants = {
  initial: { opacity: 0, x: 40, scale: 0.98 },
  animate: { opacity: 1, x: 0, scale: 1 },
  exit:    { opacity: 0, x: -40, scale: 0.98 },
};

function Layout() {
  const location = useLocation();

  return (
    <>
      <TopNavbar /> 
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/focus" element={<FocusPage />} />
          <Route path="/goals" element={<GoalsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}