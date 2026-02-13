import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Trophy, Briefcase } from 'lucide-react';
import portfolioData from '../config/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, any> = {
    GraduationCap,
    Trophy,
    Briefcase,
};

export function ExperienceTimeline() {
    const sectionRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate timeline line
            if (lineRef.current) {
                gsap.fromTo(
                    lineRef.current,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top center',
                            end: 'bottom center',
                            scrub: 1,
                        },
                    }
                );
            }

            // Animate timeline items
            const items = sectionRef.current?.querySelectorAll('.timeline-item');
            items?.forEach((item, index) => {
                gsap.from(item, {
                    opacity: 0,
                    x: index % 2 === 0 ? -100 : 100,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="experience"
            className="min-h-screen bg-[#0a0a0a] py-32 px-4 relative overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-green-950/10 to-[#0a0a0a] pointer-events-none" />

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
                        My <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Journey</span>
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto" />
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Center Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2">
                        <div
                            ref={lineRef}
                            className="absolute top-0 left-0 w-full bg-gradient-to-b from-green-500 to-emerald-500 origin-top"
                            style={{ transformOrigin: 'top' }}
                        />
                    </div>

                    {/* Timeline Items */}
                    <div className="space-y-16">
                        {portfolioData.experience.map((item, index) => {
                            const Icon = iconMap[item.icon] || Briefcase;
                            const isLeft = index % 2 === 0;

                            return (
                                <div
                                    key={item.id}
                                    className={`timeline-item flex items-center gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'
                                        }`}
                                >
                                    {/* Content */}
                                    <div className={`w-5/12 ${isLeft ? 'text-right' : 'text-left'}`}>
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm"
                                        >
                                            {/* Period */}
                                            <div className="text-sm text-green-400 font-semibold mb-2">
                                                {item.period}
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-2xl font-bold text-white mb-2">
                                                {item.title}
                                            </h3>

                                            {/* Organization */}
                                            <div className="text-purple-300 font-medium mb-3">
                                                {item.organization}
                                            </div>

                                            {/* Location */}
                                            {item.location && (
                                                <div className="text-gray-400 text-sm mb-3">
                                                    📍 {item.location}
                                                </div>
                                            )}

                                            {/* Description */}
                                            <p className="text-gray-300 leading-relaxed">
                                                {item.description}
                                            </p>

                                            {/* Type Badge */}
                                            <div className="mt-4">
                                                <span
                                                    className={`inline-block px-3 py-1 text-xs rounded-full ${item.type === 'education'
                                                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                                            : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                                                        }`}
                                                >
                                                    {item.type === 'education' ? 'Education' : 'Achievement'}
                                                </span>
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Icon */}
                                    <div className="relative z-10">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center border-4 border-[#0a0a0a]">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>

                                    {/* Spacer */}
                                    <div className="w-5/12" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
