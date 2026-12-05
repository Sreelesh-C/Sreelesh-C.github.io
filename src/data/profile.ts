// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit text in this file and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sreelesh C",
  initials: "SC",
  title: "AI / ML Engineer",
  focus: "LLMs · RAG · AI Agents · Automation",
  status: "Open to AI/ML roles · Based in UAE",

  // Put your headshot in /public/photo.jpg, then set this to "/photo.jpg".
  // While it's empty, a glass circle with your initials is shown instead.
  photo: "/photo.jpg",

  resume: "/resume.pdf",

  // Two short paragraphs, shown side by side on wide screens.
  about: [
    "Sreelesh is an AI/ML engineer and a 2026 graduate in Artificial Intelligence & Data Science from MES College of Engineering, Kuttipuram. His work centres on large language models — building retrieval-augmented generation pipelines, AI agents, and fine-tuned models that turn raw information into useful answers.",
    "Alongside his engineering work, he designs intelligent automation for businesses with Microsoft Power Automate and Copilot Studio, connecting tools like Databricks to remove repetitive work end to end. He enjoys hackathons, has placed in two, and is most at home where research ideas meet real, shipped products.",
  ],
  languages: "English (fluent) · Malayalam (native) · Hindi (conversational)",

  links: {
    email: "sreelesh.work@gmail.com",
    phone: "+971 55 240 7496",
    linkedin: "https://linkedin.com/in/sreelesh-c",
    github: "https://github.com/Sreelesh-C",
  },

  // Create a free form at https://formspree.io and paste its ID here (e.g. "xyzabcd").
  // While it's empty, the form opens the visitor's email app instead.
  formspreeId: "",

  experience: [
    {
      role: "Power Automate Developer",
      org: "Independent Freelance",
      place: "Remote",
      period: "Jan 2026 – Present",
      points: [
        "Analyse business requirements with senior professionals and design intelligent automation workflows for process optimisation.",
        "Build event-driven Power Automate flows with conditional logic and multi-step business processes.",
        "Integrate flows with Databricks to process Excel data and generate HTML visual reports, automating end-to-end reporting.",
        "Embed AI-driven decision-making inside flows to improve information processing across platforms.",
      ],
    },
    {
      role: "GenAI Content Creator",
      org: "HealthwithATP",
      place: "Calicut, Kerala · Hybrid",
      period: "Jun 2026 – Sep 2026",
      points: [
        "Created AI-generated content and supported video editing for health and wellness media.",
        "Used generative AI tools to cut turnaround time for digital assets.",
      ],
    },
  ],

  projects: [
    {
      name: "GUIDO",
      subtitle: "AI-powered career guidance",
      tag: "Main Project",
      period: "2025 – 2026",
      summary:
        "A conversational AI voice assistant for personalised career guidance, with interview analysis that gives posture and response feedback, and CV-based job matching.",
      tech: ["Conversational AI", "MediaPipe", "Groq LLM", "PDF analysis"],
      link: "https://github.com/Sreelesh-C",
    },
    {
      name: "Automated Attendance System",
      subtitle: "Real-time vision-based attendance",
      tag: "Mini Project",
      period: "2024 – 2025",
      summary:
        "Detects faces, ID cards and uniforms in real time and sends attendance alerts to parents over Telegram. Reached 69.5% detection accuracy, with camera resolution identified as the next improvement.",
      tech: ["OpenCV", "YOLO", "Telegram API", "Python"],
      link: "https://github.com/Sreelesh-C",
    },
    {
      name: "Smart Traffic Monitoring",
      subtitle: "Live incident reporting app",
      tag: "Hackathon",
      period: "2025",
      summary:
        "A mobile app where the public reports accidents, potholes and emergency vehicle movement, shown on a live-updating map.",
      tech: ["Flutter", "Dart", "Live maps"],
      link: "https://github.com/Sreelesh-C",
    },
  ],

  skills: [
    { group: "LLM & GenAI", items: ["LangChain", "LlamaIndex", "LangGraph", "AutoGen", "Ollama", "vLLM", "Unsloth"] },
    { group: "RAG & Vector DBs", items: ["RAG pipelines", "Milvus", "Neo4j", "GraphRAG"] },
    { group: "Automation & Agents", items: ["Power Automate", "Copilot Studio", "AI agents"] },
    { group: "Languages & Libraries", items: ["Python", "PyTorch", "NumPy", "Pandas"] },
    { group: "Machine Learning", items: ["Neural networks", "Transformers", "Attention", "Supervised / Unsupervised"] },
    { group: "Deployment & Tools", items: ["FastAPI", "Docker", "Git", "GitHub", "Databricks", "Power Platform"] },
  ],

  education: {
    school: "MES College of Engineering, Kuttipuram",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    detail: "APJ Abdul Kalam Technological University · CGPA 7.2 / 10",
    period: "2022 – 2026",
  },

  certifications: [
    {
      name: "LLM Engineering & GenAI Masterclass",
      by: "GrowAI",
      year: "2026",
      note: "9 modules: LLM orchestration, RAG, agents, fine-tuning and deployment, with a capstone project.",
    },
    {
      name: "Python for Data Science",
      by: "NPTEL, IIT",
      year: "2024",
      note: "Python fundamentals and data science workflows.",
    },
  ],

  achievements: [
    {
      name: "2nd Prize — MATRIX Hackathon",
      by: "CSE Department, MES College of Engineering",
      year: "Dec 2025",
      note: "30-hour competitive hackathon.",
    },
    {
      name: "3rd Prize — KOTEC H Tech Fest Hackathon",
      by: "Qismat Foundation & Kottakkal Municipality",
      year: "Jul 2025",
      note: "Civic technology hackathon.",
    },
  ],
};
