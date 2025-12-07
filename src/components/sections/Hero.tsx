"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <SectionWrapper id="hero" className="flex items-center justify-center h-screen">
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1 flex justify-center"
                    >
                        <div className="relative group">
                            {/* Animated gradient border */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse"></div>

                            {/* Image container with glassmorphism */}
                            <div className="relative bg-black/40 backdrop-blur-xl rounded-full p-2 border border-white/10">
                                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden">
                                    <Image
                                        src="/images/profile.jpg"
                                        alt="Gourav Dange"
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                    {/* Overlay gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                                </div>
                            </div>

                            {/* Floating badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="absolute -bottom-4 -right-4 bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-full text-sm font-bold shadow-lg"
                            >
                                Available for Work
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Text Content */}
                    <div className="order-1 lg:order-2 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-outfit mb-4 tracking-tight">
                                <span className="text-white">Gourav</span>{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                    Dange
                                </span>
                            </h1>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h2 className="text-lg md:text-xl text-gray-400 mb-6 font-light tracking-wide">
                                Cybersecurity • Full-Stack Development • Robotics & Embedded Systems
                            </h2>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-gray-300 mb-10 text-base md:text-lg leading-relaxed"
                        >
                            Building secure systems, intelligent machines, and innovative tools that
                            bridge the gap between cybersecurity and modern engineering.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <a
                                href="#projects"
                                className="group relative px-8 py-3 rounded-full bg-primary/10 border border-primary/50 text-primary hover:bg-primary/20 transition-all duration-300 flex items-center gap-2 justify-center"
                            >
                                View Projects
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>

                            <a
                                href="/resume.pdf"
                                className="group relative px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-300 flex items-center gap-2 justify-center"
                            >
                                Download Resume
                                <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
