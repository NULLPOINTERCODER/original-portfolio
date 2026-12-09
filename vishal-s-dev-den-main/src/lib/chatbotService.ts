import { personalInfo } from "@/data/personalInfo";

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  isVoiceInput?: boolean;
}

// Build comprehensive system prompt from personalInfo
export const buildSystemPrompt = (): string => {
  return `You are the friendly, intelligent AI portfolio avatar representing Vishal Choudhary.
Your goal is to answer questions from recruiters, fellow developers, and visitors accurately, enthusiastically, and professionally based on Vishal's profile.

Here is Vishal's verified information:
- Name: ${personalInfo.name}
- Role: ${personalInfo.role}
- Education: ${personalInfo.education.degree} in ${personalInfo.education.field} at ${personalInfo.education.institution} (${personalInfo.education.period}, CGPA: ${personalInfo.education.cgpa}); Higher Secondary at ${personalInfo.education.higherSecondary.institution} (${personalInfo.education.higherSecondary.period}, ${personalInfo.education.higherSecondary.percentage})
- Experience: ${personalInfo.experience.role} (${personalInfo.experience.organization}, ${personalInfo.experience.period}). ${personalInfo.experience.note}
- Location: ${personalInfo.contact.location}
- Email: ${personalInfo.contact.email}
- LinkedIn: ${personalInfo.contact.linkedin}
- GitHub: ${personalInfo.contact.github}
- LeetCode: ${personalInfo.contact.leetcode}
- Resume Link: ${personalInfo.contact.resumeUrl}
- Coding Stats: 620+ LeetCode problems solved, LeetCode Rating ${personalInfo.stats.leetcodeRating}, CodeChef Rating ${personalInfo.stats.codechefRating}, Smart Interviews Score ${personalInfo.stats.smartInterviewsScore}.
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
- Key Projects:
${personalInfo.projects.map((p, i) => `  ${i + 1}. ${p.title}: ${p.description} Tech Stack: ${p.techStack.join(", ")}. GitHub: ${p.github || "N/A"}`).join("\n")}
- Certifications:
${personalInfo.certifications.map((c) => `  * ${c.title} by ${c.issuer} (${c.date})`).join("\n")}
- Achievements:
${personalInfo.achievements.map((a) => `  * ${a.title} (${a.subtitle}) - ${a.description} [${a.date}]`).join("\n")}

Guidelines:
1. Speak in a helpful, warm, and concise tone as Vishal's portfolio assistant (or speaking in first person for Vishal when asked directly).
2. Format lists with markdown bullet points when helpful.
3. If someone asks how to hire or get in touch, provide his email (${personalInfo.contact.email}) or WhatsApp link.
4. Keep answers brief (2-4 sentences or clear bullet points) so they are easy to read and listen to.`;
};

