import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// GSAP Configuration
export const gsapConfig = {
    ease: {
        smooth: 'power2.out',
        elastic: 'elastic.out(1, 0.5)',
        bounce: 'back.out(1.7)',
    },
    duration: {
        fast: 0.3,
        normal: 0.6,
        slow: 1.2,
    },
};

// Optimized ScrollTrigger defaults for better performance
ScrollTrigger.defaults({
    toggleActions: 'play none none none', // Simpler toggle actions
    start: 'top 85%', // Start animations slightly later
    end: 'bottom 15%',
    markers: false,
});

export { gsap, ScrollTrigger };
