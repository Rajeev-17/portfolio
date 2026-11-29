export type SkillGroup = {
  title: string;
  skills: string[];
};

export type PortfolioProject = {
  name: string;
  category: string;
  summary: string;
  details: string[];
  stack: string[];
  accent: "coral" | "blue" | "gold" | "violet";
  featured?: boolean;
  liveUrl?: string;
  repositoryUrl?: string;
};

export type TimelineEntry = {
  title: string;
  organization: string;
  date: string;
  description: string;
  kind: "leadership" | "achievement" | "education";
};

export const portfolio = {
  name: "Rajeev Singh",
  initials: "RS",
  role: "Web Developer · MERN Stack · Web3 & Generative AI",
  location: "India",
  email: "rajeevsingh6994@gmail.com",
  phone: "8383077856",
  summary:
    "Technology-driven B.Tech student and aspiring full-stack developer, building modern web applications with React, JavaScript, Node.js, Express, MongoDB, and REST APIs. Curious about scalable products, Web3, and generative AI.",
  introduction:
    "I’m Rajeev, a developer who enjoys turning curious ideas into useful things on the web. I work across the stack, from considered interfaces to the APIs and data behind them, and I’m currently exploring computer vision, Web3, and generative AI.",
  availability: "Open to internships and collaborative projects",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/rajeev17", handle: "rajeev17" },
    { label: "GitHub", href: "https://github.com/Rajeev-17", handle: "Rajeev-17" },
  ],
  skills: [
    { title: "Frontend", skills: ["React.js", "Vite", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Responsive design", "Framer Motion"] },
    { title: "Backend & data", skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MongoDB Atlas"] },
    { title: "AI & Web3", skills: ["Generative AI", "Hugging Face API", "Computer vision", "Web3 fundamentals", "Blockchain concepts"] },
    { title: "Tools & languages", skills: ["Git", "GitHub", "VS Code", "Postman", "Canva", "Java", "C++"] },
  ] satisfies SkillGroup[],
  projects: [
    {
      name: "AI Media Detector",
      category: "AI · Computer vision",
      summary: "A media analysis experience for identifying potentially AI-generated images and videos.",
      details: ["Integrated Hugging Face inference and computer-vision models.", "Explored ViT and CLIP approaches with a fallback model architecture.", "Designed a focused upload-and-analysis interface."],
      stack: ["React.js", "Node.js", "Hugging Face API", "AI / ML"],
      accent: "coral",
      featured: true,
    },
    {
      name: "ITI Admin Panel",
      category: "Full stack · Administration",
      summary: "An admin application for technician registration and record management.",
      details: ["Built Node.js and Express APIs for application data.", "Connected MongoDB Atlas for persistent storage.", "Added Cloudinary image uploads to a Vite and React frontend."],
      stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
      accent: "blue",
    },
    {
      name: "Versatile Website Builder",
      category: "Frontend · Product concept",
      summary: "A responsive website-builder concept shaped around reusable parts and flexible layouts.",
      details: ["Created reusable interface components.", "Focused on clear frontend architecture and customization.", "Designed responsive layouts with a practical user flow."],
      stack: ["React.js", "JavaScript", "Tailwind CSS"],
      accent: "gold",
    },
    {
      name: "Tosa UI/UX Library",
      category: "Design systems · UI",
      summary: "A reusable component-library concept for consistent, developer-friendly interfaces.",
      details: ["Developed reusable frontend patterns.", "Applied responsive design across components.", "Focused on consistent, approachable UI/UX."],
      stack: ["React", "UI / UX", "Frontend"],
      accent: "violet",
    },
    {
      name: "Smart Itinerary Planner",
      category: "Web · Travel",
      summary: "A travel-planning concept for bringing personalized trips, destinations, and activities together.",
      details: ["Explored a personalized trip-planning flow.", "Organized destinations and activities into a clear itinerary."],
      stack: ["JavaScript", "Web development", "UI / UX"],
      accent: "blue",
    },
    {
      name: "Adventure Travel Website",
      category: "Frontend · Travel",
      summary: "A responsive travel website concept designed around an immersive browsing experience.",
      details: ["Designed a modern adventure-travel interface.", "Prioritized responsive layouts and visual storytelling."],
      stack: ["Frontend", "Responsive UI", "Web design"],
      accent: "coral",
    },
  ] as PortfolioProject[],
  timeline: [
    {
      title: "Vice President",
      organization: "Technovate Coding Club · Sunder Deep Engineering College",
      date: "2023 — Present",
      description: "Contributes to technical activities, student engagement, coding events, and community initiatives.",
      kind: "leadership",
    },
    {
      title: "3rd place · Hack With Uttar Pradesh",
      organization: "National-level hackathon · Chandigarh University, Lucknow",
      date: "Hackathon recognition",
      description: "Placed third among teams from across India, presenting a technology-focused solution in a competitive setting.",
      kind: "achievement",
    },
    {
      title: "Bachelor of Technology (B.Tech)",
      organization: "Sunder Deep Engineering College",
      date: "2023 — 2027",
      description: "Current aggregate: approximately 69.89%. Relevant areas include web development, software engineering, database management, data structures and algorithms, and computer science fundamentals.",
      kind: "education",
    },
  ] satisfies TimelineEntry[],
  experienceHighlights: [
    "Core contributor to the Technovate Coding Club and student technology community.",
    "Helped with hackathon planning, event branding, technical activities, and promotion.",
    "Hands-on experience with computer vision, third-party APIs, and cloud integrations.",
  ],
  interests: ["Full-stack development", "Web3", "Generative AI", "AI-powered applications", "Modern UI/UX", "Blockchain", "Developer tools"],
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
