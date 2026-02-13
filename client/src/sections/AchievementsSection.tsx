import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy, Award, Star } from 'lucide-react';
import portfolioData from '../config/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function AchievementsSection() {
    const sectionRef = useRef<HTMLElement>(null);

    const achievementItems = portfolioData.experience.filter(item => item.type === 'achievement');

    return (
        <section
            ref={sectionRef}
            id="achievements"
            className="min-h-screen bg-[#0a0a0a] py-32 px-4 relative overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-yellow-950/10 to-[#0a0a0a] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
                        My <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Achievements</span>
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mx-auto" />
                </motion.div>

                {/* Achievement Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {achievementItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            whileHover={{ scale: 1.05, y: -10 }}
                            className="p-8 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 backdrop-blur-sm hover:border-yellow-500/50 transition-all group"
                        >
                            {/* Trophy Icon */}
                            <div className="flex justify-center mb-6">
                                <div className="p-4 rounded-full bg-gradient-to-br from-yellow-500/30 to-orange-500/30 group-hover:scale-110 transition-transform">
                                    <Trophy className="w-12 h-12 text-yellow-400" />
                                </div>
                            </div>

                            {/* Period */}
                            <div className="text-center text-sm text-yellow-400 font-semibold mb-3">
                                {item.period}
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-white mb-3 text-center">
                                {item.title}
                            </h3>

                            {/* Organization */}
                            <div className="text-center text-orange-300 font-medium mb-4">
                                {item.organization}
                            </div>

                            {/* Description */}
                            <p className="text-gray-300 text-center leading-relaxed">
                                {item.description}
                            </p>

                            {/* Badge */}
                            <div className="mt-6 flex justify-center">
                                <span className="inline-block px-4 py-2 text-sm rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                                    Achievement
                                </span>
                            </div>

                            {/* Decorative stars */}
                            <div className="flex justify-center gap-2 mt-4">
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