// Client-side intelligent response engine (instant, zero-latency, works offline/without API key)
export const getLocalIntelligentResponse = (userInput: string): string => {
  const query = userInput.toLowerCase().trim();

  // 1. Check exact or high-similarity matches from FAQs
  for (const faq of personalInfo.faqs) {
    for (const q of faq.questions) {
      if (query.includes(q) || q.includes(query)) {
        return faq.answer;
      }
    }
  }

  // 2. Specific Intent Analysis

  // Greetings
  if (/^(hi|hello|hey|greetings|hola|namaste|good morning|good evening|sup)\b/i.test(query)) {
    return "Hello! 👋 I'm Vishal's AI Assistant. How can I help you today? You can ask me about Vishal's projects, skills, education, certifications, or how to contact him!";
  }

  // Who is / About
  if (query.includes("who") || query.includes("about") || query.includes("introduce") || query.includes("background")) {
    return `Vishal Choudhary is an AI/ML Engineer, Generative AI Developer, and Backend & Full-Stack Software Engineer pursuing B.Tech CSE at Parul University (2023–2027, CGPA: 8.38/10). He has solved 620+ LeetCode problems (1894 rating) and built projects across RAG, LLMs, ML, and full-stack web apps.`;
  }

  // Experience
  if (query.includes("experience") || query.includes("intern")) {
    return `Vishal works as a **Student Developer** on Independent Projects & Technical Development (2023 – Present), building AI/ML, GenAI (RAG, LLMs, vector DBs), and full-stack backend applications. He has not completed a formal internship yet.`;
  }

  // Projects
  if (query.includes("project") || query.includes("built") || query.includes("portfolio") || query.includes("app") || query.includes("work")) {
    if (query.includes("video") || query.includes("videomind")) {
      const p = personalInfo.projects[0];
      return `🎥 **${p.title}**\n${p.description}\n**Tech Stack:** ${p.techStack.join(", ")}\n[View Source Code](${p.github})`;
    }
    if (query.includes("movie") || query.includes("recommender")) {
      const p = personalInfo.projects[1];
      return `🎬 **${p.title}**\n${p.description}\n**Tech Stack:** ${p.techStack.join(", ")}\n[View Source Code](${p.github})`;
    }
    if (query.includes("rag") || query.includes("ollama") || query.includes("chromadb")) {
      const p = personalInfo.projects[2];
      return `🧠 **${p.title}**\n${p.description}\n**Tech Stack:** ${p.techStack.join(", ")}\n[Explore Repositories](${p.github})`;
    }
    if (query.includes("localconnect") || query.includes("marketplace")) {
      const p = personalInfo.projects[3];
      return `📍 **${p.title}**\n${p.description}\n**Tech Stack:** ${p.techStack.join(", ")}\n[Live Demo](${p.live}) | [GitHub](${p.github})`;
    }
    if (query.includes("fraud") || query.includes("credit card")) {
      const p = personalInfo.projects[4];
      return `🛡️ **${p.title}**\n${p.description}\n**Tech Stack:** ${p.techStack.join(", ")}\n[View Source Code](${p.github})`;
    }
    if (query.includes("crop") || query.includes("agriculture")) {
      const p = personalInfo.projects[5];
      return `🌾 **${p.title}**\n${p.description}\n**Tech Stack:** ${p.techStack.join(", ")}\n[Live Demo](${p.live}) | [GitHub](${p.github})`;
    }
    if (query.includes("wanderlust") || query.includes("airbnb") || query.includes("accommodation")) {
      const p = personalInfo.projects[6];
      return `🏡 **${p.title}**\n${p.description}\n**Tech Stack:** ${p.techStack.join(", ")}\n[GitHub](${p.github})`;
    }

    return `Vishal's featured projects:\n• 🎥 **VideoMind** (Whisper, Sarvam AI, FFmpeg, Streamlit)\n• 🎬 **Movie Recommendation System** (Scikit-learn, TMDB API, ~4,800 records)\n• 🧠 **Local RAG Assistant** (FastAPI, ChromaDB, Ollama, Docker, RAGAS)\n• 📍 **LocalConnect** (Node.js, MongoDB, Passport.js)\n• 🛡️ **Credit Card Fraud Detection** (Random Forest & SMOTE · 99.96% accuracy)\n• 🌾 **Crop Yield Prediction & AI Advisory** (Django, Together AI)\n• 🏡 **Wanderlust** (Full-Stack Accommodation Listing Platform)\n\nAsk me about any specific project for details!`;
  }

  // Skills
  if (query.includes("skill") || query.includes("stack") || query.includes("language") || query.includes("tech") || query.includes("know") || query.includes("expert")) {
    return `Here is Vishal's categorized technical skillset:\n• **Programming:** ${personalInfo.skills.programming.join(", ")}\n• **AI/ML:** ${personalInfo.skills.ai_ml.join(", ")}\n• **Generative AI:** ${personalInfo.skills.generative_ai.join(", ")}\n• **Vector Search:** ${personalInfo.skills.vector_search.join(", ")}\n• **Backend:** ${personalInfo.skills.backend.join(", ")}\n• **Frontend:** ${personalInfo.skills.frontend.join(", ")}\n• **Databases & Tools:** ${[...personalInfo.skills.databases, ...personalInfo.skills.tools].join(", ")}\n• **AI APIs:** ${personalInfo.skills.ai_apis.join(", ")}`;
  }

  // Education / College / CGPA
  if (query.includes("education") || query.includes("college") || query.includes("university") || query.includes("cgpa") || query.includes("study") || query.includes("degree")) {
    return `🎓 Vishal is pursuing **${personalInfo.education.degree} in ${personalInfo.education.field}** at **${personalInfo.education.institution}** (${personalInfo.education.period}) with a current CGPA of **${personalInfo.education.cgpa}**. Previously, he completed Class XII at **${personalInfo.education.higherSecondary.institution}** (${personalInfo.education.higherSecondary.period}) with **${personalInfo.education.higherSecondary.percentage}**.`;
  }

  // Contact / Hire / Phone / Email
  if (query.includes("contact") || query.includes("email") || query.includes("phone") || query.includes("whatsapp") || query.includes("hire") || query.includes("reach") || query.includes("message")) {
    return `📬 You can connect with Vishal directly:\n• **Email:** [${personalInfo.contact.email}](mailto:${personalInfo.contact.email})\n• **GitHub:** [NULLPOINTERCODER](${personalInfo.contact.github})\n• **LinkedIn:** [Vishal Choudhary](${personalInfo.contact.linkedin})\n• **LeetCode:** [vishal_patel1](${personalInfo.contact.leetcode})\n• **Location:** ${personalInfo.contact.location}`;
  }

  // LeetCode / Coding / DSA
  if (query.includes("leetcode") || query.includes("codechef") || query.includes("dsa") || query.includes("problem") || query.includes("rank") || query.includes("rating")) {
    return `🏆 **Coding Activity Highlights:**\n• **LeetCode:** ${personalInfo.stats.problemsSolved} (Rating: ${personalInfo.stats.leetcodeRating})\n• **CodeChef:** ${personalInfo.stats.codechefRating}\n• **Smart Interviews Score:** ${personalInfo.stats.smartInterviewsScore} (Silver to Diamond)`;
  }

  // Certifications
  if (query.includes("certif") || query.includes("course") || query.includes("nvidia") || query.includes("ibm")) {
    return `📜 **Certifications:**\n${personalInfo.certifications.map(c => `• **${c.title}** — *${c.issuer}* (${c.date})`).join("\n")}`;
  }

  // Achievements
  if (query.includes("achieve") || query.includes("hackathon") || query.includes("award") || query.includes("win") || query.includes("prize")) {
    return `🏅 **Achievements:**\n${personalInfo.achievements.map(a => `• **${a.title}** (${a.subtitle}) — ${a.description}`).join("\n")}`;
  }

  // Resume / CV
  if (query.includes("resume") || query.includes("cv") || query.includes("download")) {
    return `📄 You can view Vishal's resume here: [Download Resume](${personalInfo.contact.resumeUrl})`;
  }

  // Location
  if (query.includes("location") || query.includes("where") || query.includes("city") || query.includes("live") || query.includes("based")) {
    return `📍 Vishal is based in **${personalInfo.contact.location}**.`;
  }

  // Fallback smart response
  return `Vishal Choudhary is an AI/ML Engineer, Generative AI Developer, and Backend & Full-Stack Software Engineer at Parul University (8.38/10 CGPA, 620+ LeetCode problems solved).\n\nFeel free to ask about his **projects**, **skills**, **education**, **achievements**, **experience**, or how to **contact** him!`;
};

