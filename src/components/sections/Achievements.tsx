"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";

const achievements = [
    {
        title: "1st Prize — Science Exhibition",
        event: "SVCE",
        description: "For Gesture-Controlled Robotic Arm project.",
        icon: Trophy,
        color: "text-yellow-400"
    },
    {
        title: "Top 10 Finalist — INOTHON",
        event: "SKITM Hackathon",
        description: "Recognized for HexHunt vulnerability scanner.",
        icon: Award,
        color: "text-blue-400"
    },
    {
        title: "3rd Prize — Robo Race",
        event: "SGSITS",
        description: "Competitive robotics racing event.",
        icon: Trophy,
        color: "text-orange-400"
    },
    {
        title: "Organizer — TechFlare Tech Fest",
        event: "SVCE",
        description: "Led organization of technical events and workshops.",
        icon: Award,
        color: "text-purple-400"
    }
];

export function Achievements() {
    return (
        <SectionWrapper id="achievements" className="py-20 bg-black/20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-16 text-center">
                    Achievements & <span className="text-primary">Recognition</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <div className={`p-3 rounded-full bg-white/5 ${item.color}`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                                <p className="text-primary text-sm mb-2">{item.event}</p>
                                <p className="text-gray-400 text-sm">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
