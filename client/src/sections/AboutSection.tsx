import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar, Globe, Heart } from 'lucide-react';
import portfolioData from '../config/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const bioRef = useRef<HTMLParagraphElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate bio text line by line
            if (bioRef.current) {
                const lines = bioRef.current.textContent?.split('. ') || [];
                bioRef.current.innerHTML = lines
                    .map((line, i) => `<span class="block opacity-0">${line}${i < lines.length - 1 ? '.' : ''}</span>`)
                    .join('');

                gsap.to(bioRef.current.children, {
                    opacity: 1,
                    y: 0,
                    stagger: 0.2,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: bioRef.current,
                        start: 'top 80%',
                    },
                });
            }

            // Animate stats
            if (statsRef.current) {
                gsap.from(statsRef.current.children, {
                    opacity: 0,
                    y: 50,
                    scale: 0.8,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: statsRef.current,
                        start: 'top 80%',
                    },
                });

                // Animate stat numbers
                portfolioData.stats.forEach((stat, index) => {
                    const element = statsRef.current?.children[index]?.querySelector('.stat-value');
                    if (element) {
                        gsap.from(element, {
                            textContent: 0,
                            duration: 2,
                            ease: 'power1.out',
                            snap: { textContent: 1 },
                            scrollTrigger: {
                                trigger: element,
                                start: 'top 80%',
                            },
                        });
                    }
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="about"
            className="min-h-screen bg-[#0a0a0a] py-32 px-4 relative overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-purple-950/10 to-[#0a0a0a] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
                        About <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Me</span>
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                </motion.div>

                {/* Bio */}
                <div className="mb-20">
                    <p
                        ref={bioRef}
                        className="text-xl md:text-2xl text-gray-300 leading-relaxed space-y-4"
                    >
                        {portfolioData.personal.bio}
                    </p>
                </div>

                {/* Personal Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                    >
                        <MapPin className="w-6 h-6 text-purple-400" />
                        <div>
                            <p className="text-sm text-gray-400">Location</p>
                            <p className="text-white font-medium">{portfolioData.personal.location}</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                    >
                        <Calendar className="w-6 h-6 text-pink-400" />
                        <div>
                            <p className="text-sm text-gray-400">Date of Birth</p>
                            <p className="text-white font-medium">{portfolioData.personal.dob}</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                    >
                        <Globe className="w-6 h-6 text-blue-400" />
                        <div>
                            <p className="text-sm text-gray-400">Languages</p>
                            <p className="text-white font-medium">{portfolioData.personal.languages.join(', ')}</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                    >
                        <Heart className="w-6 h-6 text-red-400" />
                        <div>
                            <p className="text-sm text-gray-400">Interests</p>
                            <p className="text-white font-medium">{portfolioData.interests.map(i => i.name).join(', ')}</p>
                        </div>
                    </motion.div>
                </div>

                {/* Stats */}
                <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {portfolioData.stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 backdrop-blur-sm"
                        >
                            <div className="stat-value text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                                {stat.value}+
                            </div>
                            <div className="text-gray-400 text-lg">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
