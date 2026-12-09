import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Terminal, CheckCircle2, Calendar, Info } from "lucide-react";

const responsibilities = [
  "Designed and developed AI/ML and full-stack applications.",
  "Implemented machine learning models and recommendation systems.",
  "Built GenAI applications using RAG, LLMs, and vector databases.",
  "Developed backend APIs and integrated external AI services.",
  "Practiced software engineering and DSA through personal projects and coding challenges.",
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/25 mb-5 mx-auto">
            <Terminal size={28} className="text-primary" />
          </div>
          <h2 className="section-title">Experience</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hands-on engineering through independent builds and technical development
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          whileHover={{ y: -4 }}
          className="glass-card p-7 md:p-9 border border-primary/30 relative overflow-hidden hover:shadow-[0_20px_50px_rgba(139,92,246,0.16)] transition-all"
        >
          <div
            className="absolute top-0 left-0 right-0 h-1"
            style={{ background: "linear-gradient(90deg, #8B5CF6, #D946EF, transparent)" }}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold gradient-text">Student Developer</h3>
              <p className="text-base font-medium text-foreground/85 mt-1">
                Independent Projects & Technical Development
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 w-fit">
              <Calendar size={13} />
              2023 – Present
            </span>
          </div>

          <ul className="space-y-3 mb-6">
            {responsibilities.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -15 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 + i * 0.08 }}
                className="flex items-start gap-3 text-sm md:text-base text-foreground/85"
              >
                <CheckCircle2 size={17} className="text-primary mt-0.5 shrink-0" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-muted-foreground">
            <Info size={15} className="text-secondary mt-0.5 shrink-0" />
            <span>
              Academic and independent project experience; not formal employment or internship
              experience.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
