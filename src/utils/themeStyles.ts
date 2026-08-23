import { ThemeColor, ThemeMode } from '../types';

export const THEME_PALETTES: {
  id: ThemeColor;
  label: string;
  dotColor: string;
  badgeBg: string;
  gradientText: string;
  accentBorder: string;
  glowShadow: string;
  primaryButton: string;
  heroHighlight: string;
  chipActive: string;
}[] = [
  {
    id: 'cyan',
    label: 'Cyber Cyan',
    dotColor: '#06b6d4',
    badgeBg: 'bg-white/5 border border-white/10 text-cyan-400 backdrop-blur-md',
    gradientText: 'from-cyan-400 via-teal-300 to-purple-400',
    accentBorder: 'border-white/10 hover:border-cyan-500/50',
    glowShadow: 'shadow-[0_0_30px_rgba(6,182,212,0.25)]',
    primaryButton: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/20',
    heroHighlight: 'text-cyan-400',
    chipActive: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/80',
  },
  {
    id: 'purple',
    label: 'Neon Purple',
    dotColor: '#a855f7',
    badgeBg: 'bg-white/5 border border-white/10 text-purple-400 backdrop-blur-md',
    gradientText: 'from-purple-400 via-fuchsia-300 to-cyan-400',
    accentBorder: 'border-white/10 hover:border-purple-500/50',
    glowShadow: 'shadow-[0_0_30px_rgba(168,85,247,0.25)]',
    primaryButton: 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-500/20',
    heroHighlight: 'text-purple-400',
    chipActive: 'bg-purple-500/20 text-purple-300 border-purple-400/80',
  },
  {
    id: 'emerald',
    label: 'Emerald Matrix',
    dotColor: '#10b981',
    badgeBg: 'bg-white/5 border border-white/10 text-emerald-400 backdrop-blur-md',
    gradientText: 'from-emerald-400 via-teal-300 to-cyan-400',
    accentBorder: 'border-white/10 hover:border-emerald-500/50',
    glowShadow: 'shadow-[0_0_30px_rgba(16,185,129,0.25)]',
    primaryButton: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20',
    heroHighlight: 'text-emerald-400',
    chipActive: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/80',
  },
  {
    id: 'amber',
    label: 'Sunset Amber',
    dotColor: '#f59e0b',
    badgeBg: 'bg-white/5 border border-white/10 text-amber-400 backdrop-blur-md',
    gradientText: 'from-amber-400 via-orange-300 to-rose-400',
    accentBorder: 'border-white/10 hover:border-amber-500/50',
    glowShadow: 'shadow-[0_0_30px_rgba(245,158,11,0.25)]',
    primaryButton: 'bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-white shadow-lg shadow-amber-500/20',
    heroHighlight: 'text-amber-400',
    chipActive: 'bg-amber-500/20 text-amber-300 border-amber-400/80',
  },
  {
    id: 'blue',
    label: 'Oceanic Blue',
    dotColor: '#3b82f6',
    badgeBg: 'bg-white/5 border border-white/10 text-blue-400 backdrop-blur-md',
    gradientText: 'from-blue-400 via-cyan-300 to-indigo-400',
    accentBorder: 'border-white/10 hover:border-blue-500/50',
    glowShadow: 'shadow-[0_0_30px_rgba(59,130,246,0.25)]',
    primaryButton: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20',
    heroHighlight: 'text-blue-400',
    chipActive: 'bg-blue-500/20 text-blue-300 border-blue-400/80',
  },
];

export function getThemeConfig(themeColor: ThemeColor) {
  return THEME_PALETTES.find((p) => p.id === themeColor) || THEME_PALETTES[0];
}
