import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import avatar1 from "@assets/generated_images/tech_professional_portrait_woman.png";
import avatar2 from "@assets/generated_images/creative_director_portrait_man.png";

const testimonials = [
  {
    quote: "The visual fidelity is simply unmatched. It feels less like a tool and more like an extension of my creative mind.",
    author: "Elena R.",
    role: "Product Designer",
    avatar: avatar1
  },
  {
    quote: "I've never seen a platform handle complex data with such elegance. Pure cinematic excellence.",
    author: "Marcus C.",
    role: "Creative Director",
    avatar: avatar2
  },
  {
    quote: "A masterpiece of engineering and design. It transformed how we present our brand to the world.",
    author: "Sarah L.",
    role: "Founder",
    avatar: avatar1 // Reusing for demo
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 overflow-hidden bg-black/50">
      <div className="container mx-auto px-6 mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
          Voices of <span className="text-accent">Innovation</span>
        </h2>
      </div>

      <div className="relative w-full">
        <div className="flex gap-8 px-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide no-scrollbar">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="min-w-[85vw] md:min-w-[500px] snap-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-3xl p-10 h-full flex flex-col justify-between relative group">
                <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-primary/20 transition-colors" />
                
                <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light mb-8">
                  "{t.quote}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                    <img src={t.avatar} alt={t.author} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-white">{t.author}</div>
                    <div className="text-sm text-primary">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
