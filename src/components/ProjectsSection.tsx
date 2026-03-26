import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Plateforme e-commerce complète avec panier, paiement Stripe et tableau de bord admin.",
    tags: ["React", "Node.js", "Stripe", "PostgreSQL"],
    image: project1,
  },
  {
    title: "Portfolio Créatif",
    description: "Site portfolio minimaliste avec animations fluides et design éditorial.",
    tags: ["TypeScripte", "Framer Motion", "Tailwind"],
    image: project2,
  },
  {
    title: "Fitness Tracker",
    description: "Application mobile de suivi fitness avec visualisations de données en temps réel.",
    tags: ["React Native", "Firebase", "D3.js"],
    image: project3,
  },
  {
    title: "SaaS Analytics",
    description: "Dashboard analytique SaaS avec métriques en temps réel et rapports personnalisés.",
    tags: ["TypeScript", "GraphQL", "AWS"],
    image: project4,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4"
        >
          Projets
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-display text-3xl md:text-5xl font-bold mb-16"
        >
          Travaux <span className="text-gradient">sélectionnés</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
              className="group border border-border rounded-xl overflow-hidden bg-card hover:border-primary/30 transition-colors duration-500"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-xl font-semibold">{project.title}</h3>
                  <div className="flex gap-2">
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <Github size={18} />
                    </button>
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-muted-foreground font-body text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-body px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
