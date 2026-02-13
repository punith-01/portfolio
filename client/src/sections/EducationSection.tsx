import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import portfolioData from '../config/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
    const sectionRef = useRef<HTMLElement>(null);

    const educationItems = portfolioData.experience.filter(item => item.type === 'education');

    return (
        <section
            ref={sectionRef}
            id="education"
            className="min-h-screen bg-[#0a0a0a] py-32 px-4 relative overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-blue-950/10 to-[#0a0a0a] pointer-events-none" />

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
                        My <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Education</span>
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto" />
                </motion.div>

                {/* Education Cards */}
                <div className="space-y-8">
                    {educationItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            whileHover={{ scale: 1.02 }}
                            className="p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm hover:border-blue-500/50 transition-all"
                        >
                            <div className="flex items-start gap-6">
                                {/* Icon */}
                                <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex-shrink-0">
                                    <GraduationCap className="w-8 h-8 text-blue-400" />
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    {/* Period */}
                                    <div className="flex items-center gap-2 text-sm text-blue-400 font-semibold mb-3">
                                        <Calendar className="w-4 h-4" />
                                        {item.period}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-3xl font-bold text-white mb-2">
                                        {item.title}
                                    </h3>

                                    {/* Organization */}
                                    <div className="text-xl text-purple-300 font-medium mb-3">
                                        {item.organization}
                                    </div>

                                    {/* Location */}
                                    {item.location && (
                                        <div className="flex items-center gap-2 text-gray-400 mb-4">
                                            <MapPin className="w-4 h-4" />
                                            {item.location}
                                        </div>
                                    )}

                                    {/* Description/CGPA */}
                                    <div className="text-lg text-gray-300">
                                        {item.description}
                                    </div>

                                    {/* Badge */}
                                    <div className="mt-4">
                                        <span className="inline-block px-4 py-2 text-sm rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                            Education
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
