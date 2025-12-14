import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#1a1a2e_0%,_#000000_100%)] z-0" />
      <motion.div 
        className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]"
        animate={{ 
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/20 blur-[120px]"
        animate={{ 
          x: [0, -100, 0],
          y: [0, 50, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Floating Shapes */}
      <motion.div style={{ y: y1 }} className="absolute top-20 right-[10%] w-32 h-32 rounded-full border border-white/10 glass hidden lg:block" />
      <motion.div style={{ y: y2 }} className="absolute bottom-40 left-[5%] w-24 h-24 rounded-2xl border border-white/10 glass hidden lg:block rotate-12" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center space-x-2 mb-6"
          >
            <span className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium tracking-wider uppercase">
              The Future of Web
            </span>
          </motion.div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-8 text-white">
            Crafting <br />
            <span className="text-gradient">Digital Dreams</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
            Experience the next generation of web design. Immersive, fluid, and purposefully crafted for impact.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full bg-white text-black hover:bg-white/90 px-8 h-14 text-base font-semibold group">
              Start Building
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 px-8 h-14 text-base">
              <Play className="mr-2 w-4 h-4" /> Watch Demo
            </Button>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl transform rotate-6" />
          <div className="relative glass-card rounded-3xl p-8 border border-white/10 overflow-hidden">
             <div className="absolute top-0 right-0 p-12 bg-primary/20 blur-[80px]" />
             
             <div className="space-y-6">
               <div className="flex justify-between items-center mb-8">
                 <div className="space-y-2">
                   <div className="h-2 w-20 bg-white/20 rounded-full" />
                   <div className="h-2 w-12 bg-white/10 rounded-full" />
                 </div>
                 <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-secondary" />
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                 <div className="h-32 rounded-2xl bg-white/5 border border-white/5 p-4 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                   <div className="absolute bottom-4 left-4 h-2 w-16 bg-primary/50 rounded-full group-hover:w-20 transition-all" />
                 </div>
                 <div className="h-32 rounded-2xl bg-white/5 border border-white/5 p-4 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                   <div className="absolute bottom-4 left-4 h-2 w-16 bg-secondary/50 rounded-full group-hover:w-20 transition-all" />
                 </div>
               </div>
               
               <div className="h-4 w-full bg-white/5 rounded-full mt-4" />
               <div className="h-4 w-2/3 bg-white/5 rounded-full" />
             </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-sm"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}
