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

// group: chat | product | ml     hue: card gradient color (0-360)
const projects = [
  {
    title: "Traiveller.ai",
    img: "img/projects/traiveller.jpg",
    kicker: "AI travel chatbot",
    desc: "AI travel assistant that builds personalized itineraries and recommendations using OpenAI and live flight APIs.",
    tags: ["OpenAI", "Flight APIs", "Chatbot"],
    href: "https://www.traiveller.ai/",
    cta: "Visit site",
    group: "chat",
    hue: 200,
  },
  {
    title: "AI Email Priority Manager",
    img: "img/projects/email.svg",
    kicker: "LLM assistant",
    desc: "Live email triage that ranks and prioritizes incoming messages in real time with the Groq LLM API.",
    tags: ["Django", "Groq API", "Automation"],
    href: "https://github.com/humna-saqib/ai-email-priority-manager",
    cta: "View code",
    group: "chat",
    hue: 330,
  },
  {
    title: "WriteWisely.ai",
    img: "img/projects/writewisely.jpg",
    kicker: "Multi-agent platform",
    desc: "AI content platform with multi-agent Writer and Evaluator workflows, automated research and citation generation.",
    tags: ["Multi-agent", "LLM", "Research"],
    href: "https://writewisely.ai/",
    cta: "Visit site",
    group: "chat",
    hue: 265,
  },
  {
    title: "EduWriter.ai",
    img: "img/projects/eduwriter.jpg",
    kicker: "AI writing engine",
    desc: "Academic writing engine with structured generation pipelines and citation-aware outputs.",
    tags: ["Python", "FastAPI", "LangGraph", "FAISS"],
    href: "https://eduwriter.ai/",
    cta: "Visit site",
    group: "product",
    hue: 160,
  },
  {
    title: "NecessaryPulse",
    img: "img/projects/necessarypulse.webp",
    kicker: "Outreach automation",
    desc: "AI-powered lead generation and outreach automation platform integrating OpenAI, n8n and Supabase.",
    tags: ["OpenAI", "n8n", "Supabase"],
    href: "https://necessarypulse.com/",
    cta: "Visit site",
    group: "product",
    hue: 20,
  },
  {
    title: "Isgen.ai",
    img: "img/projects/isgen.jpg",
    kicker: "AI-content detection",
    desc: "Multilingual AI-content detection and plagiarism analysis platform powered by NLP workflows.",
    tags: ["NLP", "Multilingual"],
    href: "https://isgen.ai/",
    cta: "Visit site",
    group: "product",
    hue: 235,
  },
  {
    title: "HumanizerPro.ai",
    img: "img/projects/humanizerpro.jpg",
    kicker: "AI text rewriting",
    desc: "Python-based AI text rewriting system using OpenAI and Hugging Face models.",
    tags: ["Python", "OpenAI", "Hugging Face"],
    href: "https://humanizerpro.ai/",
    cta: "Visit site",
    group: "product",
    hue: 300,
  },
  {
    title: "IntelliRoads",
    img: "img/projects/intelliroads.webp",
    kicker: "Final year project",
    desc: "Adaptive traffic signal optimization: a Double DQN reinforcement learning model trained on SUMO simulation, with a live dashboard and API integrations.",
    tags: ["Double DQN", "FastAPI", "React", "SUMO"],
    href: "https://github.com/humna-saqib/IntelliRoads",
    cta: "View code",
    group: "ml",
    hue: 345,
  },
  {
    title: "Transformer NER System",
    img: "img/projects/ner.webp",
    kicker: "NLP",
    desc: "Named entity recognition web app using fine-tuned transformer models, served through FastAPI with a Streamlit interface.",
    tags: ["Hugging Face", "FastAPI", "Streamlit"],
    href: "https://github.com/humna-saqib/NER-NLP-project",
    cta: "View code",
    group: "ml",
    hue: 180,
  },
  {
    title: "Test Automation Suite",
    img: "img/projects/testauto.png",
    kicker: "Test automation",
    desc: "OrangeHRM web app automation built with Playwright and the Page Object Model.",
    tags: ["Playwright", "JavaScript", "Page Object Model"],
    href: "https://github.com/humna-saqib/web-app-test-automation-playwright",
    cta: "View code",
    group: "ml",
    hue: 120,
  },
  {
    title: "Rent a Car",
    img: "img/projects/rentacar.webp",
    kicker: "Web development",
    desc: "A car rental website built as a web development project.",
    tags: ["Web development"],
    href: "https://github.com/humna-saqib/rent-a-car-website",
    cta: "View code",
    group: "ml",
    hue: 45,
  },
  {
    title: "CI/CD Pipeline",
    img: "img/projects/cicd.svg",
    kicker: "DevOps · CI/CD & cloud deployment",
    desc: "Automated CI/CD workflow for a Dockerized full-stack application, using GitHub Actions to automate builds, testing and deployment for consistent releases and less manual work. My role: DevOps Engineer.",
    tags: ["Docker", "GitHub Actions", "Git", "Linux", "CI/CD"],
    href: "",
    cta: "",
    group: "ml",
    hue: 215,
  },
];

