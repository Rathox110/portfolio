"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { MouseEvent } from "react";

const projects = [
    {
        title: "HexHunt",
        subtitle: "Cybersecurity Vulnerability Scanner",
        description: "Comprehensive web vulnerability scanner identifying SQL Injection, XSS, and insecure configurations. Automates scanning and report generation.",
        tech: ["Flutter", "Python", "FastAPI", "Networking"],
        role: "Lead Developer",
        link: "#",
        github: "https://github.com/Rathox110",
        color: "from-blue-500 to-cyan-500"
    },
    {
        title: "Rexa",
        subtitle: "Reverse Engineering Automation Toolkit",
        description: "GUI-based reverse engineering assistant automating static/dynamic analysis. Extracts metadata, visualizes control flow, and generates forensic reports.",
        tech: ["Python", "PyQt/Flutter", "Bash", "RE Utilities"],
        role: "Creator",
        link: "#",
        github: "https://github.com/Rathox110",
        color: "from-purple-500 to-pink-500"
    },
    {
        title: "Gesture-Controlled Arm",
        subtitle: "Computer Vision Robotics",
        description: "Robotic arm controlled via hand gestures using OpenCV & MediaPipe. ESP32 replicates motion in real-time.",
        tech: ["Python", "OpenCV", "MediaPipe", "ESP32", "Embedded C"],
        role: "Engineer",
        link: "#",
        github: "https://github.com/Rathox110",
        color: "from-green-500 to-emerald-500"
    },
    {
        title: "NOITA",
        subtitle: "Compact Quadruped Robot Dog",
        description: "Mini quadruped robot with 8-servo locomotion using PCA9685 & ESP32. Features inverse kinematics for stable stepping.",
        tech: ["ESP32", "PCA9685", "Servos", "C++", "Python"],
        role: "Robotics Engineer",
        link: "#",
        github: "https://github.com/Rathox110",
        color: "from-orange-500 to-red-500"
    }
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        x.set(clientX - left - width / 2);
        y.set(clientY - top - height / 2);
    }

    const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
    const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

    return (
        <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={onMouseMove}
            onMouseLeave={() => {
                x.set(0);
                y.set(0);
            }}
            className="relative h-full min-h-[400px] w-full rounded-xl bg-white/5 border border-white/10 p-8 backdrop-blur-md transition-colors hover:bg-white/10 group"
        >
            <div style={{ transform: "translateZ(50px)" }} className="relative z-10 h-full flex flex-col">
                <div className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${project.color} opacity-20 blur-2xl rounded-full group-hover:opacity-40 transition-opacity`} />

                <h3 className="text-3xl font-bold mb-2 font-outfit">{project.title}</h3>
                <p className={`text-sm font-semibold mb-4 bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                    {project.subtitle}
                </p>

                <p className="text-gray-300 mb-6 flex-grow leading-relaxed">
                    {project.description}
                </p>

                <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                            <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-400">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex gap-4 mt-auto">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium hover:text-white text-gray-400 transition-colors"
                    >
                        <Github className="w-4 h-4" />
                        GitHub
                    </a>
                    <a
                        href={project.link}
                        className="flex items-center gap-2 text-sm font-medium hover:text-white text-gray-400 transition-colors"
                    >
                        <ExternalLink className="w-4 h-4" />
                        Details
                    </a>
                </div>
            </div>
        </motion.div>
    );
}

export function Projects() {
    return (
        <SectionWrapper id="projects" className="py-20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-16 text-center">
                    Featured <span className="text-primary">Projects</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
