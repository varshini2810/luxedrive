
import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, User, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'bg-white/95 backdrop-blur-2xl border-b border-[#0B1C2D]/5 py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group cursor-pointer animate-reveal" data-cursor="button">
          <div className="w-10 h-10 bg-white text-[#0B1C2D] rounded-xl flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-all shadow-lg shadow-white/10">
            L
          </div>
          <span className={`font-outfit font-extrabold text-2xl tracking-tighter transition-colors duration-500 ${isScrolled ? 'text-[#0B1C2D]' : 'text-white'}`}>LUXEDRIVE</span>
        </Link>

        <div className="hidden md:flex items-center gap-12 animate-reveal" style={{ animationDelay: '0.2s' }}>
          {['Models', 'Technology', 'Bespoke', 'Journal'].map((item) => (
            <a key={item} href="#" className={`font-bold transition-all text-[11px] uppercase tracking-[0.3em] relative group/link ${isScrolled ? 'text-[#0B1C2D]/40 hover:text-[#0B1C2D]' : 'text-white/50 hover:text-white'}`} data-cursor="text">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C6A75E] transition-all duration-300 group-hover/link:w-full"></span>
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-8 animate-reveal" style={{ animationDelay: '0.4s' }}>
          <button className={`transition-colors ${isScrolled ? 'text-[#0B1C2D]/30 hover:text-[#0B1C2D]' : 'text-white/30 hover:text-white'}`} data-cursor="button">
            <Search size={18} />
          </button>
          <button className={`transition-colors relative ${isScrolled ? 'text-[#0B1C2D]/30 hover:text-[#0B1C2D]' : 'text-white/30 hover:text-white'}`} data-cursor="button">
            <ShoppingCart size={18} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#C6A75E] rounded-full ring-2 ring-white"></span>
          </button>
          <button className={`${isScrolled ? 'bg-[#0B1C2D] text-[#F5F5F5] hover:bg-[#1E3A5F]' : 'bg-white text-[#0B1C2D] hover:bg-[#F5F5F5]'} px-10 py-3.5 rounded-full text-sm font-bold transition-all shadow-xl shadow-black/10 relative overflow-hidden group/btn`}>
            <span className="relative z-10 transition-transform group-hover/btn:-translate-y-1 block">Concierge</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#0B1C2D]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#F5F5F5] border-b border-[#0B1C2D]/5 p-8 md:hidden flex flex-col gap-8 shadow-2xl animate-in slide-in-from-top duration-500">
          <div className="flex flex-col gap-6">
            {['Models', 'Technology', 'Bespoke', 'Journal'].map((item) => (
              <a key={item} href="#" className="text-xl font-bold text-[#0B1C2D] uppercase tracking-wider">{item}</a>
            ))}
          </div>
          <div className="h-px bg-[#0B1C2D]/10"></div>
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-3 font-bold text-[#0B1C2D]">
              <User size={20} /> Identity
            </button>
            <button className="bg-[#0B1C2D] text-[#F5F5F5] px-8 py-3 rounded-full font-bold">
              Sign In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

