export interface PersonalInfo {
  name: string;
  role: string;
  taglines: string[];
  education: {
    degree: string;
    field: string;
    institution: string;
    period: string;
    cgpa: string;
    location: string;
    higherSecondary: {
      institution: string;
      period: string;
      percentage: string;
    };
  };
  contact: {
    email: string;
    whatsapp: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    leetcode: string;
    portfolio: string;
    resumeUrl: string;
  };
  stats: {
    leetcodeRating: string;
    codechefRating: string;
    smartInterviewsScore: string;
    problemsSolved: string;
    cgpa: string;
  };
  skills: {
    programming: string[];
    ai_ml: string[];
    generative_ai: string[];
    vector_search: string[];
    backend: string[];
    frontend: string[];
    databases: string[];
    tools: string[];
    ai_apis: string[];
  };
  projects: Array<{
    title: string;
    description: string;
    techStack: string[];
    github?: string;
    live?: string;
    highlights: string;
  }>;
  certifications: Array<{
    title: string;
    issuer: string;
    date: string;
    description: string;
    link?: string;
  }>;
  achievements: Array<{
    title: string;
    subtitle: string;
    description: string;
    date: string;
    tag: string;
  }>;
  experience: {
    role: string;
    organization: string;
    period: string;
    bullets: string[];
    note: string;
  };
  bio: string;
  faqs: Array<{
    questions: string[];
    answer: string;
  }>;
}

