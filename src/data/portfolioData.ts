export interface ProjectItem {
    title: string;
    subtitle: string;
    description: string;
    tech: string[];
    github: string;
    live?: string;
  }
  
  export const PORTFOLIO_DATA = {
    name: "Keshav Pal",
    badge: "MCA '27 @ NIT Trichy",
    role: "Full-Stack AI & GenAI Developer",
    summary:
      "Building production Next.js applications, LangGraph agents, and practical AI tools. Focused on clean engineering, real-world workflows, and fast execution.",
    phone: "+91 7723922559",
    email: "keshavpalnitt@gmail.com",
    github: "https://github.com/keshav-pali",
    linkedin: "https://www.linkedin.com/in/keshav-pal-893613346/",
    locationStatus: "Open to SDE, AI/ML & Full-Stack Roles • Bengaluru / Chennai",
    resumePath: "/resume/Keshav_Pal_Resume.pdf",
    stats: [
      { label: "DSA Solved", value: "1,000+" },
      { label: "Batch", value: "MCA '27" },
      { label: "Focus", value: "AI & Web" },
    ],
    projects: [
      {
        title: "AI Resume Analyzer",
        subtitle: "ATS & Skill-Gap Intelligence",
        description:
          "Analyzes resumes against target job descriptions, highlights missing keywords/skills, and suggests actionable bullet improvements.",
        tech: ["Next.js", "TypeScript", "LLM API", "Tailwind CSS"],
        github: "https://github.com/keshav-pali",
      },
      {
        title: "Online Kundli Matching",
        subtitle: "Full-Stack Vedic Astrology Platform",
        description:
          "SEO-friendly Next.js + Express + MongoDB platform with Kundli generation, matchmaking flows, and an AI Astrologer chat assistant.",
        tech: ["Next.js", "Node.js", "Express", "MongoDB"],
        github: "https://github.com/keshav-pali/onlinekundlimatching",
      },
      {
        title: "Campus Find",
        subtitle: "Smart Campus Discovery & Utility",
        description:
          "Helps students quickly locate campus resources, listings, and essentials with fast filtering and a mobile-first interface.",
        tech: ["React", "Next.js", "Tailwind CSS", "REST API"],
        github: "https://github.com/keshav-pali",
      },
      {
        title: "AI Data Copilot (LangGraph Agent)",
        subtitle: "Agentic Tabular & Document Q&A",
        description:
          "Stateful LangGraph workflow with FastAPI, vector retrieval, and structured tool execution for querying data and generating summaries.",
        tech: ["LangGraph", "LangChain", "FastAPI", "Python"],
        github: "https://github.com/keshav-pali",
      },
    ] as ProjectItem[],
    skills: {
      Languages: ["Python", "C++", "TypeScript", "JavaScript", "SQL"],
      "Full-Stack": [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "FastAPI",
        "MongoDB",
      ],
      "AI & Agents": [
        "LangGraph",
        "LangChain",
        "Ollama",
        "ChromaDB",
        "RAG Pipelines",
      ],
    },
    researchNote:
      "Alongside engineering, I work on bio-inspired optimization (HITO) and spintronics research (SOT/OHE) with 1,000+ DSA problems solved.",
  };