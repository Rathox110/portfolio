"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motion } from "framer-motion";

const skills = {
    cybersecurity: [
        "SIEM Platforms", "EDR/XDR Solutions", "Vulnerability Scanners", "Packet Analyzers",
        "Burp Suite", "Nmap", "Metasploit Framework", "OWASP Top 10",
        "Web App Exploitation", "Scripting Exploits", "Hashing & Cryptography",
        "Threat Hunting", "Incident Response", "Log Analysis", "Malware Analysis",
        "Digital Forensics", "Python for Cyber", "Bash Scripting", "SQL Exploitation"
    ],
    development: [
        "Python", "JavaScript", "Flutter", "HTML/CSS", "React", "REST APIs / FastAPI",
        "Full-Stack Dev", "SQL/MySQL", "Automation Scripts", "Git & Version Control"
    ],
    robotics: [
        "Embedded C", "ESP32 Development", "PCA9685", "Servo Control", "Sensor Integration",
        "IoT Systems", "OpenCV", "MediaPipe", "Machine Learning", "Quadruped Locomotion"
    ]
};

export function Skills() {
    return (
        <SectionWrapper id="skills" className="py-20 bg-black/20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-16 text-center">
                    Technical <span className="text-secondary">Arsenal</span>
                </h2>

                <div className="space-y-16">
                    {/* Cybersecurity Skills */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-primary border-l-4 border-primary pl-4">
                            Cybersecurity & Offensive Security
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            {skills.cybersecurity.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-sm md:text-base text-primary shadow-[0_0_10px_rgba(0,240,255,0.1)] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all cursor-default backdrop-blur-sm"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Development Skills */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-secondary border-l-4 border-secondary pl-4">
                            Software Engineering & Development
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            {skills.development.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-lg text-sm md:text-base text-secondary shadow-[0_0_10px_rgba(112,0,255,0.1)] hover:shadow-[0_0_20px_rgba(112,0,255,0.3)] transition-all cursor-default backdrop-blur-sm"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Robotics Skills */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-green-400 border-l-4 border-green-400 pl-4">
                            Robotics, Embedded & IoT
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            {skills.robotics.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="px-4 py-2 bg-green-400/10 border border-green-400/30 rounded-lg text-sm md:text-base text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.1)] hover:shadow-[0_0_20px_rgba(74,222,128,0.3)] transition-all cursor-default backdrop-blur-sm"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
