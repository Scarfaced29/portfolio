export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  avatar?: string;
}

export interface Skill {
  name: string;
  level: number; // 1-5
  category: 'language' | 'framework' | 'tool' | 'ai' | 'hardware';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  image?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  type: 'education' | 'work' | 'project' | 'leadership';
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

// ============================================
// EDIT THIS FILE TO CUSTOMIZE YOUR PORTFOLIO
// ============================================

export const personalInfo: PersonalInfo = {
  name: "Alex Chen",
  title: "ECE Student • Programmer • AI Enthusiast",
  tagline: "Building intelligent systems at the intersection of hardware and software.",
  email: "alex.chen@university.edu",
  github: "https://github.com/alexchen",
  linkedin: "https://linkedin.com/in/alexchen",
  location: "San Francisco, CA",
};

export const skills: Skill[] = [
  { name: "Python", level: 5, category: "language" },
  { name: "TypeScript", level: 4, category: "language" },
  { name: "C/C++", level: 4, category: "language" },
  { name: "JavaScript", level: 4, category: "language" },
  { name: "Rust", level: 3, category: "language" },
  { name: "Go", level: 2, category: "language" },
  
  { name: "React", level: 4, category: "framework" },
  { name: "Next.js", level: 3, category: "framework" },
  { name: "Node.js", level: 4, category: "framework" },
  { name: "PyTorch", level: 3, category: "framework" },
  { name: "TensorFlow", level: 2, category: "framework" },
  { name: "Tailwind CSS", level: 4, category: "framework" },
  
  { name: "Git", level: 5, category: "tool" },
  { name: "Docker", level: 3, category: "tool" },
  { name: "Linux/Unix", level: 4, category: "tool" },
  { name: "VS Code", level: 5, category: "tool" },
  { name: "Figma", level: 3, category: "tool" },
  { name: "Postman", level: 3, category: "tool" },
  
  { name: "LLM Prompt Engineering", level: 4, category: "ai" },
  { name: "RAG Systems", level: 3, category: "ai" },
  { name: "Computer Vision", level: 3, category: "ai" },
  { name: "Model Fine-tuning", level: 2, category: "ai" },
  { name: "AI Agents/Workflows", level: 4, category: "ai" },
  
  { name: "Arduino/ESP32", level: 4, category: "hardware" },
  { name: "PCB Design (KiCad)", level: 3, category: "hardware" },
  { name: "Circuit Analysis", level: 4, category: "hardware" },
  { name: "Digital Logic Design", level: 4, category: "hardware" },
  { name: "Signal Processing", level: 3, category: "hardware" },
  { name: "FPGA (Verilog)", level: 2, category: "hardware" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "AI Code Review Assistant",
    description: "A VS Code extension that uses LLMs to provide intelligent code reviews, suggesting improvements for performance, security, and best practices. Integrates with GitHub Actions for automated PR reviews.",
    techStack: ["TypeScript", "VS Code API", "OpenAI API", "GitHub Actions"],
    githubUrl: "https://github.com/alexchen/ai-code-review",
    liveUrl: "https://marketplace.visualstudio.com/items?itemName=alexchen.ai-code-review",
    featured: true,
  },
  {
    id: "2",
    title: "Embedded ML on ESP32",
    description: "Deployed a quantized TensorFlow Lite model for keyword spotting on an ESP32 microcontroller. Optimized model size from 500KB to 45KB with <2% accuracy loss using post-training quantization.",
    techStack: ["C++", "TensorFlow Lite", "ESP32", "PlatformIO", "Python"],
    githubUrl: "https://github.com/alexchen/esp32-kws",
    featured: true,
  },
  {
    id: "3",
    title: "Real-time Collaborative Editor",
    description: "A Google Docs-like collaborative text editor using WebRTC for peer-to-peer communication and CRDTs for conflict resolution. Supports offline editing and presence indicators.",
    techStack: ["React", "TypeScript", "WebRTC", "Yjs", "Node.js"],
    githubUrl: "https://github.com/alexchen/collab-editor",
    liveUrl: "https://collab-editor-demo.vercel.app",
    featured: false,
  },
  {
    id: "4",
    title: "Smart Home Automation Hub",
    description: "Custom PCB design for a home automation controller running ESPHome. Controls 16 relays, reads 8 sensor inputs, and communicates via MQTT. Designed in KiCad, manufactured via JLCPCB.",
    techStack: ["KiCad", "ESPHome", "MQTT", "Home Assistant", "C++"],
    githubUrl: "https://github.com/alexchen/smart-home-hub",
    featured: false,
  },
  {
    id: "5",
    title: "RISC-V Pipeline Simulator",
    description: "Educational tool visualizing a 5-stage RISC-V pipeline with hazard detection and forwarding. Built for computer architecture coursework, includes cycle-accurate simulation and assembly parser.",
    techStack: ["Rust", "WebAssembly", "React", "Verilog"],
    githubUrl: "https://github.com/alexchen/riscv-sim",
    liveUrl: "https://riscv-sim.vercel.app",
    featured: false,
  },
  {
    id: "6",
    title: "AI Research Paper Summarizer",
    description: "A RAG-powered tool that fetches arXiv papers, chunks them, and generates structured summaries with key contributions, methodology, and results. Uses vector embeddings for semantic search.",
    techStack: ["Python", "LangChain", "ChromaDB", "OpenAI", "Streamlit"],
    githubUrl: "https://github.com/alexchen/paper-summarizer",
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    role: "B.S. Electrical & Computer Engineering",
    company: "University of California, Berkeley",
    period: "2024 — Present",
    description: [
      "First-year student focusing on embedded systems, machine learning, and computer architecture",
      "Relevant coursework: Data Structures, Digital Design, Signals & Systems, Intro to ML",
      "Member of IEEE Student Branch and ML@Berkeley",
      "GPA: 3.9/4.0",
    ],
    type: "education",
  },
  {
    id: "2",
    role: "Software Engineering Intern",
    company: "TechStart Inc.",
    period: "Summer 2024",
    description: [
      "Built internal developer tools using React and Node.js, reducing deployment time by 40%",
      "Implemented automated testing pipeline with GitHub Actions and Playwright",
      "Collaborated with senior engineers on code reviews and system design discussions",
    ],
    type: "work",
  },
  {
    id: "3",
    role: "Research Assistant — Embedded ML",
    company: "University Research Lab",
    period: "Spring 2024 — Present",
    description: [
      "Optimizing neural networks for microcontroller deployment (TinyML)",
      "Benchmarking quantization techniques on ARM Cortex-M and ESP32 platforms",
      "Co-authored a paper submitted to ICML 2025 TinyML Workshop",
    ],
    type: "project",
  },
  {
    id: "4",
    role: "Lead, Hardware Team",
    company: "Robotics Club",
    period: "2023 — 2024",
    description: [
      "Led a team of 8 students designing custom PCBs for autonomous robot competition",
      "Designed motor driver boards, sensor integration PCBs, and power distribution",
      "Team placed 3rd in regional IEEE Robotics Competition",
    ],
    type: "leadership",
  },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/alexchen", icon: "github" },
  { label: "LinkedIn", url: "https://linkedin.com/in/alexchen", icon: "linkedin" },
  { label: "Email", url: "mailto:alex.chen@university.edu", icon: "mail" },
  { label: "Twitter", url: "https://twitter.com/alexchen_dev", icon: "twitter" },
];

export const skillCategories = [
  { key: 'language', label: 'Languages', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { key: 'framework', label: 'Frameworks', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { key: 'tool', label: 'Tools', color: 'text-green-400', bg: 'bg-green-500/10' },
  { key: 'ai', label: 'AI/ML', color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { key: 'hardware', label: 'Hardware', color: 'text-red-400', bg: 'bg-red-500/10' },
] as const;

export const experienceTypeLabels: Record<Experience['type'], string> = {
  education: 'Education',
  work: 'Experience',
  project: 'Research',
  leadership: 'Leadership',
};

export const experienceTypeColors: Record<Experience['type'], string> = {
  education: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  work: 'bg-green-500/20 text-green-400 border-green-500/30',
  project: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  leadership: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
};
