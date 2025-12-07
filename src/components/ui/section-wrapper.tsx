import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionWrapperProps {
    children: ReactNode;
    id?: string;
    className?: string;
}

export function SectionWrapper({ children, id, className }: SectionWrapperProps) {
    return (
        <section
            id={id}
            className={cn(
                "min-h-screen w-full flex flex-col justify-center px-6 md:px-20 py-20 relative z-10",
                className
            )}
        >
            <div className="max-w-7xl mx-auto w-full">{children}</div>
        </section>
    );
}
