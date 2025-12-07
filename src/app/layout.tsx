import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Gourav Dange | Cybersecurity & Robotics Portfolio",
    description: "Portfolio of Gourav Dange - Cybersecurity Researcher, Full-Stack Developer, and Robotics Engineer.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={`${inter.variable} ${outfit.variable} font-sans bg-dark text-white antialiased`}>
                {children}
            </body>
        </html>
    );
}
