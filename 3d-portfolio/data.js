// All portfolio content lives here. Edit this file to change the text, links and projects.

const tech = [
  {
    group: "AI & LLM",
    items: [
      ["OpenAI", "openai"],
      ["LangChain", "langchain"],
      ["LangGraph", "langgraph"],
      ["Hugging Face", "huggingface"],
      ["TensorFlow", "tensorflow"],
      ["scikit-learn", "scikit"],
      ["FAISS", "faiss"],
      ["Groq", "groq"],
    ],
  },
  {
    group: "Backend & automation",
    items: [
      ["Python", "python"],
      ["FastAPI", "fastapi"],
      ["Django", "django"],
      ["Node.js", "nodejs"],
      ["n8n", "n8n"],
      ["Supabase", "supabase"],
      ["PostgreSQL", "postgres"],
      ["MongoDB", "mongodb"],
    ],
  },
  {
    group: "Frontend",
    items: [
      ["Next.js", "nextjs"],
      ["React", "react"],
      ["TypeScript", "typescript"],
      ["JavaScript", "javascript"],
      ["HTML5", "html5"],
      ["CSS3", "css3"],
      ["Streamlit", "streamlit"],
    ],
  },
  {
    group: "Testing & DevOps",
    items: [
      ["Playwright", "playwright"],
      ["Docker", "docker"],
      ["GitHub Actions", "actions"],
      ["Linux", "linux"],
      ["Git", "git"],
      ["GitHub", "github"],
      ["Postman", "postman"],
      ["Vercel", "vercel"],
    ],
  },
];

// hue: card gradient color (0-360)
const projects = [
  {
    title: "Patriot REI Operations Board",
    desc: "Internal portal for a property management company. AI agents suggest actions for maintenance, leasing, collections and accounting. Staff decide.",
    tags: ["AI agents", "Automation", "Property management"],
    href: "https://board.patriotrei.net/signin",
    cta: "Visit site",
    hue: 215,
  },
  {
    title: "IntelliRoads",
    img: "img/projects/intelliroads.png",
    desc: "Adaptive Traffic Signal Optimization System",
    tags: ["FastAPI", "React", "SUMO Simulation", "Reinforcement Learning"],
    href: "https://github.com/humna-saqib/IntelliRoads",
    cta: "View code",
    hue: 345,
  },
  {
    title: "NER-NLP Project",
    img: "img/projects/ner.webp",
    desc: "Transformer-based Named Entity Recognition",
    tags: ["FastAPI", "Streamlit", "Hugging Face Transformers", "spaCy"],
    href: "https://github.com/humna-saqib/NER-NLP-project",
    cta: "View code",
    hue: 180,
  },
  {
    title: "AI Email Priority Manager",
    img: "img/projects/email.svg",
    desc: "Live Email Priority & Management System",
    tags: ["Django", "Groq", "AI Prioritization", "Automation"],
    href: "https://github.com/humna-saqib/ai-email-priority-manager",
    cta: "View code",
    hue: 330,
  },
];

const experience = [
  {
    when: "Oct 2026 to Present",
    title: "AI Specialist (Freelance)",
    place: "Patriot REI Management · US (Remote)",
    points: [
      "Automate company workflows, including property manager tasks and bill handling.",
      "Build AI agents for email handling and routine admin.",
    ],
  },
];

const journey = [
  {
    when: "NOW",
    title: "BS Software Engineering",
    place: "UMT Lahore",
    points: [
      "Mar 2023 to Mar 2027. Currently in my 8th semester, focused on Machine Learning, Deep Learning, NLP, Web Development, Data Structures & Algorithms, OOP, and Database Systems.",
    ],
  },
  {
    when: "2025 and 2026",
    title: "Rector Award",
    place: "UMT Lahore",
    points: ["Awarded the Rector Award in Spring 2025 and Spring 2026 for outstanding academic performance."],
  },
  {
    when: "2024",
    title: "Dean's Award",
    place: "UMT Lahore",
    points: ["Awarded the Dean's Award in both Fall 2024 and Spring 2024 for academic excellence."],
  },
];

// [title, provider, issued, mark, verify link (optional)]
const certs = [
  ["Claude Code 101", "Claude Academy", "Oct 2026", "CA", "https://academy.claude.com/verify/f89bc20ba3c4a4a7d7a8a917c6d277c8"],
  ["Micro1 AI Interview Performance Certificate", "Micro1", "Jul 2026", "M1"],
  ["Project Management course", "Udemy", "Jun 2026", "U"],
  ["Python Developer", "SoloLearn", "Nov 2025", "SL"],
  ["Career Essentials in GitHub Professional Certificate", "GitHub", "Aug 2024", "img:github"],
];

// Fill in link / venue / abstract below when you have them; empty fields are hidden.
const research = {
  kicker: "Research paper",
  title: "A Paired Evaluation of Double Deep Q-Learning for Adaptive Traffic Signal Control in SUMO",
  authors: "Humna Saqib",
  venue: "",
  abstract: "",
  tags: ["Double DQN", "Reinforcement learning", "Traffic signal control", "SUMO"],
  links: [["Related project: IntelliRoads", "https://github.com/humna-saqib/IntelliRoads"]],
};
