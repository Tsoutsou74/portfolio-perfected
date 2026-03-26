import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Server, Smartphone, Database, Globe } from "lucide-react";

const skills = [
  { icon: Code2, title: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Bootstrap CSS", "Angular", "HTML5"] },
  { icon: Server, title: "Backend", items: [ "Python", "PHP (SYMFONY, LARAVEL)", "JavaScript","JAVA(SPRING BOOT, SPRING AI, SPRING CLOUD)"] },
  { icon: Database, title: "Base de données", items: ["PostgreSQL", "MongoDB", "Firebase", "MySQL", "SQLite"] },
  { icon: Palette, title: "Design", items: ["Figma", "UI/UX", "Design System", "Prototypage"] },
  // { icon: Smartphone, title: "Mobile", items: ["React Native", "PWA", "Responsive", "iOS/Android"] },
  { icon: Globe, title: "DevOps", items: ["Docker", "AWS", "CI/CD", "Git"] },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4"
        >
          Compétences
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-display text-3xl md:text-5xl font-bold mb-16"
        >
          Mon <span className="text-gradient">expertise</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="border border-border rounded-xl p-6 bg-card hover:border-primary/30 transition-colors duration-500 group"
            >
              <skill.icon className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300" size={28} />
              <h3 className="font-display text-lg font-semibold mb-3">{skill.title}</h3>
              <ul className="space-y-1.5">
                {skill.items.map((item) => (
                  <li key={item} className="text-muted-foreground font-body text-sm">{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