export const personalInfo: PersonalInfo = {
  name: "Vishal Choudhary",
  role: "AI/ML Engineer | Generative AI Developer | Backend & Full-Stack Software Engineer",
  taglines: [
    "AI/ML Engineer",
    "Generative AI Developer",
    "Backend & Full-Stack Software Engineer",
    "Software Engineer",
    "LLM & RAG Systems Builder",
  ],
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering (CSE_CORE)",
    institution: "Parul University",
    period: "2023–2027",
    cgpa: "8.38/10",
    location: "Vadodara, Gujarat, India",
    higherSecondary: {
      institution: "ANS College",
      period: "2020–2022",
      percentage: "83%",
    },
  },
  contact: {
    email: "vpatel914235@gmail.com",
    whatsapp: "+91 9142359287",
    phone: "+91 9142359287",
    location: "Vadodara, Gujarat, India",
    linkedin: "https://www.linkedin.com/in/vishal-choudhary-45a931344/",
    github: "https://github.com/NULLPOINTERCODER",
    leetcode: "https://leetcode.com/u/vishal_patel1/",
    portfolio: "https://original-portfolio-rouge.vercel.app/",
    resumeUrl: "https://drive.google.com/file/d/16ptIYRLHJXm-wGDxf9CepucBl5ZaHYJG/view?usp=drivesdk",
  },
  stats: {
    leetcodeRating: "1894",
    codechefRating: "1241 (1 Star)",
    smartInterviewsScore: "1646",
    problemsSolved: "620+ on LeetCode",
    cgpa: "8.38/10",
  },
  skills: {
    programming: ["Java", "Python", "C++", "JavaScript", "SQL"],
    ai_ml: ["Scikit-learn", "Pandas", "NumPy", "OpenCV", "NLP", "SMOTE", "Feature Engineering"],
    generative_ai: ["LLMs", "RAG", "AI Agents", "Prompt Engineering", "LangChain", "LangGraph", "MCP"],
    vector_search: ["ChromaDB", "Embeddings", "Semantic Search", "Hybrid Retrieval", "Reranking"],
    backend: ["FastAPI", "Flask", "Django", "Node.js", "Express.js", "REST APIs"],
    frontend: ["HTML", "CSS", "JavaScript", "EJS", "Streamlit"],
    databases: ["MongoDB", "MySQL"],
    tools: ["Git", "GitHub", "Docker", "Postman", "FFmpeg", "Ollama"],
    ai_apis: ["OpenAI API", "Gemini API", "Together AI", "Sarvam AI"],
  },
  projects: [
    {
      title: "VideoMind – AI-Powered Video Assessment & Summarization",
      description:
        "An AI-powered video analysis platform that converts lengthy videos into meaningful, structured insights with YouTube/local video processing, English (Whisper) and Hindi (Sarvam AI) transcription, 10-minute chunk processing, and decision/action-item extraction.",
      techStack: ["Python", "Streamlit", "Whisper", "Sarvam AI", "FFmpeg", "Pydub", "yt-dlp"],
      github: "https://github.com/NULLPOINTERCODER/AI_POWERED_VIDEO_SUMMARY_EXPLAINER",
      highlights: "Bilingual Whisper + Sarvam AI video summarization and action-item extraction.",
    },
    {
      title: "Movie Recommendation System",
      description:
        "A content-based movie recommendation engine built on ~4,800 cleaned movie records using CountVectorizer, cosine similarity, TMDB API integration with parallel ThreadPoolExecutor requests and caching, and an interactive glassmorphism Streamlit interface.",
      techStack: ["Python", "Streamlit", "Scikit-learn", "Pandas", "TMDB API"],
      github: "https://github.com/NULLPOINTERCODER/Movies-recommeneded-system",
      highlights: "Content-based recommender over ~4,800 records with parallel TMDB API integration.",
    },
    {
      title: "Local RAG Assistant",
      description:
        "A locally running AI assistant using Retrieval-Augmented Generation with Ollama local LLM inference, ChromaDB vector storage, FastAPI backend, Streamlit frontend, Docker setup, and RAGAS evaluation.",
      techStack: ["Python", "FastAPI", "Streamlit", "ChromaDB", "Ollama", "Docker", "RAGAS"],
      github: "https://github.com/NULLPOINTERCODER",
      highlights: "End-to-end local RAG pipeline evaluated with RAGAS and containerized with Docker.",
    },
    {
      title: "LocalConnect – Hyperlocal Marketplace",
      description:
        "A full-stack hyperlocal marketplace with Passport.js authentication, product listing management, MongoDB, Multer + Cloudinary image uploads, Joi validation, location/distance functionality, and EJS rendering.",
      techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS", "Passport.js", "Cloudinary"],
      github: "https://github.com/NULLPOINTERCODER",
      live: "https://localconnect-mern.onrender.com",
      highlights: "Deployed full-stack location-based marketplace.",
    },
    {
      title: "Credit Card Fraud Detection",
      description:
        "A machine learning fraud detection app using SMOTE class balancing, Random Forest, RandomizedSearchCV hyperparameter tuning, and Streamlit interface achieving 99.96% accuracy, 94.1% precision, and 0.9545 ROC-AUC.",
      techStack: ["Python", "Scikit-learn", "Random Forest", "SMOTE", "Streamlit"],
      github: "https://github.com/NULLPOINTERCODER/creadit-card-fraud-detection-system",
      highlights: "99.96% accuracy, 94.1% precision, and 0.9545 ROC-AUC on imbalanced transactions.",
    },
    {
      title: "Crop Yield Prediction & AI Advisory",
      description:
        "An agriculture-focused ML application predicting district-based crop yield using Random Forest and providing Mistral/Mixtral AI recommendations via Together AI, Weather API, Haversine distance, and Twilio.",
      techStack: ["Python", "Django", "Scikit-learn", "Together AI", "Weather API", "Twilio"],
      github: "https://github.com/NULLPOINTERCODER/Crop_Yield",
      live: "https://crop-yeild-prediction-main-xrn7-kappa.vercel.app",
      highlights: "Live Django ML crop yield predictor with AI agricultural advisory.",
    },
    {
      title: "Wanderlust – Full-Stack Accommodation Listing Platform",
      description:
        "Airbnb-inspired accommodation listing platform built with Node.js, Express.js, MongoDB, EJS, Passport.js, Multer, and Cloudinary.",
      techStack: ["Node.js", "Express.js", "MongoDB", "EJS", "Passport.js", "Multer", "Cloudinary"],
      github: "https://github.com/NULLPOINTERCODER",
      highlights: "Full-stack accommodation listing CRUD with auth and cloud image uploads.",
    },
  ],
  certifications: [
    {
      title: "Retrieval-Augmented Generation (RAG) Project",
      issuer: "NVIDIA",
      date: "Verified",
      description: "Certification focused on building Retrieval-Augmented Generation pipelines.",
    },
    {
      title: "Building Agentic AI Applications with Large Language Models",
      issuer: "NVIDIA",
      date: "Sep 2026",
      description: "AI Agent Certification for autonomous LLM applications.",
      link: "https://learn.nvidia.com/certificates?id=kiP-BDBuSaye11OPrF4KWg",
    },
    {
      title: "Fundamentals of Machine Learning / AI Fundamentals",
      issuer: "IBM",
      date: "July 2025",
      description: "Core machine learning and AI fundamentals.",
      link: "https://www.credly.com/badges/44c97203-a982-4477-939f-0de130ae29ed/public_url",
    },
  ],
  achievements: [
    {
      title: "Smart India Hackathon 2025",
      subtitle: "Institute-Level Qualifier · Team Leader",
      description:
        "Qualified at the institute level at Parul University. Worked as team leader and contributed to the Machine Learning component.",
      date: "2025",
      tag: "Hackathon",
    },
    {
      title: "PU Code Hackathon 2.0",
      subtitle: "Grand Finale",
      description: "Reached the Grand Finale in January 2025.",
      date: "Jan 2025",
      tag: "Hackathon",
    },
    {
      title: "Ignita Startup Pitch",
      subtitle: "Top 25 Startup Pitchers",
      description: "Recognized among the Top 25 Startup Pitchers.",
      date: "2025",
      tag: "Startup Pitch",
    },
    {
      title: "Smart Coder",
      subtitle: "Silver to Diamond",
      description: "Progressed through Silver to Diamond levels.",
      date: "DSA",
      tag: "Coding",
    },
    {
      title: "NPTEL",
      subtitle: "Computer Networks",
      description: "Computer Networks coursework.",
      date: "Coursework",
      tag: "Academic",
    },
  ],
  experience: {
    role: "Student Developer",
    organization: "Independent Projects & Technical Development",
    period: "2023 – Present",
    bullets: [
      "Designed and developed AI/ML and full-stack applications.",
      "Implemented machine learning models and recommendation systems.",
      "Built GenAI applications using RAG, LLMs, and vector databases.",
      "Developed backend APIs and integrated external AI services.",
      "Practiced software engineering and DSA through personal projects and coding challenges.",
    ],
    note: "Academic and independent project experience; not formal employment or internship experience.",
  },
  bio: "I am Vishal Choudhary, a Computer Science and Engineering undergraduate at Parul University (2023–2027, CGPA: 8.38/10) specializing in AI/ML, Generative AI (RAG, LLMs, AI Agents, MCP), and Backend & Full-Stack Software Engineering. I have solved 620+ problems on LeetCode (1894 rating) and built 6+ AI and web projects.",
  faqs: [
    {
      questions: ["who are you", "who is vishal", "tell me about yourself", "introduce yourself", "about"],
      answer:
        "Hi! I am Vishal Choudhary's AI assistant. Vishal is an AI/ML Engineer, Generative AI Developer, and Backend & Full-Stack Software Engineer pursuing B.Tech CSE at Parul University (2023–2027, CGPA: 8.38/10). He has solved 620+ LeetCode problems and built projects like VideoMind, Movie Recommendation System, and Local RAG Assistant.",
    },
    {
      questions: ["experience", "internship", "work experience", "job history"],
      answer:
        "Vishal is currently a **Student Developer (2023 – Present)** focused on Independent Projects & Technical Development — building AI/ML, RAG, LLM, and full-stack applications and practicing DSA (620+ LeetCode problems). He has not completed a formal internship yet.",
    },
    {
      questions: ["skills", "tech stack", "technologies", "what do you know", "programming languages"],
      answer:
        "Vishal's skills span 9 core areas:\n• **Programming:** Java, Python, C++, JavaScript, SQL\n• **AI/ML:** Scikit-learn, Pandas, NumPy, OpenCV, NLP, SMOTE, Feature Engineering\n• **Generative AI:** LLMs, RAG, AI Agents, Prompt Engineering, LangChain, LangGraph, MCP\n• **Vector Search:** ChromaDB, Embeddings, Semantic Search, Hybrid Retrieval, Reranking\n• **Backend:** FastAPI, Flask, Django, Node.js, Express.js, REST APIs\n• **Frontend & DBs:** HTML, CSS, JavaScript, EJS, Streamlit, MongoDB, MySQL\n• **Tools & AI APIs:** Git, GitHub, Docker, Postman, FFmpeg, Ollama, OpenAI, Gemini, Together AI, Sarvam AI",
    },
    {
      questions: ["projects", "what have you built", "portfolio projects", "work"],
      answer:
        "Vishal's featured projects (prioritizing AI & GenAI):\n1. **VideoMind** – AI-Powered Video Assessment & Summarization (Whisper, Sarvam AI, FFmpeg, Streamlit)\n2. **Movie Recommendation System** – Content-based recommender (~4,800 records, TMDB API)\n3. **Local RAG Assistant** – FastAPI, Streamlit, ChromaDB, Ollama, Docker, RAGAS\n4. **LocalConnect** – Hyperlocal Marketplace (Node.js, MongoDB, Passport.js)\n5. **Credit Card Fraud Detection** – Random Forest & SMOTE (99.96% accuracy, 0.9545 ROC-AUC)\n6. **Crop Yield Prediction & AI Advisory** – Django, Scikit-learn, Together AI\n7. **Wanderlust** – Full-Stack Accommodation Listing Platform",
    },
    {
      questions: ["contact", "email", "phone", "whatsapp", "hire", "reach you", "touch"],
      answer:
        "You can reach Vishal at:\n• **Email:** vpatel914235@gmail.com\n• **GitHub:** github.com/NULLPOINTERCODER\n• **LinkedIn:** linkedin.com/in/vishal-choudhary-45a931344/\n• **LeetCode:** leetcode.com/u/vishal_patel1/\n• Or use the contact form on this page!",
    },
    {
      questions: ["education", "college", "university", "degree", "cgpa", "marks"],
      answer:
        "Vishal is pursuing **B.Tech in Computer Science and Engineering (CSE_CORE)** at **Parul University** (2023–2027) with a current CGPA of **8.38/10**. Earlier, he completed Higher Secondary Education (Class XII) at **ANS College** (2020–2022) with **83%**.",
    },
    {
      questions: ["leetcode", "codechef", "dsa", "competitive programming", "rating", "problems"],
      answer:
        "Vishal's coding activity highlights:\n• **LeetCode:** 620+ problems solved · Rating: 1894\n• **CodeChef:** Rating 1241 (1 Star)\n• **Smart Interviews:** Score 1646 (Smart Coder Silver to Diamond)",
    },
  ],
};
