import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Github,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  BarChart3,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  badge?: string;
  category: "AI & GenAI" | "ML & Data" | "Full-Stack";
  featured?: boolean;
  techStack: string[];
  overview: string;
  keyFeatures: string[];
  metrics?: { label: string; value: string }[];
  github: string;
  githubLabel: string;
  live?: string;
  emoji: string;
  gradient: string;
  borderColor: string;
  glowColor: string;
}

const projects: Project[] = [
  {
    id: "videomind",
    title: "VideoMind – AI-Powered Video Assessment & Summarization",
    badge: "Featured Project",
    category: "AI & GenAI",
    featured: true,
    techStack: ["Python", "Streamlit", "Whisper", "Sarvam AI", "FFmpeg", "Pydub", "yt-dlp"],
    overview:
      "An AI-powered video analysis platform that converts lengthy videos into meaningful, structured insights. Users can upload local videos or provide YouTube URLs to generate summaries, identify important decisions, and extract actionable items.",
    keyFeatures: [
      "YouTube URL and local video processing",
      "Audio extraction using FFmpeg and Pydub",
      "English transcription using Whisper",
      "Hindi transcription using Sarvam AI",
      "10-minute chunk-based video processing",
      "AI-generated summaries and key insights",
      "Decision and action-item extraction",
    ],
    github: "https://github.com/NULLPOINTERCODER/AI_POWERED_VIDEO_SUMMARY_EXPLAINER",
    githubLabel: "View Source Code",
    emoji: "🎥",
    gradient: "from-violet-500/20 to-fuchsia-900/10",
    borderColor: "border-violet-500/40",
    glowColor: "rgba(139,92,246,0.3)",
  },
  {
    id: "movie-recommender",
    title: "Movie Recommendation System",
    badge: "Featured Project",
    category: "ML & Data",
    featured: true,
    techStack: ["Python", "Streamlit", "Scikit-learn", "Pandas", "TMDB API"],
    overview:
      "A content-based movie recommendation engine that suggests movies based on similarities between genres, keywords, cast, directors, and movie descriptions.",
    keyFeatures: [
      "Approximately 4,800 cleaned movie records",
      "Content-based recommendation algorithm",
      "CountVectorizer for text feature extraction",
      "Cosine similarity for movie matching",
      "TMDB API integration for movie details and posters",
      "Caching and parallel API requests using ThreadPoolExecutor",
      "Interactive glassmorphism-based interface",
    ],
    github: "https://github.com/NULLPOINTERCODER/Movies-recommeneded-system",
    githubLabel: "View Source Code",
    emoji: "🎬",
    gradient: "from-pink-500/20 to-rose-900/10",
    borderColor: "border-pink-500/40",
    glowColor: "rgba(217,70,239,0.3)",
  },
  {
    id: "local-rag-assistant",
    title: "Local RAG Assistant",
    badge: "Featured Project",
    category: "AI & GenAI",
    featured: true,
    techStack: ["Python", "FastAPI", "Streamlit", "ChromaDB", "Ollama", "Docker", "RAGAS"],
    overview:
      "A locally running AI assistant that uses Retrieval-Augmented Generation to retrieve relevant information from documents and provide context-aware answers using a language model.",
    keyFeatures: [
      "Document-based question answering",
      "Local LLM inference using Ollama",
      "Embedding generation and vector storage using ChromaDB",
      "Semantic retrieval and context-aware generation",
      "FastAPI backend and Streamlit frontend",
      "Docker-based application setup",
      "RAG evaluation using RAGAS",
    ],
    github: "https://github.com/NULLPOINTERCODER",
    githubLabel: "Explore Repositories",
    emoji: "🧠",
    gradient: "from-cyan-500/20 to-blue-900/10",
    borderColor: "border-cyan-500/40",
    glowColor: "rgba(6,182,212,0.3)",
  },
  {
    id: "localconnect",
    title: "LocalConnect – Hyperlocal Marketplace",
    category: "Full-Stack",
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS", "Passport.js", "Cloudinary"],
    overview:
      "A full-stack hyperlocal marketplace that helps users discover and interact with locally available products and services through location-based functionality.",
    keyFeatures: [
      "User authentication using Passport.js",
      "Product and listing management",
      "MongoDB database integration",
      "Image uploads using Multer and Cloudinary",
      "Input validation using Joi",
      "Location and distance-based functionality",
      "Dynamic server-side rendering using EJS",
    ],
    live: "https://localconnect-mern.onrender.com",
    github: "https://github.com/NULLPOINTERCODER",
    githubLabel: "Explore Repositories",
    emoji: "📍",
    gradient: "from-emerald-500/20 to-teal-900/10",
    borderColor: "border-emerald-500/30",
    glowColor: "rgba(16,185,129,0.28)",
  },
  {
    id: "fraud-detection",
    title: "Credit Card Fraud Detection",
    category: "ML & Data",
    techStack: ["Python", "Scikit-learn", "Random Forest", "SMOTE", "Streamlit"],
    overview:
      "A machine learning application that identifies potentially fraudulent credit card transactions using classification techniques and imbalanced dataset handling.",
    keyFeatures: [
      "Data preprocessing and feature analysis",
      "SMOTE for training data balancing",
      "Random Forest classification",
      "Hyperparameter tuning using RandomizedSearchCV",
      "Model evaluation using precision and ROC-AUC",
      "Streamlit-based prediction interface",
    ],
    metrics: [
      { label: "Accuracy", value: "99.96%" },
      { label: "Precision", value: "94.1%" },
      { label: "ROC-AUC", value: "0.9545" },
    ],
    github: "https://github.com/NULLPOINTERCODER/creadit-card-fraud-detection-system",
    githubLabel: "View Source Code",
    emoji: "🛡️",
    gradient: "from-red-500/20 to-rose-900/10",
    borderColor: "border-red-500/30",
    glowColor: "rgba(239,68,68,0.28)",
  },
  {
    id: "crop-yield",
    title: "Crop Yield Prediction & AI Advisory",
    category: "ML & Data",
    techStack: ["Python", "Django", "Scikit-learn", "Together AI", "Weather API", "Twilio"],
    overview:
      "An agriculture-focused machine learning application that predicts crop yield based on district-specific information and provides AI-powered agricultural recommendations.",
    keyFeatures: [
      "District-based crop yield prediction",
      "Random Forest machine learning model",
      "AI-powered recommendations using Mistral/Mixtral",
      "Weather information integration",
      "Location-based functionality using Haversine distance",
      "Twilio integration",
    ],
    live: "https://crop-yeild-prediction-main-xrn7-kappa.vercel.app",
    github: "https://github.com/NULLPOINTERCODER/Crop_Yield",
    githubLabel: "View Repository",
    emoji: "🌾",
    gradient: "from-amber-500/20 to-orange-900/10",
    borderColor: "border-amber-500/30",
    glowColor: "rgba(245,158,11,0.28)",
  },
  {
    id: "wanderlust",
    title: "Wanderlust – Full-Stack Accommodation Listing Platform",
    badge: "Additional Project",
    category: "Full-Stack",
    techStack: ["Node.js", "Express.js", "MongoDB", "EJS", "Passport.js", "Multer", "Cloudinary"],
    overview:
      "A full-stack accommodation listing platform inspired by Airbnb, allowing users to explore property listings, create listings, upload property images, and manage user accounts.",
    keyFeatures: [
      "User registration and login",
      "Property listing creation and management",
      "Image uploads using Multer and Cloudinary",
      "MongoDB data persistence",
      "Server-side rendering using EJS",
      "Authentication using Passport.js",
    ],
    github: "https://github.com/NULLPOINTERCODER",
    githubLabel: "Find Wanderlust Repo",
    emoji: "🏡",
    gradient: "from-indigo-500/20 to-purple-900/10",
    borderColor: "border-indigo-500/30",
    glowColor: "rgba(99,102,241,0.28)",
  },
];

