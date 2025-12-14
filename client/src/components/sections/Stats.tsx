import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "99%", label: "Uptime" },
  { value: "50M+", label: "Users" },
  { value: "150+", label: "Countries" },
  { value: "0.2s", label: "Latency" },
];

function Counter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-6xl md:text-7xl font-display font-bold text-white mb-2"
      >
        {value}
      </motion.div>
      <div className="text-muted-foreground uppercase tracking-widest text-sm font-medium">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="py-32 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((s, i) => (
            <Counter key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
