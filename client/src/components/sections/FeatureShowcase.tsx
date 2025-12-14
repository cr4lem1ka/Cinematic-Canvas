import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import featureMockup from "@assets/generated_images/futuristic_mobile_dashboard_mockup.png";
import { Check } from "lucide-react";

const features = [
  "Real-time Data Synchronization",
  "Advanced Analytics Dashboard",
  "Seamless API Integration",
  "Enterprise-Grade Security"
];

export default function FeatureShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  return (
    <section id="features" className="py-32 relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Animated Mockup */}
          <motion.div 
            style={{ opacity, scale, x: useTransform(scrollYProgress, [0, 0.5], [-100, 0]) }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-[100px] rounded-full" />
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10 group perspective-1000">
              <motion.img 
                src={featureMockup} 
                alt="App Interface" 
                className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay Glint */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            style={{ x, opacity }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-white">
              Experience the <br />
              <span className="text-gradient">Impossible</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              We've reimagined how you interact with data. Our platform brings cinema-grade visual fidelity to your daily workflow, making every interaction feel significant.
            </p>
            
            <ul className="space-y-6">
              {features.map((feature, i) => (
                <motion.li 
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4"
                >
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-lg text-white/90">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
