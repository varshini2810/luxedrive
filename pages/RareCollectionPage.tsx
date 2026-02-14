
import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, Share2, Award, History, Users, ArrowRight } from 'lucide-react';
import Lenis from 'lenis';
import { CinematicBackground } from '../components/CinematicBackground';

const DetailView = ({ car, onClose }: { car: any, onClose: () => void }) => {
    const [activeImg, setActiveImg] = React.useState(car.gallery.exterior);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10005] bg-black flex flex-col md:flex-row overflow-hidden"
        >
            {/* Gallery Section */}
            <div className="flex-1 relative bg-grey-muted group overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={activeImg}
                        initial={{ scale: 1.1, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                        src={activeImg}
                        className="w-full h-full object-cover transition-transform duration-[20s] ease-linear hover:scale-110"
                    />
                </AnimatePresence>
                {/* Spotlight Mask */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-60" />

                <button
                    onClick={onClose}
                    className="absolute top-10 left-10 z-[10010] flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase font-bold text-white bg-black/40 backdrop-blur-md px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all"
                >
                    <ArrowLeft size={14} /> Close Archive
                </button>

                <div className="absolute bottom-10 left-10 flex gap-4 overflow-x-auto p-4 hide-scrollbar max-w-md z-10">
                    {Object.entries(car.gallery).map(([key, url]: any) => (
                        <div
                            key={key}
                            onClick={() => setActiveImg(url)}
                            className={`min-w-[120px] aspect-video border rounded-sm overflow-hidden cursor-pointer transition-all ${activeImg === url ? 'border-luxury border-2 opacity-100 scale-105' : 'border-white/20 opacity-40 hover:opacity-100'}`}
                        >
                            <img src={url} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-[450px] p-12 md:p-20 overflow-y-auto bg-black border-l border-white/5 flex flex-col justify-center">
                <span className="text-luxury font-bold tracking-[0.4em] text-[10px] uppercase mb-8 block">Full Provenance Details</span>
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-12 leading-none font-outfit uppercase">{car.name}</h2>

                <div className="space-y-12 pb-20">
                    <div>
                        <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase text-white/20 mb-4">The Heritage Story</h4>
                        <p className="text-lg text-white/60 leading-relaxed italic">"{car.story}"</p>
                    </div>

                    <div className="grid grid-cols-2 gap-10">
                        {Object.entries(car.specs).map(([key, val]: any) => (
                            <div key={key}>
                                <span className="block text-[8px] tracking-[0.2em] text-white/20 uppercase mb-2">{key}</span>
                                <span className="text-xl font-bold tracking-tight">{val}</span>
                            </div>
                        ))}
                    </div>

                    <div className="pt-10 border-t border-white/5 flex gap-10">
                        <div className="flex flex-col gap-2">
                            <History size={20} className="text-luxury/60" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Era Match</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Award size={20} className="text-luxury/60" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Certified</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const RARE_CARS = [
    {
        id: 'rare-1',
        name: "1962 Ferrari 250 GTO",
        rarity: "1 of 36 Worldwide",
        year: 1962,
        color: "red",
        gallery: {
            exterior: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=2400",
            interior: "https://images.unsplash.com/photo-1542362567-b055002b91f4?q=80&w=2400", // Vintage race interior
            engine: "https://images.unsplash.com/photo-1620938501275-5386f6f947b9?q=80&w=2400"  // V12 Engine detail
        },
        specs: { engine: "3.0L V12", power: "300 HP", topSpeed: "280 KM/H" },
        story: "Chassis 3445GT. This specific model redefined racing dominance in the 1960s. Designed by Giotto Bizzarrini, its aerodynamic silhouette became the definitive shape of performance."
    },
    {
        id: 'rare-2',
        name: "Aston Martin DB5 Vantage",
        rarity: "1 of 65 Worldwide",
        year: 1964,
        color: "blue",
        gallery: {
            exterior: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2400",
            interior: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2400",
            engine: "https://images.unsplash.com/photo-1635838421453-61b6c0738602?q=80&w=2400"
        },
        specs: { engine: "4.0L Straight-6", power: "314 HP", topSpeed: "241 KM/H" },
        story: "The Vantage specification remains the rarest iteration of the DB5 line. Famous for its cinematic presence, it remains the ultimate expression of British gentleman's sport touring."
    },
    {
        id: 'rare-3',
        name: "Mercedes-Benz 300SL Gullwing",
        rarity: "1 of 1400 Worldwide",
        year: 1955,
        color: "gold",
        gallery: {
            exterior: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2400",
            interior: "https://images.unsplash.com/photo-1606220532402-24330682fd0b?q=80&w=2400",
            engine: "https://images.unsplash.com/photo-1635838421453-61b6c0738602?q=80&w=2400"
        },
        specs: { engine: "3.0L Straight-6", power: "215 HP", topSpeed: "260 KM/H" },
        story: "A pioneer of direct fuel injection. Its iconic gullwing doors weren't just a design choice, but a necessity of its lightweight spaceframe chassis."
    }
];

export const RareCollectionPage: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedCar, setSelectedCar] = React.useState<any>(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.5,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
        return () => lenis.destroy();
    }, []);

    useGSAP(() => {
        // Hero Reveal
        gsap.from(".hero-text", {
            y: 100,
            opacity: 0,
            stagger: 0.2,
            duration: 1.5,
            ease: "power4.out"
        });

        // Scroll Triggered reveals
        const reveals = gsap.utils.toArray('.reveal');
        reveals.forEach((el: any) => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out"
            });
        });
    }, { scope: containerRef });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
            ref={containerRef}
            className="bg-black text-white min-h-screen relative"
        >
            <CinematicBackground />

            {/* Global Overlay Link back to Home */}
            <Link
                to="/"
                className="fixed top-12 left-12 z-[1002] flex items-center gap-4 text-xs tracking-[0.4em] uppercase font-bold mix-blend-difference hover:opacity-50 transition-all font-outfit"
                data-cursor="button"
            >
                <ArrowLeft size={16} /> EXIT GALLERY
            </Link>

            {/* SECTION 1: CINEMATIC HERO */}
            <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1621135802920-133df287f89c?q=80&w=2400"
                        className="w-full h-full object-cover scale-110 opacity-40 blur-[2px]"
                        alt="Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
                </div>

                <div className="relative z-10 text-center px-6 max-w-5xl">
                    <span className="hero-text block text-xs tracking-[0.8em] uppercase font-bold text-luxury mb-8">Exclusive Access</span>
                    <h1 className="hero-text text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.85] mb-12 luxury-title">
                        RARE<br />COLLECTION
                    </h1>
                    <p className="hero-text text-white/40 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed italic">
                        "Ownership is temporary. Preservation is forever. A curated sanctuary for the automotive legends that redefined history."
                    </p>
                </div>
            </section>

            {/* SECTION 2: SHOWCASE GRID */}
            <section className="py-40 px-6 md:px-20">
                <div className="max-w-7xl mx-auto">
                    <div className="reveal mb-32">
                        <span className="text-luxury font-bold tracking-[0.4em] text-xs uppercase mb-4 block">01 / Curated Legends</span>
                        <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8">MUSEUM GRADE</h2>
                        <div className="w-40 h-[1px] bg-white/20" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-40">
                        {RARE_CARS.map((car, i) => (
                            <div
                                key={car.id}
                                className={`reveal group cursor-pointer ${i % 2 !== 0 ? 'md:mt-40' : ''}`}
                                data-cursor="view"
                                onClick={() => setSelectedCar(car)}
                            >
                                <div className={`relative aspect-[4/5] rounded-sm mb-12 border border-white/5 bg-grey-muted overflow-hidden ${car.year < 1970 ? 'film-grain' : ''}`}>
                                    <img
                                        src={car.gallery.exterior}
                                        alt={car.name}
                                        className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                                    />
                                    <div className="absolute top-10 left-10 flex gap-2">
                                        <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-sm text-[8px] font-bold tracking-[0.2em] uppercase">EXTERIOR</div>
                                        {car.gallery.interior && <div className="px-3 py-1 bg-white/5 backdrop-blur-md rounded-sm text-[8px] font-bold tracking-[0.2em] uppercase opacity-40 group-hover:opacity-100 transition-opacity">INTERIOR</div>}
                                    </div>
                                    <div className="absolute bottom-10 left-10 z-10 pointer-events-none">
                                        <span className="text-[10px] tracking-[0.5em] font-bold uppercase text-white/60 mb-2 block">{car.rarity}</span>
                                        <h3 className="text-3xl font-black tracking-tight">{car.name}</h3>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                                </div>
                                <div className="max-w-sm">
                                    <p className="text-white/40 text-sm leading-relaxed mb-6 italic">
                                        "{car.story}"
                                    </p>
                                    <div className="grid grid-cols-3 gap-6 mb-10 pb-6 border-b border-white/5">
                                        <div>
                                            <span className="block text-[8px] tracking-[0.2em] text-white/20 uppercase mb-1">ENGINE</span>
                                            <span className="text-[10px] font-bold">{car.specs.engine}</span>
                                        </div>
                                        <div>
                                            <span className="block text-[8px] tracking-[0.2em] text-white/20 uppercase mb-1">POWER</span>
                                            <span className="text-[10px] font-bold">{car.specs.power}</span>
                                        </div>
                                        <div>
                                            <span className="block text-[8px] tracking-[0.2em] text-white/20 uppercase mb-1">TOP SPEED</span>
                                            <span className="text-[10px] font-bold">{car.specs.topSpeed}</span>
                                        </div>
                                    </div>
                                    <button className="flex items-center gap-4 text-[10px] tracking-[0.4em] font-bold uppercase group-hover:text-luxury transition-colors">
                                        Museum Archive <ArrowRight size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* DETAIL MODAL: MUSEUM ARCHIVE */}
            <AnimatePresence>
                {selectedCar && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[10005] bg-black flex flex-col md:flex-row overflow-hidden"
                    >
                        {/* Gallery Section */}
                        <div className="flex-1 relative bg-grey-muted group overflow-hidden">
                            <motion.img
                                key={selectedCar.gallery.exterior}
                                initial={{ scale: 1.1, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 1.5 }}
                                src={selectedCar.gallery.exterior}
                                className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-[20s] ease-linear hover:scale-110"
                            />
                            {/* Spotlight Mask */}
                            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,black_80%)] opacity-40" />

                            <button
                                onClick={() => setSelectedCar(null)}
                                className="absolute top-10 left-10 z-10 flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase font-bold text-white bg-black/40 backdrop-blur-md px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all"
                            >
                                <ArrowLeft size={14} /> Close Archive
                            </button>

                            <div className="absolute bottom-10 left-10 flex gap-4 overflow-x-auto p-4 hide-scrollbar max-w-md">
                                {Object.entries(selectedCar.gallery).map(([key, url]: any) => (
                                    <div key={key} className="min-w-[120px] aspect-video border border-white/20 rounded-sm overflow-hidden opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
                                        <img src={url} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="w-full md:w-[450px] p-12 md:p-20 overflow-y-auto bg-black border-l border-white/5 flex flex-col justify-center">
                            <span className="text-luxury font-bold tracking-[0.4em] text-[10px] uppercase mb-8 block">Full Provenance Details</span>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-12 leading-none">{selectedCar.name}</h2>

                            <div className="space-y-12">
                                <div>
                                    <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase text-white/20 mb-4">The Heritage Story</h4>
                                    <p className="text-lg text-white/60 leading-relaxed italic">"{selectedCar.story}"</p>
                                </div>

                                <div className="grid grid-cols-2 gap-10">
                                    {Object.entries(selectedCar.specs).map(([key, val]: any) => (
                                        <div key={key}>
                                            <span className="block text-[8px] tracking-[0.2em] text-white/20 uppercase mb-2">{key}</span>
                                            <span className="text-xl font-bold tracking-tight">{val}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-10 border-t border-white/5 flex gap-10">
                                    <div className="flex flex-col gap-2">
                                        <History size={20} className="text-luxury/60" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Era Match</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Award size={20} className="text-luxury/60" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Certified</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* SECTION 3: HERITAGE TIMELINE (Horizontal Scroll Showcase) */}
            <section className="py-40 bg-white/0 overflow-hidden border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 mb-24 reveal">
                    <span className="text-luxury font-bold tracking-[0.4em] text-xs uppercase mb-4 block">02 / Evolving Perfection</span>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter">HERITAGE ARC</h2>
                </div>

                <div className="flex gap-20 px-[5vw] overflow-x-auto hide-scrollbar whitespace-nowrap">
                    {[1950, 1970, 1990, 2010, 2024].map((year, i) => (
                        <div key={i} className="min-w-[400px] reveal py-20 border-l border-white/10 pl-16">
                            <span className="text-8xl font-black opacity-10 block mb-6">{year}</span>
                            <h4 className="text-2xl font-bold mb-4 tracking-tight">The Era of Innovation</h4>
                            <p className="text-white/40 text-sm leading-relaxed max-w-[300px] whitespace-normal">
                                A transformative decade where raw performance met revolutionary aerodynamic principles.
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 4: COLLECTOR VOICES */}
            <section className="py-40 px-6">
                <div className="max-w-6xl mx-auto text-center reveal">
                    <div className="flex justify-center mb-12">
                        <Award className="text-luxury scale-150" />
                    </div>
                    <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-20 leading-tight">
                        MEMBERS OF<br />THE INNER CIRCLE
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="reveal glass p-16 rounded-sm">
                                <p className="text-lg italic text-white/60 mb-12">"Being a part of this collection is not about ownership, it's about being a steward for automotive artistry."</p>
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-full bg-luxury/20" />
                                    <div>
                                        <span className="block text-sm font-bold tracking-tight">V. Sterling</span>
                                        <span className="text-[10px] tracking-[0.2em] uppercase opacity-40">Preservationist</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 border-t border-white/5 text-center">
                <span className="text-[9px] tracking-[0.6em] font-bold text-white/20 uppercase">Providence Automotive Group</span>
            </footer>

            <style>{`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .text-luxury { color: var(--accent-luxury); }
                .bg-luxury { background-color: var(--accent-luxury); }
                .film-grain { position: relative; }
                .film-grain::after {
                    content: "";
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    opacity: 0.15;
                    pointer-events: none;
                    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
                }
            `}</style>
        </motion.div>
    );
};
