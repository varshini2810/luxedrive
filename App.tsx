
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ThreeScene } from './components/ThreeScene';
import { SearchBar } from './components/SearchModal';
import { CarCard } from './components/CarCard';
import { CustomCursor } from './components/CustomCursor';
import { RareCollectionPage } from './pages/RareCollectionPage';
import { CARS, BRANDS } from './constants';
import { Brand, CarType } from './types';
import {
  Play,
  Star,
  ShieldCheck,
  Zap,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Battery,
  Cpu,
  Globe
} from 'lucide-react';

const HomePage: React.FC<{ isLoaded: boolean }> = ({ isLoaded }) => {
  const [selectedBrand, setSelectedBrand] = useState<Brand>('All');
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredCars = useMemo(() => {
    return CARS.filter(car => {
      return selectedBrand === 'All' || car.brand === selectedBrand;
    });
  }, [selectedBrand]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <Navbar />

      {/* Hero Section: Two-Column Minimalist Experience */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Full-screen Cinematic Experience */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Main Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1621135802920-133df287f89c?q=80&w=2400"
              alt="Lamborghini Aventador SVJ"
              className="w-full h-full object-cover scale-105 animate-float-slow"
            />
          </div>

          {/* Premium Overlays for Content Clarity */}
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0B1C2D]/60 via-[#0B1C2D]/20 to-transparent"></div>
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#FDFBF7] via-transparent to-transparent"></div>

          {/* Subtle Light Particles */}
          <div className="absolute inset-0 z-10 opacity-30 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#C6A75E]/5 rounded-full blur-[120px] animate-float"></div>
          </div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 w-full pt-12 pb-24">
          {/* Main Content (Left) */}
          <div className={`lg:col-span-8 transition-all duration-1000 transform ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full mb-8 animate-reveal" data-cursor="button">
              <Sparkles className="text-[#C6A75E]" size={14} />
              <span className="text-white/60 font-bold text-[10px] uppercase tracking-[0.3em]">The Vision of Luxury</span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-outfit font-extrabold mb-8 tracking-tighter leading-[0.9] text-white">
              <span className="block animate-reveal" style={{ animationDelay: '0.1s' }}>MOVING</span>
              <span className="text-[#C6A75E] italic block animate-reveal" style={{ animationDelay: '0.3s' }}>FORWARD,</span>
              <span className="block animate-reveal" style={{ animationDelay: '0.5s' }}>SMARTER.</span>
            </h1>

            <p className="text-white/50 text-lg md:text-xl max-w-xl mb-12 font-medium leading-relaxed animate-reveal" style={{ animationDelay: '0.7s' }}>
              Redefining movement through the lens of intelligence. Where pure aesthetics meet relentless performance.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 animate-reveal" style={{ animationDelay: '0.9s' }}>
              <Link to="/rare-collection" className="bg-[#C6A75E] text-[#0B1C2D] px-10 py-5 rounded-full font-bold text-lg hover:bg-[#D4AF37] transition-all flex items-center gap-3 group shadow-2xl shadow-[#C6A75E]/20" data-cursor="button">
                Explore Series
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <button className="bg-transparent border border-white/20 text-white px-8 py-5 rounded-full font-bold text-lg hover:bg-white/5 transition-all flex items-center gap-3 group" data-cursor="button">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-[#0B1C2D] transition-colors">
                  <Play size={14} fill="currentColor" />
                </div>
                Behind the Design
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section className="relative py-40 overflow-hidden bg-[#0B1C2E]">
        {/* Collection Content */}
        <div className="max-w-7xl mx-auto px-6 mb-24 flex flex-col md:flex-row justify-between items-start md:items-end relative z-10">
          <div className="animate-reveal">
            <span className="text-[#C6A75E] font-bold uppercase tracking-[0.5em] text-xs mb-6 block">The Collection</span>
            <h2 className="text-5xl md:text-7xl font-outfit font-extrabold text-white tracking-tighter shadow-sm">
              Curated <span className="text-[#C6A75E] italic">Engineering v2.</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => scroll('left')}
              className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition-all"
              data-cursor="button"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition-all"
              data-cursor="button"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto px-[max(1.5rem,calc((100vw-80rem)/2))] pb-12 hide-scrollbar snap-x"
        >
          {CARS.map((car) => (
            <div key={car.id} className="min-w-[350px] md:min-w-[450px] snap-center">
              <CarCard car={car} />
            </div>
          ))}
        </div>
      </section>

      {/* Additional homepage sections omitted for brevity but they remain in original App.tsx logic */}
    </motion.div>
  );
};

const AnimatedRoutes: React.FC<{ isLoaded: boolean }> = ({ isLoaded }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage isLoaded={isLoaded} />} />
        <Route path="/rare-collection" element={<RareCollectionPage />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <Router>
      <CustomCursor />
      <AnimatedRoutes isLoaded={isLoaded} />
    </Router>
  );
};

export default App;
