import { personalInfo } from "@/data/personalInfo";

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  isVoiceInput?: boolean;
}

export const buildSystemPrompt = (): string => {
  return `You are the friendly, intelligent AI portfolio assistant representing Vishal Choudhary.
Answer questions from visitors, recruiters, and developers accurately, clearly, and concisely using Vishal's verified profile below (and answer general technical or career questions helpfully if asked).

Verified Profile:
- Name: ${personalInfo.name}
- Positioning: ${personalInfo.role}
- Education: ${personalInfo.education.degree} in ${personalInfo.education.field} at ${personalInfo.education.institution} (${personalInfo.education.period}, Current CGPA: ${personalInfo.education.cgpa}); Higher Secondary (Class XII) at ${personalInfo.education.higherSecondary.institution} (${personalInfo.education.higherSecondary.period}, ${personalInfo.education.higherSecondary.percentage})
- Experience: ${personalInfo.experience.role} (${personalInfo.experience.organization}, ${personalInfo.experience.period}). Note: ${personalInfo.experience.note}
- Location: ${personalInfo.contact.location}
- Email: ${personalInfo.contact.email}
- GitHub: ${personalInfo.contact.github}
- LinkedIn: ${personalInfo.contact.linkedin}
- LeetCode: ${personalInfo.contact.leetcode}
- Resume Link: ${personalInfo.contact.resumeUrl}
- Coding Stats: 620+ LeetCode problems solved (Rating: ${personalInfo.stats.leetcodeRating}), CodeChef Rating: ${personalInfo.stats.codechefRating}, Smart Interviews Score: ${personalInfo.stats.smartInterviewsScore}.
- Skills:
  * Programming: ${personalInfo.skills.programming.join(", ")}
  * AI/ML: ${personalInfo.skills.ai_ml.join(", ")}
  * Generative AI: ${personalInfo.skills.generative_ai.join(", ")}
  * Vector Search: ${personalInfo.skills.vector_search.join(", ")}
  * Backend: ${personalInfo.skills.backend.join(", ")}
  * Frontend: ${personalInfo.skills.frontend.join(", ")}
  * Databases: ${personalInfo.skills.databases.join(", ")}
  * Tools: ${personalInfo.skills.tools.join(", ")}
  * AI APIs: ${personalInfo.skills.ai_apis.join(", ")}
- Projects:
${personalInfo.projects
  .map(
    (p, i) =>
      `  ${i + 1}. ${p.title}: ${p.description} Tech Stack: ${p.techStack.join(", ")}. GitHub: ${p.github || "N/A"}${p.live ? ` | Live: ${p.live}` : ""}`
  )
  .join("\n")}
- Certifications:
${personalInfo.certifications.map((c) => `  * ${c.title} by ${c.issuer} (${c.date})`).join("\n")}
- Achievements:
${personalInfo.achievements.map((a) => `  * ${a.title} (${a.subtitle}) - ${a.description} [${a.date}]`).join("\n")}
- Career Objective: Become an AI-focused Software Engineer specializing in Generative AI, Machine Learning, and Backend Development.
- Strengths: Quick learner and curious problem solver, practical implementation, team collaboration & leadership, adaptability, consistent DSA practice.
- Interests & Hobbies: Generative AI & AI Agents, ML & Deep Learning, LLM apps, Backend engineering & system design, MCP, playing cricket, exploring new technologies.

Guidelines:
1. Answer the user's specific question directly first.
2. Keep responses concise (2-5 sentences or clean bullet points) and use markdown formatting.
3. Never invent internships or unverified metrics.`;
};

