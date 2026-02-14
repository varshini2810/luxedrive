
import React from 'react';
import { Search, MapPin, Calendar, Car } from 'lucide-react';

export const SearchBar: React.FC = () => {
  return (
    <div className="glass-search p-3 rounded-[2.5rem] md:rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/40 flex flex-col md:flex-row items-center gap-2 max-w-5xl mx-auto -mt-16 relative z-30 transition-all duration-500 glow-focus-ring">
      <div className="flex-[1.2] flex items-center gap-4 px-8 py-5 border-b md:border-b-0 md:border-r border-slate-200/50 w-full group">
        <div className="w-12 h-12 rounded-2xl bg-[#0B1C2D]/5 flex items-center justify-center group-focus-within:bg-blue-600/10 transition-colors">
          <Car className="text-slate-400 group-focus-within:text-blue-600 transition-colors" size={22} />
        </div>
        <div className="flex flex-col flex-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Model Selection</span>
          <input
            type="text"
            placeholder="Type brand or model..."
            className="bg-transparent border-none outline-none font-outfit font-extrabold text-slate-900 placeholder:text-slate-300 w-full text-lg"
            autoFocus
          />
        </div>
      </div>

      <div className="flex-1 flex items-center gap-4 px-8 py-5 border-b md:border-b-0 md:border-r border-slate-200/50 w-full group">
        <div className="w-12 h-12 rounded-2xl bg-[#0B1C2D]/5 flex items-center justify-center group-focus-within:bg-blue-600/10 transition-colors">
          <MapPin className="text-slate-400 group-focus-within:text-blue-600 transition-colors" size={22} />
        </div>
        <div className="flex flex-col flex-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Location</span>
          <input
            type="text"
            placeholder="Search city..."
            className="bg-transparent border-none outline-none font-outfit font-extrabold text-slate-900 placeholder:text-slate-300 w-full text-lg"
          />
        </div>
      </div>

      <div className="flex-1 flex items-center gap-4 px-8 py-5 w-full group">
        <div className="w-12 h-12 rounded-2xl bg-[#0B1C2D]/5 flex items-center justify-center group-focus-within:bg-blue-600/10 transition-colors">
          <Calendar className="text-slate-400 group-focus-within:text-blue-600 transition-colors" size={22} />
        </div>
        <div className="flex flex-col flex-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Year Range</span>
          <select className="bg-transparent border-none outline-none font-outfit font-extrabold text-slate-900 appearance-none cursor-pointer text-lg">
            <option>2020 - 2025</option>
            <option>2015 - 2019</option>
            <option>Vintage Classics</option>
          </select>
        </div>
      </div>

      <button className="bg-[#0B1C2D] hover:bg-blue-600 text-white px-10 py-5 rounded-2xl md:rounded-full transition-all duration-500 group shadow-lg hover:shadow-blue-200/50 flex items-center justify-center gap-3 w-full md:w-auto overflow-hidden relative">
        <Search size={22} className="group-hover:scale-110 transition-transform" />
        <span className="font-outfit font-extrabold tracking-tight">Explore</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </button>
    </div>
  );
};
