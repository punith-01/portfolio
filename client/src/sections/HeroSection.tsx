import { useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { FloatingShapes } from '../components/3d/FloatingShapes';
import { ScrollCamera } from '../components/3d/ScrollCamera';
import { ScrollIndicator } from '../components/ui/ScrollIndicator';
import portfolioData from '../config/portfolioData';

export function HeroSection() {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate title letters with stagger
            if (titleRef.current) {
                const letters = titleRef.current.textContent?.split('') || [];
                titleRef.current.innerHTML = letters
                    .map((letter) => `<span class="inline-block">${letter === ' ' ? '&nbsp;' : letter}</span>`)
                    .join('');

                gsap.from(titleRef.current.children, {
                    opacity: 0,
                    y: 100,
                    rotationX: -90,
                    stagger: 0.02,
                    duration: 1,
                    ease: 'back.out(1.7)',
                    delay: 0.3,
                });
            }

            // Animate subtitle
            if (subtitleRef.current) {
                gsap.from(subtitleRef.current, {
                    opacity: 0,
                    y: 50,
                    duration: 1,
                    ease: 'power2.out',
                    delay: 1,
                });
            }

            // Animate badge
            if (badgeRef.current) {
                gsap.from(badgeRef.current, {
                    opacity: 0,
                    scale: 0,
                    duration: 0.8,
                    ease: 'back.out(1.7)',
                    delay: 0.5,
                });
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden bg-[#0a0a0a]">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                    <Suspense fallback={null}>
                        <ScrollCamera />
                        <FloatingShapes />
                    </Suspense>
                </Canvas>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a] z-10" />

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center px-4">
                {/* Badge */}
                <motion.div
                    ref={badgeRef}
                    className="mb-8 px-6 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm"
                >
                    <span className="text-sm text-purple-300 font-medium tracking-wider">
                        {portfolioData.personal.title}
                    </span>
                </motion.div>

                {/* Main Title */}
                <h1
                    ref={titleRef}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold text-white text-center mb-6 leading-tight"
                    style={{ perspective: '1000px' }}
                >
                    {portfolioData.personal.name}
                </h1>

                {/* Subtitle */}
                <p
                    ref={subtitleRef}
                    className="text-xl md:text-3xl text-gray-300 text-center max-w-3xl mb-8 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent font-semibold"
                >
                    {portfolioData.personal.subtitle}
                </p>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="text-gray-400 text-lg md:text-xl text-center max-w-2xl"
                >
                    {portfolioData.personal.tagline}
                </motion.p>

                {/* Scroll Indicator */}
                <ScrollIndicator />
            </div>
        </section>
    );
}
