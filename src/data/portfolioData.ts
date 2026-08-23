import { Skill, Project, Service, TimelineItem } from '../types';
import aiThumb from '../assets/images/ai_dashboard_thumb_1787405038435.jpg';
import ecommThumb from '../assets/images/ecommerce_thumb_1787405057412.jpg';
import kundanThumb from '../assets/images/kundan_profile_1787405021665.jpg';

export const PERSONAL_INFO = {
  name: 'Kundan Kumar',
  role: 'Software Developer & Prompt Engineer',
  studentStatus: 'BCA 2nd Year Student',
  college: 'Swami Vivekananda University (SVU), Barrackpore',
  location: 'Barrackpore, Kolkata, West Bengal, India',
  email: 'kundanmahato14499@gmail.com',
  bio: 'Passionate BCA student and aspiring software developer focused on building modern web experiences, intelligent applications, and creative solutions using programming, AI, and prompt engineering.',
  aboutSummary:
    'I am Kundan Kumar, a BCA 2nd-year student at SVU Barrackpore with a strong interest in software development, web technologies, Python, C programming, and AI prompt engineering. I love transforming complex ideas into clean, functional, and visually striking software products.',
  stats: [
    { label: 'Academic Standing', value: '2nd Year', sub: 'BCA @ SVU Barrackpore' },
    { label: 'Core Technologies', value: '5+', sub: 'C, Python, JS, Web, AI' },
    { label: 'Portfolio Projects', value: '10+', sub: 'Web, AI & Interactive' },
    { label: 'Code Passion', value: '100%', sub: 'Continuous Learning' },
  ],
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'mailto:kundanmahato14499@gmail.com',
  },
};

export const SKILLS_DATA: Skill[] = [
  {
    id: 'c-lang',
    name: 'C Programming',
    category: 'programming',
    level: 88,
    iconName: 'Terminal',
    description: 'Pointers, memory management, data structures, algorithms, and modular procedural code.',
    yearsOrExp: 'Core Foundation',
    badge: 'Algorithms & Logic',
    highlight: 'Data Structures & Algorithmic problem solving in C',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    level: 90,
    iconName: 'Code2',
    description: 'OOP concepts, scripting, automation, data handling, and AI API integration workflows.',
    yearsOrExp: 'Advanced Scripting',
    badge: 'Automation & Logic',
    highlight: 'Scripting, backend logic, and generative AI prompt pipelines',
  },
  {
    id: 'web-development',
    name: 'Web Development (HTML5, CSS3, JS, React, Node.js, MongoDB)',
    category: 'web',
    level: 95,
    iconName: 'Layout',
    description: 'Full-stack web engineering combining semantic HTML5, modern CSS3/Tailwind, JavaScript (ES6+), React frontend architecture, Node.js backend services, and MongoDB database management.',
    yearsOrExp: 'Full-Stack Ecosystem',
    badge: 'HTML5 • CSS3 • JS • React • Node.js • MongoDB',
    highlight: 'End-to-end full-stack web applications with modern frontend & backend integration',
  },
  {
    id: 'prompt-eng',
    name: 'Prompt Engineering & AI',
    category: 'ai',
    level: 94,
    iconName: 'Bot',
    description: 'Chain-of-thought prompting, LLM integration, agentic workflows, few-shot conditioning, and AI tools.',
    yearsOrExp: 'GenAI & Workflows',
    badge: 'AI Systems',
    highlight: 'System prompt design, few-shot tuning, and AI tool chaining',
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'ai-automation-dashboard',
    title: 'AI Automation Dashboard',
    subtitle: 'Intelligent Workflow & Prompt Productivity Suite',
    description:
      'A futuristic AI-powered dashboard concept engineered for multi-agent automation, prompt batch testing, live token metrics, and automated workflow orchestrations.',
    image: aiThumb,
    tags: ['Python', 'AI Integration', 'Prompt Engineering', 'JavaScript', 'Tailwind CSS'],
    featured: true,
    demoType: 'dashboard',
    liveUrl: '#demo',
    githubUrl: 'https://github.com',
    highlights: [
      'Interactive pipeline builder with visual automation nodes',
      'Real-time prompt playground with multi-model response comparison',
      'Telemetry graphs tracking inference latency and token optimization',
    ],
    metrics: [
      { label: 'Prompt Efficiency', value: '+45%' },
      { label: 'Workflow Speed', value: '3.2x' },
    ],
  },
  {
    id: 'e-commerce-store',
    title: 'Modern E-Commerce Website',
    subtitle: 'Cyber & Tech Luxury Storefront with Cart System',
    description:
      'A high-performance responsive shopping web application featuring dynamic product catalog filtering, interactive cart state management, animated checkout simulation, and smooth transitions.',
    image: ecommThumb,
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design', 'State Management'],
    featured: true,
    demoType: 'ecommerce',
    liveUrl: '#demo',
    githubUrl: 'https://github.com',
    highlights: [
      'Dynamic product cards with quick-view modal and rating breakdowns',
      'Client-side persistent cart with price recalculations and coupon codes',
      'Ultra-responsive mobile layout with bottom navigation drawer',
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '98/100' },
      { label: 'Load Time', value: '<0.4s' },
    ],
  },
  {
    id: 'portfolio-website',
    title: 'Kundan Kumar Portfolio',
    subtitle: 'Ultra-Modern Developer Showcase & Canvas Engine',
    description:
      'This personal portfolio engineered with 60fps interactive HTML Canvas particles, glassmorphism design system, multi-palette theme presets, 3D tilt cards, and downloadable resume builder.',
    image: kundanThumb,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Canvas 2D', 'Responsive UI'],
    featured: false,
    demoType: 'portfolio',
    liveUrl: '#',
    githubUrl: 'https://github.com',
    highlights: [
      'Interactive Canvas physics with cursor gravity and touch particle trails',
      'Instant color theme changer with 5 high-contrast cyber palettes',
      'Fully responsive zero-dependency architecture for blazing fast delivery',
    ],
    metrics: [
      { label: 'Animation FPS', value: '60 FPS' },
      { label: 'Accessibility', value: '100%' },
    ],
  },
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description:
      'End-to-end modern web applications built with semantic HTML5, robust CSS architecture, and performant JavaScript logic tailored to user needs.',
    icon: 'Globe',
    features: ['Semantic architecture & SEO', 'Fast page loading speeds', 'Clean code structure', 'Cross-browser compatibility'],
    popular: true,
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    description:
      'Crafting pixel-perfect, interactive, and responsive user interfaces with glassmorphism, micro-interactions, and state-of-the-art styling.',
    icon: 'LayoutGrid',
    features: ['Mobile-first responsiveness', 'Tailwind & modern CSS styling', 'Interactive state management', 'Accessible WCAG compliance'],
  },
  {
    id: 'python-dev',
    title: 'Python Development',
    description:
      'Developing automated scripts, algorithmic logic, data processing workflows, and backend API utilities using Python.',
    icon: 'Terminal',
    features: ['Automation & web scraping scripts', 'Algorithmic problem solving', 'File & data transformation', 'API integration'],
  },
  {
    id: 'ai-prompt-eng',
    title: 'AI & Prompt Engineering',
    description:
      'Designing structured prompt systems, chain-of-thought reasoning templates, and AI workflow optimizations for LLMs.',
    icon: 'Cpu',
    features: ['System prompt architecture', 'Few-shot example conditioning', 'LLM output formatting & parsing', 'Agentic workflow design'],
    popular: true,
  },
  {
    id: 'ui-ux-design',
    title: 'UI / UX Design',
    description:
      'Creating modern, aesthetically pleasing visual layouts with intuitive user journeys, high contrast typography, and dark/light modes.',
    icon: 'Sparkles',
    features: ['Dark & light cyber aesthetics', 'Design system consistency', 'Micro-interactions & transitions', 'User-centric navigation'],
  },
  {
    id: 'portfolio-dev',
    title: 'Portfolio Development',
    description:
      'Building standout, animated personal portfolios for developers, creators, and students that captivate recruiters and clients.',
    icon: 'Briefcase',
    features: ['Interactive particle backgrounds', '3D tilt cards & typing effects', 'Printable resume modals', 'High-speed hosting setup'],
  },
];