const ProjectCard = ({
  project,
  index,
  isInView,
}: {
  project: Project;
  index: number;
  isInView: boolean;
}) => {
  const [expanded, setExpanded] = useState(Boolean(project.featured));

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.08 * index }}
      whileHover={{ y: -6 }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 18px 45px ${project.glowColor}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "";
      }}
      className={`glass-card border ${project.borderColor} relative overflow-hidden flex flex-col justify-between transition-all duration-300`}
    >
      {/* Top gradient accent */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${project.glowColor}, transparent)` }}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} pointer-events-none opacity-55`}
      />

      <div className="relative z-10 p-6 md:p-7 flex flex-col gap-4 h-full">
        {/* Top Row: Emoji, Badge & Links */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-3xl">{project.emoji}</span>
            {project.badge && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-primary/20 text-primary border border-primary/35">
                <Sparkles size={11} />
                {project.badge}
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.06] border border-white/10 text-muted-foreground">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              className="p-2 rounded-full bg-card border border-border hover:border-primary/50 hover:text-primary transition-all"
            >
              <Github size={16} />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} Live Demo`}
                className="p-2 rounded-full bg-card border border-border hover:border-secondary/50 hover:text-secondary transition-all"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold gradient-text leading-snug">{project.title}</h3>

        {/* Overview */}
        <p className="text-sm text-foreground/80 leading-relaxed">{project.overview}</p>

        {/* Reported Model Metrics (if present) */}
        {project.metrics && (
          <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-black/30 border border-white/10">
            {project.metrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <BarChart3 size={11} className="text-primary" />
                  {m.label}
                </div>
                <div className="text-sm font-bold text-foreground mt-0.5">{m.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Key Features */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
          >
            <span>Key Features ({project.keyFeatures.length})</span>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {expanded && (
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {project.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckCircle2 size={13} className="text-primary mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-3 mt-auto border-t border-white/10">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.06] hover:bg-primary/20 border border-white/15 hover:border-primary/40 text-foreground transition-all"
          >
            <Github size={14} />
            <span>{project.githubLabel}</span>
          </a>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white transition-all"
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #D946EF)",
                boxShadow: "0 0 14px rgba(139, 92, 246, 0.35)",
              }}
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<"All" | "AI & GenAI" | "ML & Data" | "Full-Stack">("All");

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 relative overflow-hidden" ref={ref}>
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Prioritizing AI, Generative AI, and Machine Learning systems alongside production
            full-stack applications.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {(["All", "AI & GenAI", "ML & Data", "Full-Stack"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                filter === tab
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {tab === "All" ? `All Projects (${projects.length})` : tab}
            </button>
          ))}
        </div>

        {filter === "All" ? (
          <div className="space-y-12">
            {/* Top Spotlight: VideoMind, Movie Recommendation System, Local RAG Assistant */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Sparkles size={18} className="text-primary" />
                <h3 className="text-lg font-bold text-foreground">
                  Top Spotlight — AI, GenAI & ML Engineering
                </h3>
              </div>
              <div className="grid lg:grid-cols-3 gap-6">
                {featuredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    isInView={isInView}
                  />
                ))}
              </div>
            </div>

            {/* Remaining Projects (4–7) */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-5">
                Full-Stack & Machine Learning Applications
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {otherProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx + 3}
                    isInView={isInView}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isInView={isInView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