const timeline = [
  {
    when: "Feb 2024 – Present",
    title: "Full Stack & AI Developer",
    place: "DMZ Dev Hub",
    points: [
      "Build full-stack web applications and AI-powered solutions with scalable backends, responsive frontends and reliable API integrations.",
      "Work with React, Next.js, TypeScript, Python, FastAPI and PostgreSQL on SaaS platforms, dashboards and database-driven apps.",
      "Develop RAG pipelines, LLM integrations, AI agents and intelligent workflow automation.",
      "Support DevOps with Git, Docker, CI/CD workflows, deployment configurations and cloud infrastructure practices.",
    ],
  },
  {
    when: "Present · Ongoing project",
    title: "AI Engineer",
    place: "Patriot REI Management · Remote",
    points: [
      "Currently working on this remote project, automating the employer's workflows and day-to-day company operations end to end.",
      "Automating the property manager workflow and bill handling.",
      "Building AI agents that take over team tasks such as email handling and routine admin.",
    ],
  },
  {
    when: "May 2026 – Jul 2026",
    title: "AI Full Stack Developer Intern",
    place: "Zidio Development · Remote, India",
    points: [
      "Contributed to full stack web development tasks spanning backend services and application logic as part of a remote development team.",
    ],
  },
  {
    when: "Oct 2024 – Dec 2024",
    title: "C++ Programming Developer Intern",
    place: "Rhombix Technologies · Remote, Lahore",
    points: [
      "Gained hands-on experience in software development practices and real-world application development.",
      "Strengthened problem-solving and code optimization skills while working with experienced developers.",
    ],
  },
];

const education = {
  label: "Education",
  title: "BS Software Engineering",
  place: "University of Management and Technology, Lahore",
  points: [
    "Focus on Machine Learning, Deep Learning, NLP, Web Development and Database Systems.",
  ],
  subjects: [
    "Generative AI",
    "NLP",
    "Deep Learning",
    "Machine Learning",
    "Web Development",
    "OOP",
    "Data Structures & Algorithms",
    "Database Systems",
    "Operating Systems",
  ],
};

const awards = [
  ["Rector Award", "Spring 2026"],
  ["Rector Award", "Spring 2025"],
  ["Dean's Award", "Fall 2024 & Spring 2024"],
];

// [title, provider, issued, mark, verify link (optional)]  mark: "img:<file in img/tech>" or short text
const certs = [
  ["Claude Code 101", "Claude Academy", "Oct 2026", "CA", "https://academy.claude.com/verify/f89bc20ba3c4a4a7d7a8a917c6d277c8"],
  ["Micro1 AI Interview Performance Certificate", "Micro1", "Jul 2026", "M1"],
  ["Project Management course", "Udemy", "Jun 2026", "U"],
  ["Python Developer", "SoloLearn", "Nov 2025", "SL"],
  ["Career Essentials in GitHub Professional Certificate", "GitHub", "Aug 2024", "img:github"],
];

const steps = [
  ["Understand", "I start with the business problem, the users and the data, so the AI solves something real.",
    '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>'],
  ["Design", "I map the conversation flow, LLM pipeline, tools and architecture before writing code.",
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5h7M17.5 14v7"/>'],
  ["Build & test", "I ship the backend, agents and UI in small steps and test with Playwright and real conversations.",
    '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>'],
  ["Deploy & improve", "I deploy, monitor, collect feedback and keep tuning prompts, retrieval and automation.",
    '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M14 4c3-.5 6 0 6 0s.5 3-0 6c-1.500 3-5 6-8 7l-5-5c1-3 4-6 7-8z"/><circle cx="15" cy="9" r="1.6"/>'],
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
