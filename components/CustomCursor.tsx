
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
    const mainRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const main = mainRef.current;
        const dot = dotRef.current;
        const spotlight = spotlightRef.current;

        const xToMain = gsap.quickTo(main, "x", { duration: 0.6, ease: "power3" });
        const yToMain = gsap.quickTo(main, "y", { duration: 0.6, ease: "power3" });

        const xToDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power1" });
        const yToDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power1" });

        const xToSpot = gsap.quickTo(spotlight, "x", { duration: 0.4, ease: "power2" });
        const yToSpot = gsap.quickTo(spotlight, "y", { duration: 0.4, ease: "power2" });

        const moveCursor = (e: MouseEvent) => {
            xToMain(e.clientX);
            yToMain(e.clientY);
            xToDot(e.clientX);
            yToDot(e.clientY);
            xToSpot(e.clientX);
            yToSpot(e.clientY);
        };

        const handleHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const cursorType = target.closest('[data-cursor]')?.getAttribute('data-cursor');

            if (cursorType === 'button') {
                gsap.to(main, { scale: 1.5, borderColor: 'rgba(198, 167, 94, 0.8)', duration: 0.3 });
                gsap.to(dot, { scale: 0, opacity: 0, duration: 0.3 });
            } else if (cursorType === 'text') {
                gsap.to(main, { width: '60px', height: '2px', borderRadius: '2px', backgroundColor: 'white', border: 'none', scale: 1, duration: 0.3 });
                gsap.to(dot, { opacity: 0, duration: 0.3 });
            } else if (cursorType === 'view') {
                gsap.to(main, { scale: 3, backgroundColor: 'white', border: 'none', duration: 0.3 });
                gsap.to(dot, { opacity: 0, duration: 0.3 });
                gsap.to(spotlight, { scale: 1, opacity: 0.2, duration: 0.5 });
            } else {
                gsap.to(main, { scale: 1, backgroundColor: 'transparent', border: '1px solid white', borderRadius: '50%', width: '40px', height: '40px', duration: 0.3 });
                gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3 });
                gsap.to(spotlight, { scale: 0, opacity: 0, duration: 0.5 });
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleHover);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleHover);
        };
    }, []);

    return (
        <>
            <div
                ref={mainRef}
                className="fixed top-0 left-0 w-10 h-10 border border-white rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            />
            <div
                ref={dotRef}
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[10001] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            />
            {/* Spotlight Effect */}
            <div
                ref={spotlightRef}
                className="fixed top-0 left-0 w-[400px] h-[400px] bg-white rounded-full pointer-events-none z-[9999] blur-[150px] -translate-x-1/2 -translate-y-1/2 opacity-0 pointer-events-none"
            />
        </>
    );
};
