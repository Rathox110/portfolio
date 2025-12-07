"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Code, Cpu, Shield, Terminal } from "lucide-react";

export function About() {
    return (
        <SectionWrapper id="about" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                        <p>
                            I am a tech-driven B-Tech student specializing in{" "}
                            <span className="text-white font-semibold">Cybersecurity</span>,{" "}
                            <span className="text-white font-semibold">Full-Stack Development</span>, and{" "}
                            <span className="text-white font-semibold">Robotics</span>. With hands-on experience in building intelligent systems—from web vulnerability scanners to real-time gesture-controlled robotic arms—I focus on creating secure, scalable, and practical engineering solutions.
                        </p>
                        <p>
                            I work extensively with Python, Embedded C, Flutter, FastAPI, OpenCV, and ESP32-based robotics. I am passionate about security research, reverse engineering, and the development of automation tools that assist ethical hackers and engineers.
                        </p>
                        <p>
                            I aim to grow as a Cybersecurity Engineer, contributing to advanced security tooling, network defense solutions, and AI-assisted automation for the future.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Card className="flex flex-col items-center justify-center p-8 text-center gap-4">
                            <Shield className="w-10 h-10 text-primary" />
                            <span className="font-bold">Cybersecurity</span>
                        </Card>
                        <Card className="flex flex-col items-center justify-center p-8 text-center gap-4">
                            <Code className="w-10 h-10 text-secondary" />
                            <span className="font-bold">Full-Stack</span>
                        </Card>
                        <Card className="flex flex-col items-center justify-center p-8 text-center gap-4">
                            <Cpu className="w-10 h-10 text-green-400" />
                            <span className="font-bold">Robotics</span>
                        </Card>
                        <Card className="flex flex-col items-center justify-center p-8 text-center gap-4">
                            <Terminal className="w-10 h-10 text-pink-500" />
                            <span className="font-bold">IoT</span>
                        </Card>
                    </div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
