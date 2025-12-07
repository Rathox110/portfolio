"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
    return (
        <SectionWrapper id="contact" className="py-20 bg-black/20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto"
            >
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-8 text-center">
                    Get in <span className="text-primary">Touch</span>
                </h2>

                <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
                    I’m always interested in collaborating on cybersecurity tools, robotics innovations, full-stack development projects, or anything that pushes technical boundaries.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
                            <div className="p-3 rounded-full bg-primary/10 text-primary">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Phone</p>
                                <p className="font-mono">+91 8435546374</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
                            <div className="p-3 rounded-full bg-secondary/10 text-secondary">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Email</p>
                                <a href="mailto:gauravdange26@gmail.com" className="font-mono hover:text-primary transition-colors">
                                    gauravdange26@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
                            <div className="p-3 rounded-full bg-green-400/10 text-green-400">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Location</p>
                                <p>Indore, Madhya Pradesh</p>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <a
                                href="https://github.com/Rathox110"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all"
                            >
                                <Github className="w-5 h-5" />
                                <span>GitHub</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/gourav-dange-63aa33304"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg bg-[#0077b5]/20 border border-[#0077b5]/50 text-[#0077b5] hover:bg-[#0077b5]/30 transition-all"
                            >
                                <Linkedin className="w-5 h-5" />
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    {/* Simple Form */}
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full p-4 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full p-4 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <textarea
                                rows={4}
                                placeholder="Your Message"
                                className="w-full p-4 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none transition-colors resize-none"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-bold hover:opacity-90 transition-opacity"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