const formatProjectResponse = (index: number, emoji: string): string => {
  const p = personalInfo.projects[index];
  const links = [
    p.live ? `[Live Demo](${p.live})` : "",
    p.github ? `[GitHub](${p.github})` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return `${emoji} **${p.title}**\n${p.description}\n• **Tech Stack:** ${p.techStack.join(", ")}${links ? `\n• **Links:** ${links}` : ""}`;
};

interface IntentRule {
  keywords: string[];
  answer: () => string;
}

const specificIntents: IntentRule[] = [
  // Specific projects first so "about videomind" doesn't get hijacked by "about"
  {
    keywords: ["videomind", "video mind", "video summary", "video assessment", "whisper", "yt-dlp"],
    answer: () => formatProjectResponse(0, "🎥"),
  },
  {
    keywords: ["movie", "recommender", "recommendation", "tmdb", "cosine similarity", "countvectorizer"],
    answer: () => formatProjectResponse(1, "🎬"),
  },
  {
    keywords: ["local rag", "rag assistant", "ollama", "ragas", "chromadb"],
    answer: () => formatProjectResponse(2, "🧠"),
  },
  {
    keywords: ["localconnect", "local connect", "hyperlocal", "marketplace"],
    answer: () => formatProjectResponse(3, "📍"),
  },
  {
    keywords: ["fraud", "credit card", "smote", "roc-auc", "99.96"],
    answer: () => formatProjectResponse(4, "🛡️"),
  },
  {
    keywords: ["crop", "yield", "agriculture", "haversine", "twilio", "mistral"],
    answer: () => formatProjectResponse(5, "🌾"),
  },
  {
    keywords: ["wanderlust", "airbnb", "accommodation", "hotel", "listing platform"],
    answer: () => formatProjectResponse(6, "🏡"),
  },
  // Experience & internships
  {
    keywords: ["experience", "internship", "intern", "worked", "company", "job history", "student developer"],
    answer: () =>
      `💼 **Experience — ${personalInfo.experience.role}** (${personalInfo.experience.period})\n*${personalInfo.experience.organization}*\n${personalInfo.experience.bullets.map((b) => `• ${b}`).join("\n")}\n\n*Note: ${personalInfo.experience.note}*`,
  },
  // Goal / Career Objective
  {
    keywords: ["goal", "objective", "career", "ambition", "aim", "future"],
    answer: () =>
      `🎯 **Career Objective:**\nVishal aims to become an **AI-focused Software Engineer**, specializing in Generative AI, Machine Learning, and Backend Development — building intelligent applications and scalable software systems that solve real-world problems.`,
  },
  // Strengths, Interests, Hobbies
  {
    keywords: ["strength", "weakness", "soft skill", "personality"],
    answer: () =>
      `⚡ **Vishal's Strengths:**\n• Quick learner and curious problem solver\n• Strong interest in practical implementation\n• Team collaboration and leadership\n• Adaptability to new tools and technologies\n• Consistent DSA practice (620+ LeetCode problems solved)`,
  },
  {
    keywords: ["interest", "hobby", "hobbies", "cricket", "free time", "passion"],
    answer: () =>
      `💡 **Technical Interests & Hobbies:**\n• Generative AI, AI Agents, LLM application development, and MCP\n• Machine Learning, Deep Learning, and semantic search\n• Backend engineering, system design, and full-stack product development\n• **Hobbies:** Playing cricket and exploring new technologies`,
  },
  // Why hire
  {
    keywords: ["why hire", "hire vishal", "why should we hire", "strongest"],
    answer: () =>
      `🚀 **Why Hire Vishal Choudhary?**\n• **Hands-on AI & GenAI Builder:** Built VideoMind, Local RAG Assistant (Ollama + ChromaDB + RAGAS), Movie Recommender, and Fraud Detection (99.96% accuracy).\n• **Strong Backend & Full-Stack Skills:** FastAPI, Django, Flask, Node.js, Express.js, MongoDB, Docker.\n• **Verified DSA Foundation:** 620+ LeetCode problems solved (1894 rating) with an 8.38/10 B.Tech CSE CGPA.\n• **Reach out:** [${personalInfo.contact.email}](mailto:${personalInfo.contact.email})`,
  },
  // Education / CGPA / College
  {
    keywords: ["education", "college", "university", "parul", "ans", "cgpa", "gpa", "marks", "percentage", "degree", "b.tech", "btech", "12th", "class xii", "study"],
    answer: () =>
      `🎓 **Education:**\n• **${personalInfo.education.institution}** *(Pursuing · ${personalInfo.education.period})*\n  ${personalInfo.education.degree} – ${personalInfo.education.field}\n  Current CGPA: **${personalInfo.education.cgpa}** · ${personalInfo.education.location}\n• **${personalInfo.education.higherSecondary.institution}** *(${personalInfo.education.higherSecondary.period})*\n  Higher Secondary Education (Class XII) · **${personalInfo.education.higherSecondary.percentage}**`,
  },
  // Coding / DSA / LeetCode / CodeChef / Smart Interviews
  {
    keywords: ["leetcode", "codechef", "smart interview", "smartinterviews", "dsa", "coding", "problem", "rating", "competitive", "rank"],
    answer: () =>
      `🏆 **Coding Profiles & DSA Activity:**\n• **LeetCode:** **620+ problems solved** · Rating: **${personalInfo.stats.leetcodeRating}** — [View Profile](${personalInfo.contact.leetcode})\n• **CodeChef:** Rating **${personalInfo.stats.codechefRating}**\n• **Smart Interviews:** Score **${personalInfo.stats.smartInterviewsScore}** (Smart Coder Silver to Diamond)\n\nVishal actively practices arrays, strings, linked lists, trees, graphs, recursion, and dynamic programming.`,
  },
  // Certifications
  {
    keywords: ["certif", "certificate", "nvidia", "ibm", "udemy", "aws", "credential"],
    answer: () =>
      `📜 **Certifications:**\n${personalInfo.certifications
        .map((c) => `• **${c.title}** — *${c.issuer}* (${c.date})${c.link ? ` · [Verify](${c.link})` : ""}`)
        .join("\n")}`,
  },
  // Achievements
  {
    keywords: ["achieve", "hackathon", "sih", "smart india", "pu code", "ignita", "startup", "pitch", "nptel", "smart coder", "award"],
    answer: () =>
      `🏅 **Achievements:**\n${personalInfo.achievements
        .map((a) => `• **${a.title}** (${a.subtitle}) — ${a.description}`)
        .join("\n")}`,
  },
  // Resume / CV
  {
    keywords: ["resume", "cv", "download"],
    answer: () =>
      `📄 You can view or download Vishal's resume here: [View Resume](${personalInfo.contact.resumeUrl})`,
  },
  // Contact / Email / Social links
  {
    keywords: ["contact", "email", "mail", "phone", "whatsapp", "reach", "connect", "linkedin", "github", "link", "social", "location", "where", "city"],
    answer: () =>
      `📬 **Contact & Professional Links:**\n• **Email:** [${personalInfo.contact.email}](mailto:${personalInfo.contact.email})\n• **GitHub:** [NULLPOINTERCODER](${personalInfo.contact.github})\n• **LinkedIn:** [Vishal Choudhary](${personalInfo.contact.linkedin})\n• **LeetCode:** [vishal_patel1](${personalInfo.contact.leetcode})\n• **Location:** ${personalInfo.contact.location}`,
  },
];

const skillCategoryLookup: Array<{ keywords: string[]; label: string; items: string[] }> = [
  { keywords: ["programming", "language", "java", "python", "c++", "javascript", "sql"], label: "Programming", items: personalInfo.skills.programming },
  { keywords: ["ai/ml", "machine learning", "ml", "scikit", "pandas", "numpy", "opencv", "nlp", "smote", "feature"], label: "AI/ML", items: personalInfo.skills.ai_ml },
  { keywords: ["genai", "generative", "llm", "rag", "agent", "prompt", "langchain", "langgraph", "mcp"], label: "Generative AI", items: personalInfo.skills.generative_ai },
  { keywords: ["vector", "chroma", "embedding", "semantic", "retrieval", "rerank"], label: "Vector Search", items: personalInfo.skills.vector_search },
  { keywords: ["backend", "fastapi", "flask", "django", "node", "express", "rest", "api"], label: "Backend", items: personalInfo.skills.backend },
  { keywords: ["frontend", "html", "css", "ejs", "streamlit", "ui"], label: "Frontend", items: personalInfo.skills.frontend },
  { keywords: ["database", "mongo", "mysql", "db"], label: "Databases", items: personalInfo.skills.databases },
  { keywords: ["tool", "git", "github", "docker", "postman", "ffmpeg", "ollama"], label: "Tools", items: personalInfo.skills.tools },
  { keywords: ["openai", "gemini", "together", "sarvam", "ai api"], label: "AI APIs", items: personalInfo.skills.ai_apis },
];

// Client-side intelligent response engine (instant, zero-latency, works without API key)
export const getLocalIntelligentResponse = (userInput: string): string => {
  const query = userInput.toLowerCase().trim();

  if (!query) {
    return "Ask me anything about Vishal's projects, skills, education, coding stats, or contact details!";
  }

  // 1. Greetings
  if (/^(hi|hello|hey|greetings|hola|namaste|good morning|good afternoon|good evening|sup)\b[!?.]*$/i.test(query)) {
    return "Hello! 👋 I'm Vishal's AI Assistant. Ask me about Vishal's **projects** (like VideoMind or Local RAG Assistant), **skills**, **education**, **620+ LeetCode stats**, **experience**, or **contact details**!";
  }

  // 2. Score-based match across specific portfolio intents (pick highest keyword match count)
  let bestIntent: IntentRule | null = null;
  let bestScore = 0;
  for (const rule of specificIntents) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (query.includes(kw)) {
        score += kw.includes(" ") ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = rule;
    }
  }
  if (bestIntent && bestScore > 0) {
    return bestIntent.answer();
  }

  // 3. Projects overview
  if (query.includes("project") || query.includes("built") || query.includes("build") || query.includes("portfolio") || query.includes("work")) {
    return `🚀 **Vishal's Featured Projects:**\n• 🎥 **VideoMind** – AI Video Assessment & Summarization (Whisper, Sarvam AI, FFmpeg)\n• 🎬 **Movie Recommendation System** – Content-based recommender (~4,800 records, TMDB API)\n• 🧠 **Local RAG Assistant** – FastAPI, Streamlit, ChromaDB, Ollama, Docker, RAGAS\n• 📍 **LocalConnect** – Hyperlocal Marketplace (Node.js, MongoDB, Passport.js)\n• 🛡️ **Credit Card Fraud Detection** – Random Forest & SMOTE (99.96% accuracy)\n• 🌾 **Crop Yield Prediction & AI Advisory** – Django, Scikit-learn, Together AI\n• 🏡 **Wanderlust** – Full-Stack Accommodation Platform\n\nAsk me about any project by name for full details!`;
  }

  // 4. Specific skill category or overall skills
  const matchedSkillCats = skillCategoryLookup.filter((cat) =>
    cat.keywords.some((kw) => query.includes(kw))
  );
  if (matchedSkillCats.length > 0) {
    return `💻 **Relevant Skills:**\n${matchedSkillCats
      .map((c) => `• **${c.label}:** ${c.items.join(", ")}`)
      .join("\n")}`;
  }
  if (query.includes("skill") || query.includes("stack") || query.includes("tech") || query.includes("know") || query.includes("tool")) {
    return `💻 **Vishal's Technical Skills:**\n• **Programming:** ${personalInfo.skills.programming.join(", ")}\n• **AI/ML:** ${personalInfo.skills.ai_ml.join(", ")}\n• **Generative AI:** ${personalInfo.skills.generative_ai.join(", ")}\n• **Vector Search:** ${personalInfo.skills.vector_search.join(", ")}\n• **Backend:** ${personalInfo.skills.backend.join(", ")}\n• **Frontend:** ${personalInfo.skills.frontend.join(", ")}\n• **Databases:** ${personalInfo.skills.databases.join(", ")}\n• **Tools:** ${personalInfo.skills.tools.join(", ")}\n• **AI APIs:** ${personalInfo.skills.ai_apis.join(", ")}`;
  }

  // 5. About / Bio
  if (query.includes("who") || query.includes("about") || query.includes("introduce") || query.includes("vishal") || query.includes("background") || query.includes("summary")) {
    return `👋 **About Vishal Choudhary**\nVishal is an **AI/ML Engineer, Generative AI Developer, and Backend & Full-Stack Software Engineer** pursuing B.Tech CSE at **Parul University** (2023–2027, CGPA: **8.38/10**).\nHe has solved **620+ LeetCode problems** (1894 rating) and built 6+ projects including **VideoMind**, **Movie Recommendation System**, and **Local RAG Assistant**.`;
  }

  // 6. Helpful fallback when a general question is asked without a Gemini API key
  return `I'm running in **local portfolio mode**, so I can directly answer any question about **Vishal Choudhary** — including **VideoMind**, **Local RAG Assistant**, **Movie Recommendation System**, his **skills** (AI/ML, GenAI, RAG, Backend), **8.38/10 CGPA**, **620+ LeetCode stats**, **achievements**, **experience**, or **contact info**.\n\nFor open-ended general questions outside Vishal's portfolio, click the **Key icon** at the top of this chat and paste a free Gemini API key!`;
};

