/**
 * Everything shown on the personal portfolio (Home 5, its header, sidebar and footer).
 * Edit this file to update the site; no component changes needed.
 */

export const PROFILE = {
  name: "Moaz Nadeem",
  firstName: "Moaz",
  role: "AI/ML Engineer & Full Stack Developer",
  availability: "Open to AI & full stack roles worldwide",
  tagline: "I build LLM agents, RAG pipelines and the full stack products around them.",
  summary:
    "AI/ML and full stack engineer. I take AI features from idea to deployed product: voice agents, retrieval and multi-agent workflows, with React, FastAPI, Docker and AWS.",
  about:
    "I turn LLMs, retrieval and computer vision into products people can use, from the interface to the deployment pipeline.",
  email: "muazndm128@gmail.com",
  phone: "+92 318 471 7311",
  phoneHref: "tel:+923184717311",
  linkedin: "https://linkedin.com/in/muaznadeem",
  github: "https://github.com/muaz-nadeem",
  cv: "/moaz-nadeem-resume.pdf",
  portrait: "/assets/portfolio/moaz-nadeem-portrait.webp",
};

/** In-page navigation. `id` matches the section's id attribute. */
export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const EDUCATION = {
  degree: "BSc Computer Science",
  school: "Ghulam Ishaq Khan Institute of Engineering Sciences & Technology",
  dates: "Sep 2023 – May 2027",
};

export const WHAT_I_BUILD = [
  "RAG systems with cited answers",
  "Voice AI agents",
  "Multi-agent LLM workflows",
  "Computer vision search",
  "React & React Native apps",
  "CI/CD and cloud deployment",
];

