import { Github, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground font-body text-sm">
          © 2026 Portfolio. Tous droits réservés.
        </p>
        <div className="flex items-center gap-4">
          {[Github, Linkedin, Instagram].map((Icon, i) => (
            <a
              key={i}
              href="https://github.com/Tsoutsou74/"
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
