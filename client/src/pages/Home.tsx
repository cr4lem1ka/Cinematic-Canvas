import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FeatureShowcase from "@/components/sections/FeatureShowcase";
import ImmersiveVideo from "@/components/sections/ImmersiveVideo";
import BentoGrid from "@/components/sections/BentoGrid";
import Testimonials from "@/components/sections/Testimonials";
import Stats from "@/components/sections/Stats";
import CallToAction from "@/components/sections/CallToAction";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  // Custom Cursor Logic
  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground cursor-none">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/50 pointer-events-none z-[100] hidden md:block mix-blend-difference"
        animate={{
          x: cursorPosition.x - 16,
          y: cursorPosition.y - 16,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none z-[100] hidden md:block mix-blend-difference"
        animate={{
          x: cursorPosition.x - 4,
          y: cursorPosition.y - 4,
        }}
        transition={{ type: "spring", stiffness: 1500, damping: 50 }}
      />

      {/* Ambient Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <FeatureShowcase />
        <ImmersiveVideo />
        <BentoGrid />
        <Stats />
        <Testimonials />
        <CallToAction />
      </main>

      <Footer />
    </div>
  );
}
