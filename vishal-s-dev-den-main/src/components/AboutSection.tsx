import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  MapPin,
  Code2,
  Cpu,
  Globe,
  Sparkles,
  Target,
  Heart,
  Zap,
  Layers,
} from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: <GraduationCap size={22} />,
      label: "Current CGPA",
      value: "8.38/10",
      sub: "Parul University",
      color: "text-primary",
      bg: "bg-primary/10",
      border: "border-primary/20",
    },
    {
      icon: <Code2 size={22} />,
      label: "LeetCode Solved",
      value: "620+",
      sub: "DSA & Algorithms",
      color: "text-secondary",
      bg: "bg-secondary/10",
      border: "border-secondary/20",
    },
    {
      icon: <Layers size={22} />,
      label: "Featured Projects",
      value: "6+",
      sub: "AI, GenAI & Web",
      color: "text-pink-400",
      bg: "bg-pink-400/10",
      border: "border-pink-400/20",
    },
    {
      icon: <MapPin size={22} />,
      label: "Location",
      value: "Vadodara",
      sub: "Gujarat, India",
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
    },
  ];

  const highlights = [
    { icon: <Sparkles size={16} />, text: "Generative AI, LLMs & RAG" },
    { icon: <Cpu size={16} />, text: "Machine Learning & AI Agents" },
    { icon: <Globe size={16} />, text: "Backend & Full-Stack Engineering" },
    { icon: <Code2 size={16} />, text: "620+ LeetCode DSA" },
  ];

  const strengths = [
    "Quick learner and curious problem solver",
    "Strong interest in practical implementation",
    "Team collaboration and leadership",
    "Adaptability to new tools and technologies",
    "Consistent DSA practice",
  ];

  const interests = [
    "Generative AI and AI Agents",
    "Machine Learning and Deep Learning",
    "LLM application development",
    "Backend engineering and system design",
    "Full-stack product development",
    "Exploring MCP and emerging AI technologies",
  ];

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">About Me</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            AI/ML Engineer, Generative AI Developer & Backend-focused CSE Undergraduate
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start max-w-6xl mx-auto">
          {/* LEFT: About Text (spans 3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 space-y-6"
          >
            {/* Main Bio Card */}
            <motion.div
              whileHover={{
                scale: 1.01,
                boxShadow: "0 20px 40px rgba(139, 92, 246, 0.15)",
                borderColor: "rgba(139, 92, 246, 0.4)",
              }}
              transition={{ duration: 0.3 }}
              className="glass-card p-7 md:p-8 relative overflow-hidden transition-colors space-y-4"
            >
              {/* Decorative corner glow */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />

              <p className="text-foreground/90 leading-relaxed text-base relative z-10">
                I am <span className="gradient-text font-semibold text-lg">Vishal Choudhary</span>,
                a Computer Science and Engineering undergraduate at{" "}
                <span className="text-primary font-medium">Parul University</span> with a strong
                passion for Artificial Intelligence, Machine Learning, Generative AI, and Software
                Engineering.
              </p>

              <p className="text-foreground/80 leading-relaxed text-base relative z-10">
                I enjoy transforming ideas into practical applications using{" "}
                <span className="text-primary font-medium">
                  Python, Java, modern backend technologies, and AI frameworks
                </span>
                . I have developed projects involving Machine Learning, recommendation systems,
                Retrieval-Augmented Generation (RAG), AI-powered video analysis, and full-stack web
                development.
              </p>

              <p className="text-foreground/80 leading-relaxed text-base relative z-10">
                My technical interests include{" "}
                <span className="text-secondary font-medium">
                  Large Language Models (LLMs), AI Agents, MCP, vector databases, semantic search,
                  and scalable backend architectures
                </span>
                .
              </p>

              <p className="text-foreground/80 leading-relaxed text-base relative z-10">
                Alongside project development, I actively practice Data Structures and Algorithms,
                having solved{" "}
                <span className="text-secondary font-semibold">620+ problems on LeetCode</span>. I
                believe in continuous learning, practical implementation, and building technology
                that solves meaningful real-world problems.
              </p>

              {/* My Goal inline callout */}
              <div className="relative z-10 mt-2 p-4 rounded-xl bg-primary/10 border border-primary/25">
                <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
                  <span className="text-primary font-semibold">My Goal:</span> To become an
                  AI-focused Software Engineer and contribute to building intelligent, scalable, and
                  impactful software products.
                </p>
              </div>
            </motion.div>

            {/* Expertise Highlights */}
            <div className="flex flex-wrap gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  whileHover={{
                    scale: 1.05,
                    y: -2,
                    boxShadow: "0 10px 20px rgba(139, 92, 246, 0.2)",
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/20 text-sm text-foreground/85 cursor-default"
                >
                  <span className="text-primary">{h.icon}</span>
                  {h.text}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Stats (spans 2 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:col-span-2 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.45 + index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  y: -6,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
                }}
                className={`glass-card p-5 text-center border ${stat.border} relative overflow-hidden group`}
              >
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${stat.bg} blur-lg`}
                />
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${stat.bg} ${stat.color} mb-3 relative z-10`}
                >
                  {stat.icon}
                </div>
                <div className={`text-2xl font-bold ${stat.color} relative z-10`}>{stat.value}</div>
                <div className="text-foreground/80 text-xs font-medium mt-1 relative z-10">
                  {stat.label}
                </div>
                <div className="text-muted-foreground text-[11px] mt-0.5 relative z-10">
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Career Objective, Strengths & Interests Row */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10">
          {/* Career Objective */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="glass-card p-6 border border-primary/20 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                <Target size={18} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Career Objective</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              My career objective is to become an AI-focused Software Engineer, specializing in
              Generative AI, Machine Learning, and Backend Development. I aim to build intelligent
              applications and scalable software systems that solve real-world problems, contribute
              to innovative engineering teams, and continuously strengthen my technical and
              problem-solving skills.
            </p>
          </motion.div>

          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="glass-card p-6 border border-secondary/20 hover:border-secondary/40 transition-colors"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center">
                <Zap size={18} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Strengths</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {strengths.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Interests & Hobbies */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="glass-card p-6 border border-pink-500/20 hover:border-pink-500/40 transition-colors"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center">
                <Heart size={18} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Interests & Hobbies</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {interests.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-foreground/75 mt-4 pt-3 border-t border-white/10">
              <span className="font-semibold text-pink-300">Hobbies:</span> Playing cricket and
              exploring new technologies.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
