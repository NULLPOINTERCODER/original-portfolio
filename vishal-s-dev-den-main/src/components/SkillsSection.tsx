import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Code2,
  Brain,
  Sparkles,
  Search,
  Server,
  Layout,
  Database,
  Wrench,
  Plug,
  CheckCircle2,
} from "lucide-react";

interface SkillItem {
  name: string;
  practical?: boolean;
  icon?: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  accent: string;
  border: string;
  badgeBg: string;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "Programming",
    title: "Programming",
    icon: <Code2 size={20} />,
    accent: "text-violet-400",
    border: "border-violet-500/30",
    badgeBg: "bg-violet-500/10 text-violet-300 border-violet-500/25",
    skills: [
      { name: "Java", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "Python", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "C++", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "JavaScript", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    id: "AI/ML",
    title: "AI/ML",
    icon: <Brain size={20} />,
    accent: "text-pink-400",
    border: "border-pink-500/30",
    badgeBg: "bg-pink-500/10 text-pink-300 border-pink-500/25",
    skills: [
      { name: "Scikit-learn", practical: true, icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
      { name: "Pandas", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
      { name: "NumPy", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
      { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
      { name: "NLP", practical: true },
      { name: "SMOTE", practical: true },
      { name: "Feature Engineering", practical: true },
    ],
  },
  {
    id: "Generative AI",
    title: "Generative AI",
    icon: <Sparkles size={20} />,
    accent: "text-fuchsia-400",
    border: "border-fuchsia-500/30",
    badgeBg: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/25",
    skills: [
      { name: "LLMs", practical: true },
      { name: "RAG", practical: true },
      { name: "AI Agents", practical: true },
      { name: "Prompt Engineering", practical: true },
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "MCP" },
    ],
  },
  {
    id: "Vector Search",
    title: "Vector Search",
    icon: <Search size={20} />,
    accent: "text-cyan-400",
    border: "border-cyan-500/30",
    badgeBg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
    skills: [
      { name: "ChromaDB", practical: true },
      { name: "Embeddings", practical: true },
      { name: "Semantic Search", practical: true },
      { name: "Hybrid Retrieval" },
      { name: "Reranking" },
    ],
  },
  {
    id: "Backend",
    title: "Backend",
    icon: <Server size={20} />,
    accent: "text-blue-400",
    border: "border-blue-500/30",
    badgeBg: "bg-blue-500/10 text-blue-300 border-blue-500/25",
    skills: [
      { name: "FastAPI", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
      { name: "Django", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
      { name: "Node.js", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "REST APIs", practical: true },
    ],
  },
  {
    id: "Frontend",
    title: "Frontend",
    icon: <Layout size={20} />,
    accent: "text-emerald-400",
    border: "border-emerald-500/30",
    badgeBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    skills: [
      { name: "HTML", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "EJS", practical: true },
      { name: "Streamlit", practical: true, icon: "https://streamlit.io/images/brand/streamlit-mark-color.svg" },
    ],
  },
  {
    id: "Databases",
    title: "Databases",
    icon: <Database size={20} />,
    accent: "text-green-400",
    border: "border-green-500/30",
    badgeBg: "bg-green-500/10 text-green-300 border-green-500/25",
    skills: [
      { name: "MongoDB", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    id: "Tools",
    title: "Tools",
    icon: <Wrench size={20} />,
    accent: "text-amber-400",
    border: "border-amber-500/30",
    badgeBg: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    skills: [
      { name: "Git", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Docker", practical: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "FFmpeg", practical: true },
      { name: "Ollama", practical: true },
    ],
  },
  {
    id: "AI APIs",
    title: "AI APIs",
    icon: <Plug size={20} />,
    accent: "text-indigo-400",
    border: "border-indigo-500/30",
    badgeBg: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    skills: [
      { name: "OpenAI API", practical: true },
      { name: "Gemini API", practical: true },
      { name: "Together AI", practical: true },
      { name: "Sarvam AI", practical: true },
    ],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filterOptions = ["All", ...skillCategories.map((c) => c.id)];
  const visibleCategories =
    activeCategory === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-20 relative overflow-hidden" ref={ref}>
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="section-title">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Organized across AI/ML, Generative AI, Vector Search, Backend, and Full-Stack Engineering.
            Skills marked with a check reflect hands-on project implementation.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filterOptions.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Categorized Skill Cards Grid */}
        <div
          className={`grid gap-6 ${
            activeCategory === "All"
              ? "md:grid-cols-2 lg:grid-cols-3"
              : "max-w-2xl mx-auto grid-cols-1"
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.05 * idx }}
              whileHover={{ y: -4 }}
              className={`glass-card p-6 border ${category.border} hover:shadow-[0_12px_32px_rgba(139,92,246,0.12)] transition-all flex flex-col gap-4`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center ${category.accent}`}>
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  {category.skills.length} skills
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.05 }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${category.badgeBg} transition-transform`}
                    title={
                      skill.practical
                        ? "Applied in projects / practical implementation"
                        : "Studied & explored"
                    }
                  >
                    {skill.icon && (
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-3.5 h-3.5 object-contain"
                      />
                    )}
                    <span>{skill.name}</span>
                    {skill.practical && (
                      <CheckCircle2 size={12} className="opacity-80 shrink-0" />
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mt-8">
          <CheckCircle2 size={13} className="text-primary" />
          <span>Indicates technologies applied directly in projects or DSA practice</span>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
