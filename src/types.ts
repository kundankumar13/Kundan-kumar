export type ThemeColor = 'cyan' | 'purple' | 'emerald' | 'amber' | 'blue';

export type ThemeMode = 'dark' | 'light';

export interface Skill {
  id: string;
  name: string;
  category: 'programming' | 'web' | 'ai' | 'tools';
  level: number; // 0 to 100
  iconName: string;
  description: string;
  yearsOrExp: string;
  badge: string;
  highlight: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  featured: boolean;
  demoType: 'dashboard' | 'ecommerce' | 'portfolio';
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  popular?: boolean;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  location?: string;
  description: string;
  skills: string[];
  badge: string;
  status: 'In Progress' | 'Completed' | 'Continuous';
  score?: string;
  coursework?: string[];
  achievements?: string[];
  semesterScores?: { semester: string; score: string; status?: string }[];
}

