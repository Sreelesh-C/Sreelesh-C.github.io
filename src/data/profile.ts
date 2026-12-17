// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit text in this file and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sreelesh C",
  initials: "SC",
  title: "AI / ML Engineer",
  focus: "Python · Computer Vision · LLM Applications · Generative AI",
  status: "Entry-level · Immediate joiner · Dubai, UAE",

  // Put your headshot in /public/photo.jpg, then set this to "/photo.jpg".
  // While it's empty, a glass circle with your initials is shown instead.
  photo: "/photo-cutout.png",

  resume: "/resume.pdf",

  // Two short paragraphs, shown side by side on wide screens.
  about: [
    "I'm an entry-level AI/ML engineer with a B.Tech in Artificial Intelligence and Data Science (2026) from MES College of Engineering, Kuttipuram. I've trained custom YOLO models for object detection, and built the React frontend of a career guidance platform that uses Llama and Gemini.",
    "As a freelancer, I build Microsoft Power Automate workflows connected to Databricks that process Excel data and produce automated HTML reports. I work in Python, NumPy and Pandas, and I'm open to AI/ML engineering, data science and data analyst roles across the UAE.",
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
      org: "Freelance",
      place: "Remote",
      period: "Jan 2026 – Present",
      points: [
        "Develop Power Automate workflows using triggers and conditional logic to automate multi-step processes within a client's HR and payroll management system.",
        "Integrate workflows with Databricks to process Excel data and generate automated HTML reports.",
        "Build automation solutions to streamline recurring data processing and reporting tasks.",
      ],
    },
    {
      role: "AI Content Creator",
      org: "HealthwithATP",
      place: "Calicut, Kerala, India",
      period: "Jun 2026 – Sep 2026",
      points: [
        "Produced 90+ videos and 20+ posters and motion graphics using generative AI tools for content scripts, visuals and voiceovers.",
        "Contributed to growing the Instagram page from 150 to over 4,000 followers through AI-assisted content creation.",
      ],
    },
  ],

  projects: [
    {
      name: "GUIDO",
      subtitle: "AI career guidance platform · Role: Frontend Developer",
      tag: "Final-Year Team Project",
      period: "2025 – 2026",
      summary:
        "Built the React frontend of an AI career guidance platform, connected to a Django REST Framework backend. Features include an AI interview coach with posture tracking and answer scoring, resume-based job matching, job insights from live listings and a bilingual voice career assistant.",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Llama 3.1 / 3.3 70B (Groq)", "Gemini 1.5 Flash", "MediaPipe", "Django REST"],
      link: "https://github.com/Sreelesh-C/GUIDO",
    },
    {
      name: "Automated Attendance System",
      subtitle: "Vision-based attendance · Role: Frontend & YOLO Model Training",
      tag: "Team Mini Project",
      period: "2024 – 2025",
      summary:
        "Trained a custom YOLO model to detect student ID cards and straps, and combined it with OpenCV LBPH face recognition to help prevent proxy attendance. Reached 69.5% detection accuracy on live webcam input, with low webcam resolution identified as the main source of errors. PyQt5 desktop app with SQLite records and Telegram photo alerts to parents.",
      tech: ["YOLO (Ultralytics)", "OpenCV", "LBPH", "PyQt5", "SQLite", "Telegram API", "Python"],
      link: "https://github.com/Sreelesh-C",
    },
    {
      name: "Smart Traffic Monitoring",
      subtitle: "Live incident reporting app · Pitched the idea, frontend",
      tag: "Hackathon",
      period: "2025",
      summary:
        "A mobile app where the public reports accidents, potholes and emergency vehicles, shown on a live map.",
      tech: ["Flutter", "Dart", "Live maps"],
      link: "https://github.com/Sreelesh-C",
    },
  ],

  skills: [
    { group: "Programming & Data", items: ["Python", "NumPy", "Pandas", "Git", "GitHub"] },
    { group: "Machine Learning", items: ["Machine Learning", "Deep Learning", "Neural Networks", "NLP", "Computer Vision"] },
    { group: "Computer Vision", items: ["YOLO (Ultralytics)", "OpenCV", "LBPH Face Recognition", "MediaPipe FaceLandmarker"] },
    { group: "AI & Generative AI", items: ["Llama 3.1 / 3.3", "Google Gemini API", "Groq API", "Prompt Engineering", "Microsoft Copilot Studio"] },
    { group: "Data Analysis & Reporting", items: ["Pandas", "Excel Data Processing", "Databricks", "Automated HTML Reporting"] },
    { group: "Automation", items: ["Microsoft Power Automate", "Power Platform", "Microsoft Copilot Studio"] },
    { group: "Application Development", items: ["React", "Vite", "Tailwind CSS", "Django REST Framework", "PyQt5", "SQLite", "Flutter (Basic)"] },
  ],

  education: {
    school: "MES College of Engineering, Kuttipuram",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    detail: "APJ Abdul Kalam Technological University · CGPA 7.2 / 10",
    period: "2022 – 2026",
  },

  certifications: [
    {
      name: "AI Fluency: Framework and Foundations",
      by: "Anthropic",
      year: "Dec 2026",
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
      note: "30-hour hackathon. Pitched the project idea and contributed to frontend development.",
    },
    {
      name: "3rd Prize — KOTECH Tech Fest Hackathon",
      by: "Qismat Foundation & Kottakkal Municipality",
      year: "Jul 2025",
      note: "Civic technology hackathon.",
    },
  ],
};
