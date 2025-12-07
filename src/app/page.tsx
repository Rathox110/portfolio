import Scene from "@/components/canvas/Scene";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
    return (
        <main className="relative w-full min-h-screen">
            {/* 3D Background Scene */}
            <Scene />

            {/* Content Sections */}
            <div className="relative z-10">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Achievements />
                <Education />
                <Contact />

                <footer className="py-8 text-center text-gray-500 text-sm bg-black/50 backdrop-blur-sm">
                    <p>© {new Date().getFullYear()} Gourav Dange. All rights reserved.</p>
                </footer>
            </div>
        </main>
    );
}
