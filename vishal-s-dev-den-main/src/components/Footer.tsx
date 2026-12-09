import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const socialLinks = [
  { icon: <Github size={18} />, href: "https://github.com/NULLPOINTERCODER", label: "GitHub" },
  { icon: <Linkedin size={18} />, href: "https://www.linkedin.com/in/vishal-choudhary-45a931344/", label: "LinkedIn" },
  { icon: <Code2 size={18} />, href: "https://leetcode.com/u/vishal_patel1/", label: "LeetCode" },
  { icon: <Mail size={18} />, href: "mailto:vpatel914235@gmail.com", label: "Email" },
];

const Footer = () => {
  return (
    <footer className="py-10 border-t border-border/60 bg-background/40 backdrop-blur-md">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-6xl">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold gradient-text">Vishal Choudhary</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            AI/ML Engineer | Generative AI Developer | Backend & Full-Stack Software Engineer
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              aria-label={link.label}
              className="p-2 rounded-full bg-card border border-border hover:border-primary/50 hover:text-primary transition-all"
            >
              {link.icon}
            </a>
          ))}
        </div>

        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} Vishal Choudhary. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