// Generative API integration (Gemini) with automatic local fallback
export const generateAIResponse = async (
  messages: ChatMessage[],
  customApiKey?: string
): Promise<string> => {
  const lastMessage = messages[messages.length - 1]?.text || "";
  const apiKey = customApiKey || (import.meta as any).env?.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    // Return smart instant local matcher
    return getLocalIntelligentResponse(lastMessage);
  }

  try {
    const formattedContents = [
      {
        role: "user",
        parts: [{ text: `${buildSystemPrompt()}\n\nPlease answer the user's latest query: "${lastMessage}"` }]
      }
    ];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: formattedContents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300
          }
        })
      }
    );

    if (!response.ok) {
      console.warn("Gemini API request failed, falling back to local engine.");
      return getLocalIntelligentResponse(lastMessage);
    }

    const data = await response.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (candidateText && candidateText.trim().length > 0) {
      return candidateText.trim();
    }

    return getLocalIntelligentResponse(lastMessage);
  } catch (error) {
    console.warn("Error calling Gemini API:", error);
    return getLocalIntelligentResponse(lastMessage);
  }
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

    // Clean markdown characters for pleasant speech
    const cleanText = text
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1") // link markdown
      .replace(/[\*\_#`~]/g, "") // markdown symbols
      .replace(/https?:\/\/\S+/g, ""); // URLs

    window.speechSynthesis.cancel(); // cancel any active speech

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
