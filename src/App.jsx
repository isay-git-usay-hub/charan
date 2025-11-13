import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Models from './pages/Models';
import Specs from './pages/Specs';
import Gallery from './pages/Gallery';
import About from './pages/About';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/models" element={<PageTransition><Models /></PageTransition>} />
        <Route path="/specs" element={<PageTransition><Specs /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-bg text-text-primary">
        <Navbar />
        <ScrollProgress />
        <AnimatedRoutes />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;