export const EDUCATION_TIMELINE: TimelineItem[] = [
  {
    id: 'bca-svu',
    period: '2023 — Present',
    title: 'BCA (Bachelor of Computer Applications) — 2nd Year',
    institution: 'Swami Vivekananda University (SVU)',
    location: 'Barrackpore, Kolkata, West Bengal',
    description:
      'Undergoing comprehensive degree coursework in core computer science, software engineering principles, database systems, object-oriented concepts, and computational mathematics.',
    skills: ['Operating Systems', 'Data Structures', 'Database Management (DBMS)', 'Software Engineering'],
    badge: 'Undergraduate Degree',
    status: 'In Progress',
  },
  {
    id: 'programming-core',
    period: 'Foundations & Continuous',
    title: 'Programming Foundations: C & Python',
    institution: 'Hands-on Coding & Academic Labs',
    location: 'Barrackpore, Kolkata',
    description:
      'Mastered algorithmic logic, memory pointers, struct arrays in C, alongside object-oriented design, modular programming, and automation scripting in Python.',
    skills: ['C Language', 'Memory Management', 'Python 3', 'OOP Concepts', 'Algorithm Design'],
    badge: 'Core Programming',
    status: 'Continuous',
  },
  {
    id: 'web-development',
    period: 'Modern Tech Stack',
    title: 'Modern Web Development Mastery',
    institution: 'Self-Directed & Project Labs',
    location: 'Kolkata, India',
    description:
      'Engineered multiple responsive web interfaces applying semantic HTML5, modern CSS3 animations, Flexbox/Grid architectures, and modern JavaScript (ES6+).',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'DOM Manipulation', 'Responsive UX', 'Tailwind CSS'],
    badge: 'Frontend Engineering',
    status: 'Completed',
  },
  {
    id: 'ai-prompt-engineering',
    period: 'Emerging Technologies',
    title: 'AI & Prompt Engineering Specialization',
    institution: 'Applied AI Research & Tool Workflows',
    location: 'Online / Lab',
    description:
      'Exploring generative AI models, structured reasoning prompts, automated coding assistance, and intelligent developer tooling pipelines.',
    skills: ['Prompt Engineering', 'Generative AI', 'System Prompts', 'Workflow Automation'],
    badge: 'Specialization',
    status: 'Continuous',
  },
];

