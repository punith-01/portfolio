import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Copy, Check } from 'lucide-react';
import portfolioData from '../config/portfolioData';

export function ContactSection() {
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [copiedPhone, setCopiedPhone] = useState(false);

    const copyToClipboard = (text: string, type: 'email' | 'phone') => {
        navigator.clipboard.writeText(text);
        if (type === 'email') {
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 2000);
        } else {
            setCopiedPhone(true);
            setTimeout(() => setCopiedPhone(false), 2000);
        }
    };

    return (
        <section
            id="contact"
            className="min-h-screen bg-[#0a0a0a] py-32 px-4 relative overflow-hidden flex items-center justify-center"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-purple-950/10 to-[#0a0a0a] pointer-events-none" />

            {/* Radial gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10 text-center">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        Let's <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Connect</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Have a project in mind or just want to chat? Feel free to reach out!
                    </p>
                </motion.div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {/* Email */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm group hover:border-purple-500/50 transition-all"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-xl bg-purple-500/20">
                                    <Mail className="w-6 h-6 text-purple-400" />
                                </div>
                                <div className="text-left">
                                    <p className="text-sm text-gray-400">Email</p>
                                    <a
                                        href={`mailto:${portfolioData.personal.email}`}
                                        className="text-white font-medium hover:text-purple-400 transition-colors"
                                    >
                                        {portfolioData.personal.email}
                                    </a>
                                </div>
                            </div>
                            <button
                                onClick={() => copyToClipboard(portfolioData.personal.email, 'email')}
                                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                {copiedEmail ? (
                                    <Check className="w-5 h-5 text-green-400" />
                                ) : (
                                    <Copy className="w-5 h-5 text-gray-400" />
                                )}
                            </button>
                        </div>
                    </motion.div>

                    {/* Phone */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm group hover:border-pink-500/50 transition-all"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-xl bg-pink-500/20">
                                    <Phone className="w-6 h-6 text-pink-400" />
                                </div>
                                <div className="text-left">
                                    <p className="text-sm text-gray-400">Phone</p>
                                    <p className="text-white font-medium">{portfolioData.personal.phone}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => copyToClipboard(portfolioData.personal.phone, 'phone')}
                                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                {copiedPhone ? (
                                    <Check className="w-5 h-5 text-green-400" />
                                ) : (
                                    <Copy className="w-5 h-5 text-gray-400" />
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Location */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center justify-center gap-2 text-gray-400 mb-12"
                >
                    <MapPin className="w-5 h-5" />
                    <span>{portfolioData.personal.location}</span>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex justify-center gap-6"
                >
                    <a
                        href={portfolioData.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                    >
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all">
                            <Github className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" />
                        </div>
                    </a>

                    <a
                        href={portfolioData.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                    >
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all">
                            <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-blue-400 transition-colors" />
                        </div>
                    </a>

                    <a
                        href={portfolioData.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                    >
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all">
                            <Instagram className="w-6 h-6 text-gray-400 group-hover:text-pink-400 transition-colors" />
                        </div>
                    </a>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-20 text-gray-500 text-sm"
                >
                    <p>© 2026 {portfolioData.personal.name}. Crafted with passion.</p>
                </motion.div>
            </div>
        </section>
    );
}
