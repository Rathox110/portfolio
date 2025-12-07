"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";

export function Education() {
    return (
        <SectionWrapper id="education" className="py-20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-16 text-center">
                    Education
                </h2>

                <div className="max-w-3xl mx-auto space-y-8">
                    {/* B-Tech */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="relative pl-8 border-l-2 border-primary/30"
                    >
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-primary/50 transition-colors">
                            <div className="flex items-center gap-3 mb-2">
                                <GraduationCap className="w-6 h-6 text-primary" />
                                <h3 className="text-xl font-bold">Bachelor of Technology (ECE)</h3>
                            </div>
                            <p className="text-gray-300 mb-1">Swami Vivekanand College of Engineering (SVCE), Indore</p>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>RGPV University</span>
                                <span>2023 – 2027</span>
                            </div>
                            <p className="text-primary text-sm mt-2 font-mono">CGPA: 6.2</p>
                        </div>
                    </motion.div>

                    {/* Higher Secondary */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="relative pl-8 border-l-2 border-secondary/30"
                    >
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary shadow-[0_0_10px_rgba(112,0,255,0.5)]" />
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-secondary/50 transition-colors">
                            <div className="flex items-center gap-3 mb-2">
                                <School className="w-6 h-6 text-secondary" />
                                <h3 className="text-xl font-bold">Higher Secondary (PCM)</h3>
                            </div>
                            <p className="text-gray-300 mb-1">Nutan GOVT. H.S. School</p>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>MP Board</span>
                                <span>2022 – 2023</span>
                            </div>
                            <p className="text-secondary text-sm mt-2 font-mono">Percentage: 60%</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