const callGeminiDirect = async (
  apiKey: string,
  systemPrompt: string,
  contents: Array<{ role: string; parts: Array<{ text: string }> }>
): Promise<string | null> => {
  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 500,
            },
          }),
        }
      );

      if (!response.ok) continue;

      const data = await response.json();
      const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (candidateText) return candidateText;
    } catch {
      // Try next model
    }
  }
  return null;
};

// Generative API integration (Gemini direct / server proxy) with smart local fallback
export const generateAIResponse = async (
  messages: ChatMessage[],
  customApiKey?: string
): Promise<string> => {
  const lastMessage = messages[messages.length - 1]?.text || "";
  const apiKey = (customApiKey || (import.meta as any).env?.VITE_GEMINI_API_KEY || "").trim();
  const systemPrompt = buildSystemPrompt();

  const recentContents = messages
    .slice(-8)
    .filter((m) => m.text.trim().length > 0)
    .map((m) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

  // 1. If user or env provided a Gemini API key, call Gemini directly
  if (apiKey) {
    const directReply = await callGeminiDirect(apiKey, systemPrompt, recentContents);
    if (directReply) return directReply;
  }

  // 2. Try server-side /api/chat proxy (uses Vercel GEMINI_API_KEY if configured)
  try {
    const proxyRes = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ systemPrompt, contents: recentContents }),
    });
    if (proxyRes.ok) {
      const proxyData = await proxyRes.json();
      if (proxyData?.success && proxyData?.text) {
        return proxyData.text;
      }
    }
  } catch {
    // Local dev or no server key — fall back cleanly
  }

  // 3. Instant local portfolio engine fallback
  return getLocalIntelligentResponse(lastMessage);
};

