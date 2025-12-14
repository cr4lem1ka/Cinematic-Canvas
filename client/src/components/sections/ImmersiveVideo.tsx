import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ImmersiveVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.8, 1.2, 1.5]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);
  const blur = useTransform(scrollYProgress, [0.5, 0.9], [0, 10]);

  return (
    <section id="video" ref={containerRef} className="h-[150vh] relative flex items-center justify-center overflow-hidden">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Simulated Video Background with Animated Gradient */}
        <div className="absolute inset-0 bg-black">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-black animate-gradient bg-[length:400%_400%]" />
          <motion.div 
            style={{ filter: useTransform(blur, (v) => `blur(${v}px)`) }}
            className="absolute inset-0 opacity-60"
          >
             {/* Aurora Effect */}
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(76,29,149,0.5),transparent_70%)] animate-pulse" />
             <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_80%,rgba(6,182,212,0.3),transparent_60%)] animate-pulse delay-1000" />
          </motion.div>
        </div>

        <motion.div 
          style={{ scale, opacity }}
          className="relative z-10 text-center px-6"
        >
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 tracking-tighter">
            IMMERSIVE
          </h2>
          <p className="mt-4 text-xl md:text-2xl text-white/80 font-light tracking-widest uppercase">
            Beyond Reality
          </p>
        </motion.div>
      </div>
    </section>
  );
}
