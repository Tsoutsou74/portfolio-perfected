import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4"
        >
          À propos
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-display text-3xl md:text-5xl font-bold mb-12"
        >
          Passionné par le <span className="text-gradient">digital</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              Avec plus de 5 ans d'expérience dans le développement web, je crée des interfaces utilisateur qui allient esthétique et performance. Mon approche se concentre sur l'expérience utilisateur et l'attention aux détails.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Je travaille avec les technologies les plus modernes pour livrer des projets qui dépassent les attentes, du concept à la mise en production.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: "50+", label: "Projets réalisés" },
              { number: "5+", label: "Années d'expérience" },
              { number: "30+", label: "Clients satisfaits" },
              { number: "100%", label: "Engagement" },
            ].map((stat) => (
              <div key={stat.label} className="border border-border rounded-lg p-6 bg-card">
                <p className="font-display text-3xl font-bold text-primary">{stat.number}</p>
                <p className="text-muted-foreground font-body text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
