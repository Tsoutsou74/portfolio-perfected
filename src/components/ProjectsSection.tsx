import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Star } from "lucide-react";
import githubProjects from "@/data/github-projects.json";

type GithubProject = {
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
};

const projects = (githubProjects as GithubProject[]).map((repo) => ({
  title: repo.name,
  description: repo.description || "Projet disponible sur GitHub.",
  tags: repo.language ? [repo.language] : [],
  stars: repo.stars,
  url: repo.url,
  image: `https://opengraph.githubassets.com/1/${repo.url.replace("https://github.com/", "")}`,
}));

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
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
              className="group block border border-border rounded-xl overflow-hidden bg-card hover:border-primary/30 transition-colors duration-500"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-xl font-semibold">{project.title}</h3>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    {project.stars > 0 && (
                      <span className="flex items-center gap-1 text-sm">
                        <Star size={16} /> {project.stars}
                      </span>
                    )}
                    <Github size={18} className="group-hover:text-primary transition-colors" />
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
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
