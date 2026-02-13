import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
    useEffect(() => {
        // Use native scrolling instead of Lenis for better performance
        // CSS smooth-scroll-behavior is enabled in index.css

        // Configure ScrollTrigger for optimal performance
        ScrollTrigger.config({
            limitCallbacks: true,
            syncInterval: 150, // Reduce update frequency
        });

        // Refresh ScrollTrigger on resize
        const handleResize = () => {
            ScrollTrigger.refresh();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
}
