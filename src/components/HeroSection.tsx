import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-6"
      >
        Développeur & Designer
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-center leading-tight"
      >
        Créateur
        <br />
        <span className="text-gradient">d'expériences</span>
        <br />
        numériques
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mt-8 text-muted-foreground font-body text-lg md:text-xl text-center max-w-xl"
      >
        Je conçois et développe des applications web modernes, performantes et élégantes.
      </motion.p>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-12 flex items-center gap-2 text-primary font-body text-sm hover:gap-3 transition-all duration-300"
      >
        Voir mes projets <ArrowDown size={16} />
      </motion.a>
    </section>
  );
};

export default HeroSection;