export const SKILLS = [
  { title: "AI / LLM", items: ["LLM APIs (Groq)", "Tavily search", "RAG", "pgvector", "LangGraph", "Whisper (STT/TTS)", "YOLOv8", "CLIP"] },
  { title: "Backend & APIs", items: ["FastAPI", "Node.js", "REST", "SSE streaming", "Supabase Auth (RLS)"] },
  { title: "Web & Mobile", items: ["React", "Next.js", "React Native (Expo)", "Tailwind CSS", "NativeWind", "Zustand"] },
  { title: "Cloud & DevOps", items: ["AWS (S3, EC2, ECS)", "Docker", "GitHub Actions", "Terraform", "Linux"] },
  { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Bash"] },
  { title: "Data & Tools", items: ["PostgreSQL", "Supabase", "SQLite", "Git"] },
];

export type Project = {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  highlight: { value: string; label: string };
  points: string[];
  tags: string[];
  links: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    title: "Uraan",
    subtitle: "RAG-based voice AI tutor for students",
    image: "/assets/portfolio/uraan.webp",
    imageAlt: "Uraan landing page with a practice question and its explanation",
    highlight: { value: "2nd", label: "of 15 teams, Comeback Pakistan" },
    points: [
      "End-to-end voice agent: speech to text, a textbook-grounded LLM answer, then text to speech, with a Whisper fallback.",
      "RAG over FSc Biology textbooks using pgvector retrieval and page-level citations.",
      "Vision-augmented ingest that captions figures and tables for diagram-aware answers.",
    ],
    tags: ["FastAPI", "Next.js", "Groq", "Supabase pgvector", "Docker"],
    links: [
      { label: "Demo video", href: "https://drive.google.com/file/d/1qNwxJUkLA4E-aNBx69MputGQ2Z6EKKOT/view?usp=sharing" },
      { label: "Code", href: "https://github.com/muaz-nadeem/cohort-1-squad-himalaya---urdu-AI-tutor" },
    ],
  },
  {
    title: "ClipSeek",
    subtitle: "Natural-language video search",
    image: "/assets/portfolio/clipseek.webp",
    imageAlt: "ClipSeek landing page with a product preview of video search",
    highlight: { value: "4.27×", label: "faster indexing on GPU vs local" },
    points: [
      "Describe a moment in plain words and jump to the matching, timestamped clip.",
      "Combines YOLOv8 detection, ByteTrack tracking and CLIP embeddings.",
      "Background pipeline with frame sampling, deduplication and batched embeddings: 22.6s vs 96.2s on a sample video.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "YOLOv8", "CLIP"],
    links: [
      { label: "Demo video", href: "https://drive.google.com/file/d/1qcB_KULgVPdBhNFg8s_A-XR3EVKfEYQQ/view?usp=sharing" },
      { label: "Code", href: "https://github.com/muaz-nadeem/clipseek" },
    ],
  },
  {
    title: "Company Research Agent",
    subtitle: "Multi-agent research pipeline",
    image: "/assets/portfolio/company-research-agent.webp",
    imageAlt: "Company research brief with its sources listed beside it",
    highlight: { value: "4", label: "cooperating LangGraph agents" },
    points: [
      "Clarity, Research, Validator and Synthesis agents with conditional routing and human-in-the-loop clarification.",
      "Confidence scoring from 0 to 10, with up to three research retry loops.",
      "FastAPI backend with SSE streaming and persistent, thread-based conversations.",
    ],
    tags: ["LangGraph", "FastAPI", "Tavily", "Postgres", "Supabase"],
    links: [{ label: "Code", href: "https://github.com/muaz-nadeem/company-research-agent" }],
  },
  {
    title: "CI/CD Pipeline on AWS",
    subtitle: "Dockerized multi-service deployment",
    image: "/assets/portfolio/cicd-pipeline.svg",
    imageAlt: "Pipeline diagram: push, lint and tests, Docker build, AWS ECR, then three EC2 environments",
    highlight: { value: "3", label: "AWS EC2 environments" },
    points: [
      "GitHub Actions pipelines that lint, test, build and deploy a React and Node.js app to dev, testing and staging.",
      "Images pushed to AWS ECR, with IAM roles for credential-free pulls.",
      "Branch protection everywhere and email alerts on success or failure.",
    ],
    tags: ["GitHub Actions", "Docker", "AWS EC2", "AWS ECR", "Node.js"],
    links: [],
  },
];

export type ShortProject = { title: string; desc: string; stack: string; href?: string; note?: string };

/** Listed under the main projects on the homepage, and on the all-projects page. */
export const MORE_PROJECTS: ShortProject[] = [
  {
    title: "Quran Chat",
    desc: "Cross-platform app that streams AI answers about the Quran with verse references.",
    stack: "React Native, Expo, Supabase",
    href: "https://github.com/muaz-nadeem/quran-chat-app",
  },
  {
    title: "Rizq Rescue Agent",
    desc: "Voice agent connecting restaurants and NGOs so surplus food reaches people in need.",
    stack: "Gemini, ElevenLabs, FastAPI",
  },
  {
    title: "InterviewIQ",
    desc: "Interview prep with live transcription, generated question banks and progress tracking.",
    stack: "Next.js, FastAPI, Groq Whisper",
  },
];

/** Everything on /projects after the main projects. */
export const PROJECT_GROUPS: { title: string; projects: ShortProject[] }[] = [
  {
    title: "AI products",
    projects: [
      ...MORE_PROJECTS,
      {
        title: "MockMate",
        desc: "Mock interviews held by voice with an AI interviewer, then scored feedback on the transcript.",
        stack: "Next.js, Vapi, Gemini, Firebase",
        href: "https://github.com/muaz-nadeem/mockmate-AI",
      },
      {
        title: "Pulse",
        desc: "Productivity app that plans your day around tasks and mood, with a Chrome extension that blocks distractions.",
        stack: "Next.js, Supabase, Gemini, Chrome extension",
        href: "https://github.com/muaz-nadeem/PULSE-AI-PROJECT",
      },
      {
        title: "Homework Problem Solver",
        desc: "Solves a homework problem step by step, explains the key concepts and generates similar practice questions.",
        stack: "React, TypeScript, Express, Gemini, Prisma",
        href: "https://github.com/muaz-nadeem/adaptive-learning-path-generator",
      },
    ],
  },
  {
    title: "Internship and university work",
    projects: [
      {
        title: "AI E-commerce Platform",
        desc: "Online store with AI product comparison and recommendations, plus a chatbot for finding products.",
        stack: "Full stack, AI chatbot",
        note: "Netroots Technology",
      },
      {
        title: "Shoe Brand ERP",
        desc: "ERP system covering a shoe brand's core operations and business data.",
        stack: "Full stack, ERP",
        note: "Netroots Technology",
      },
      {
        title: "Company Website Redesign",
        desc: "Redesigned a 15-page production website, with SEO, accessibility and performance work.",
        stack: "React, Tailwind CSS",
        note: "Software Productivity Strategists",
      },
      {
        title: "ORIC Dashboard",
        desc: "University dashboard where 100+ professors display their research.",
        stack: "Web app",
        note: "Microsoft Club GIKI",
      },
    ],
  },
  {
    title: "Full stack and course projects",
    projects: [
      {
        title: "Fleet Management App",
        desc: "Ride booking with live map tracking, and separate areas for customers, drivers and admins.",
        stack: "Flask, PostgreSQL, Leaflet, Bootstrap",
      },
      {
        title: "Ride Service App",
        desc: "Ride-hailing app with map-based booking for riders and drivers, built for a databases course.",
        stack: "React, Flask, PostgreSQL, Leaflet",
        href: "https://github.com/muaz-nadeem/DBMS-Project---Ride-Service-Application",
        note: "Team project",
      },
      {
        title: "Relative Grading System",
        desc: "Instructors upload scores as CSV, choose relative or absolute grading, and review grade insights.",
        stack: "Flask, SQLAlchemy, pandas, SciPy",
      },
      {
        title: "Cash Flow Minimizer",
        desc: "Settles debts within a group using as few payments as possible, with undo, redo and saved history.",
        stack: "C++, graphs, binary search tree",
        href: "https://github.com/muaz-nadeem/cash_flow_minimizer",
      },
    ],
  },
  {
    title: "Early C++ programs",
    projects: [
      {
        title: "Strategic Five",
        desc: "Two-player strategy game on a 25-square board.",
        stack: "C++",
        href: "https://github.com/muaz-nadeem/strategic-five-game-cpp",
      },
      { title: "Tic-Tac-Toe", desc: "The classic game, played in the terminal.", stack: "C++", href: "https://github.com/muaz-nadeem/tic-tac-toe-cpp" },
      { title: "Hangman", desc: "Word-guessing game for the terminal.", stack: "C++", href: "https://github.com/muaz-nadeem/hangman-game-cpp" },
      { title: "Spinning Donut", desc: "A rotating 3D donut drawn with text characters.", stack: "C++", href: "https://github.com/muaz-nadeem/spinning-donut-cpp" },
    ],
  },
];

export const STATS = [
  { count: 13, suffix: "+", label: "Projects built" },
  { count: 3, suffix: "", label: "Research and engineering internships" },
  { count: 5, suffix: "", label: "Podium finishes" },
  { count: 100, suffix: "+", label: "Professors served by my university software" },
];

export const EXPERIENCE = [
  {
    date: "Jul 2026 – Sep 2026",
    title: "Research Intern",
    company: "University of Europe for Applied Sciences, Potsdam, Germany",
    points: [
      "Contributed to research with papers accepted at ASEC 2026 and the 2nd International Conference on Logistics (ICL 2027).",
      "Worked across AI, NLP, computer vision, IoT and optimization, through the full research cycle: literature review, problem formulation, methodology design, implementation, experiments and evaluation.",
      "Interpreted results, prepared papers and technical documentation, and communicated findings.",
    ],
  },
  {
    date: "Jul 2025 – Sep 2025",
    title: "Software Engineer Intern",
    company: "Software Productivity Strategists",
    points: [
      "Redesigned a 15-page production website with React and Tailwind CSS, improving Lighthouse Performance by 98% and SEO by 10%.",
      "Shipped SEO, accessibility and performance work in a 5-member team using Git branching and pull requests.",
    ],
  },
  {
    date: "Internship",
    title: "Software Engineering Intern",
    company: "Netroots Technology",
    points: [
      "Built an end-to-end e-commerce platform with an AI product comparison and recommendation engine, plus a chatbot for finding products in natural language.",
      "Developed a complete ERP system for a shoe brand, covering core operations and business data.",
    ],
  },
  {
    date: "2024 – Present",
    title: "Development & Marketing",
    company: "Microsoft Club GIKI",
    points: [
      "Developed university software, including the ORIC Dashboard where 100+ professors display their research.",
      "Co-headed a 36-hour inter-university hackathon with 130+ participants, from planning and sponsors to event-day logistics.",
      "Led promotion with a team of 10, raising signups by 40% over the previous year.",
    ],
  },
];

export const ACHIEVEMENTS = [
  { place: "1st", title: "Skillo AI Developer Challenge", detail: "Ranked first among 400+ participants" },
  { place: "2nd", title: "Comeback Pakistan", detail: "Among 15 teams and 60+ builders, with Uraan" },
  { place: "2nd", title: "ICPC Regionals Onsite 2025", detail: "Among 20+ GIKI teams, and 21st of 100+ teams regionally" },
  { place: "2nd", title: "Agentic AI Hackathon 2025", detail: "Runner-up, hosted by GDGOC GIKI" },
  { place: "3rd", title: "Hack at GIKI 2026", detail: "AI hackathon with 50+ participants" },
];
