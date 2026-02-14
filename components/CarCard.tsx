
import React, { useState, useEffect } from 'react';
import { Car } from '../types';
import { Heart, Gauge, Zap, Fuel, ArrowUpRight } from 'lucide-react';

interface Props {
  car: Car;
}

const formatINR = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const CarCard: React.FC<Props> = ({ car }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imgSrc, setImgSrc] = useState(car.image);

  useEffect(() => {
    setImgSrc(car.image);
  }, [car.image]);

  return (
    <div className="group relative flex flex-col glass-card rounded-[3.5rem] overflow-hidden transition-all duration-700 hover:scale-[1.03] hover:glow-border hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)]" data-cursor="view">
      {/* Visual Header */}
      <div className="relative h-72 overflow-hidden bg-white/5">
        <img
          src={imgSrc}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover mix-blend-multiply transition-all duration-1000 group-hover:scale-110 ease-out opacity-0 brightness-110 contrast-[1.1]"
          onLoad={(e) => { e.currentTarget.style.opacity = "1"; }}
          onError={() => setImgSrc('https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1000')}
        />

        <div className="absolute top-8 left-8">
          <span className="bg-[#0B1C2D] text-white px-5 py-2 rounded-full text-[10px] font-black shadow-lg uppercase tracking-[0.2em] border border-white/10">
            {car.type}
          </span>
        </div>

        <button
          onClick={(e) => { e.preventDefault(); setIsLiked(!isLiked); }}
          className={`absolute top-8 right-8 p-4 rounded-full transition-all duration-500 backdrop-blur-md relative overflow-hidden group/heart ${isLiked
            ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)] border-red-400'
            : 'bg-white/10 text-white/40 hover:text-white border border-white/20'
            }`}
        >
          <Heart
            size={18}
            fill={isLiked ? "currentColor" : "none"}
            className={`${isLiked ? "animate-heart-pulse" : "group-hover/heart:scale-110 transition-transform duration-300"}`}
          />
        </button>
      </div>

      {/* Content Area */}
      <div className="p-12 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-10">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black text-[#C6A75E] uppercase tracking-[0.4em]">{car.brand}</span>
            <h3 className="text-3xl font-outfit font-extrabold text-[#0B1C2D] leading-[0.9]">
              {car.model}
            </h3>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-2xl font-outfit font-bold text-[#0B1C2D] tracking-tighter">
              {formatINR(car.price)}
            </span>
          </div>
        </div>

        {/* Specs with upgraded UI */}
        <div className="grid grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col gap-2 bg-white/40 p-4 rounded-3xl border border-white/20">
            <Zap size={16} className="text-[#C6A75E]" />
            <span className="text-[11px] font-bold text-[#0B1C2D]">{car.hp} HP</span>
          </div>
          <div className="flex flex-col gap-2 bg-white/40 p-4 rounded-3xl border border-white/20">
            <Gauge size={16} className="text-[#C6A75E]" />
            <span className="text-[11px] font-bold text-[#0B1C2D]">Auto</span>
          </div>
          <div className="flex flex-col gap-2 bg-white/40 p-4 rounded-3xl border border-white/20">
            <Fuel size={16} className="text-[#C6A75E]" />
            <span className="text-[11px] font-bold text-[#0B1C2D]">{car.fuel}</span>
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-auto pt-10 border-t border-black/5 flex items-center justify-between">
          <button className="text-[12px] font-black text-[#0B1C2D] uppercase tracking-widest flex items-center gap-2 group/link">
            Configure
            <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </button>
          <button className="bg-[#0B1C2D] text-white px-8 py-4 rounded-full text-[11px] font-bold hover:bg-[#1E3A5F] transition-all shadow-xl shadow-[#0B1C2D]/20">
            Inquire
          </button>
        </div>
      </div>
    </div>
  );
};

