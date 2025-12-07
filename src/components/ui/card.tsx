import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
}

export function Card({ children, className, title }: CardProps) {
    return (
        <div
            className={cn(
                "glass-panel rounded-xl p-6 transition-all duration-300 hover:neon-border hover:translate-y-[-5px]",
                className
            )}
        >
            {title && (
                <h3 className="text-xl font-bold mb-4 font-outfit text-primary">
                    {title}
                </h3>
            )}
            {children}
        </div>
    );
}