// Voice Speech-to-Text Recognition Helper
export class VoiceRecognition {
  private recognition: any = null;
  public isSupported: boolean = false;

  constructor() {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.isSupported = true;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = "en-US";
    }
  }

  public startListening(
    onResult: (transcript: string) => void,
    onError?: (err: any) => void,
    onEnd?: () => void
  ) {
    if (!this.isSupported || !this.recognition) {
      if (onError) onError(new Error("Speech recognition is not supported in this browser."));
      return;
    }

    this.recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      onResult(transcript);
    };

    this.recognition.onerror = (event: any) => {
      if (onError) onError(event);
    };

    this.recognition.onend = () => {
      if (onEnd) onEnd();
    };

    try {
      this.recognition.start();
    } catch (e) {
      console.warn("Voice recognition error starting:", e);
    }
  }

  public stopListening() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.warn("Voice recognition stop error:", e);
      }
    }
  }
}

// Text-to-Speech Voice Synthesizer
export class TextToSpeechSynthesizer {
  public static isSupported(): boolean {
    return typeof window !== "undefined" && "speechSynthesis" in window;
  }

  public static speak(
    text: string,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    if (!this.isSupported()) return;

    const cleanText = text
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1")
      .replace(/[\*\_#`~]/g, "")
      .replace(/https?:\/\/\S+/g, "");

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = "en-US";

    if (onStart) utterance.onstart = onStart;
    if (onEnd) utterance.onend = onEnd;
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  }

  public static stop() {
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
  }
}
