import { motion } from "framer-motion";
import { ArrowUpRight, Cloud, Lock, Zap, BarChart, Globe, Layers } from "lucide-react";
import abstractShape from "@assets/generated_images/abstract_glass_geometric_shape.png";
import sphereShape from "@assets/generated_images/iridescent_floating_sphere.png";

const cards = [
  {
    title: "Global Scale",
    description: "Deploy worldwide with a single click.",
    icon: Globe,
    colSpan: "md:col-span-2",
    bg: "bg-gradient-to-br from-primary/10 to-transparent",
    image: null
  },
  {
    title: "Secure Core",
    description: "Bank-grade encryption by default.",
    icon: Lock,
    colSpan: "md:col-span-1",
    bg: "bg-card",
    image: abstractShape
  },
  {
    title: "Instant Analytics",
    description: "Real-time insights powered by AI.",
    icon: BarChart,
    colSpan: "md:col-span-1",
    bg: "bg-card",
    image: null
  },
  {
    title: "Infinite Layers",
    description: "Build complex systems with ease.",
    icon: Layers,
    colSpan: "md:col-span-2",
    bg: "bg-gradient-to-br from-secondary/10 to-transparent",
    image: sphereShape
  },
];

export default function BentoGrid() {
  return (
    <section id="bento" className="py-32 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
          Structured for <span className="text-secondary">Speed</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Every component is optimized for maximum performance and visual impact.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`group relative rounded-3xl border border-white/10 overflow-hidden ${card.colSpan} ${card.bg} hover:border-white/20 transition-colors duration-500`}
          >
            <div className="absolute inset-0 bg-noise opacity-[0.03]" />
            
            <div className="relative h-full p-8 flex flex-col justify-between z-10">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5">
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-white/60">{card.description}</p>
              </div>
            </div>

            {/* Hover Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Image Background if available */}
            {card.image && (
              <motion.img 
                src={card.image} 
                alt="Abstract Art"
                className="absolute right-[-20%] bottom-[-20%] w-[80%] h-[80%] object-contain opacity-50 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700 ease-out"
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
