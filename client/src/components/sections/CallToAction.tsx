import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, MessageSquare } from "lucide-react";
import { useState } from "react";
import ContactForm from "./ContactForm";

export default function CallToAction() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <section className="py-40 relative overflow-hidden flex items-center justify-center">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-black to-accent/20 animate-gradient" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,#0a0a0a_100%)]" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 tracking-tight">
              Ready to <span className="text-gradient">Transcend?</span>
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
              Join thousands of creators who are already building the future. Your journey begins now.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                data-testid="button-start-trial"
                size="lg" 
                className="h-16 px-10 text-lg rounded-full bg-white text-black hover:bg-white/90 shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] transition-all hover:scale-105"
              >
                <Sparkles className="mr-2 w-5 h-5" />
                Start Your Free Trial
              </Button>
              
              <Button 
                data-testid="button-contact-us"
                size="lg" 
                variant="outline"
                onClick={() => setIsContactOpen(true)}
                className="h-16 px-10 text-lg rounded-full border-white/20 text-white hover:bg-white/10 transition-all hover:scale-105"
              >
                <MessageSquare className="mr-2 w-5 h-5" />
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
