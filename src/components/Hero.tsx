import React, { useState, useEffect, useRef } from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  Terminal,
  Code2,
  Cpu,
  Globe,
  Upload,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

interface HeroProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  onOpenResume: () => void;
  customProfilePhoto: string | null;
  onUploadCustomPhoto: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Hero: React.FC<HeroProps> = ({
  themeColor,
  themeMode,
  onOpenResume,
  customProfilePhoto,
  onUploadCustomPhoto,
}) => {
  const themeConfig = getThemeConfig(themeColor);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Typing effect roles with localStorage persistence and customization
  const DEFAULT_ROLES = [
    'Software Developer',
    'Prompt Engineer',
    'BCA 2nd Year Student',
    'Python & C Programmer',
    'Modern Web Creator',
  ];

  const [roles, setRoles] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kundan_portfolio_custom_roles_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_ROLES;
  });

  useEffect(() => {
    const handleRolesUpdate = () => {
      try {
        const saved = localStorage.getItem('kundan_portfolio_custom_roles_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setRoles(parsed);
          }
        }
      } catch (e) {}
    };

    window.addEventListener('roles-updated', handleRolesUpdate);
    window.addEventListener('storage', handleRolesUpdate);
    return () => {
      window.removeEventListener('roles-updated', handleRolesUpdate);
      window.removeEventListener('storage', handleRolesUpdate);
    };
  }, []);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);



  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length] || DEFAULT_ROLES[0];
    let timer: NodeJS.Timeout;

    if (!isDeleting && displayedText === currentRole) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(100);
    } else {
      timer = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? currentRole.substring(0, prev.length - 1) : currentRole.substring(0, prev.length + 1)
        );
        setTypingSpeed(isDeleting ? 40 : 90);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, typingSpeed, roles]);

  // 3D Card mouse movement effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // max tilt ~10 degrees
    setTilt({
      x: -(y / (rect.height / 2)) * 8,
      y: (x / (rect.width / 2)) * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const profileImageSrc = customProfilePhoto || '/src/assets/images/kundan_profile_1787405021665.jpg';

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start z-10 pr-0 lg:pr-6">
            {/* Top Status Pill */}
            <div
              id="hero-status-pill"
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium mb-6 backdrop-blur-md border ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-cyan-400'
                  : 'bg-white/80 border-slate-200 text-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>BCA Student @ SVU Barrackpore</span>
              <span className="text-slate-500">•</span>
              <span className={themeConfig.heroHighlight}>Available for Projects</span>
            </div>

            {/* Greeting & Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mb-4">
              <span className={`block mb-1 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                Hi, I'm
              </span>
              <span
                id="hero-name"
                className="font-extrabold bg-clip-text text-transparent inline-block transition-transform duration-300 hover:scale-105 hover:rotate-1 cursor-pointer select-none"
                style={{
                  backgroundImage: 'linear-gradient(135deg, rgba(6, 182, 212, 1) 0%, rgba(59, 130, 246, 1) 33%, rgba(168, 85, 247, 1) 66%, rgba(236, 72, 153, 1) 100%)',
                }}
              >
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Dynamic Role with Typing Effect & Mobile Responsive */}
            <div className="min-h-[2.5rem] flex flex-wrap items-center gap-x-2 gap-y-2 mb-6 w-full">
              <div className="text-sm sm:text-lg md:text-xl lg:text-2xl font-medium tracking-tight flex items-center flex-wrap">
                <span className={`mr-2 ${themeMode === 'dark' ? 'text-cyan-400/90' : 'text-cyan-700'}`}>
                  Software Developer &amp;
                </span>
                <span className={`font-mono font-bold ${themeConfig.heroHighlight}`}>
                  {displayedText}
                </span>
                <span className="inline-block w-0.5 h-4 sm:h-5 md:h-6 ml-1 bg-cyan-400 animate-pulse"></span>
              </div>
            </div>

            {/* Description */}
            <p
              id="hero-description"
              className={`text-base sm:text-lg max-w-xl leading-relaxed mb-8 ${
                themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Passionate BCA student focused on building modern web experiences, intelligent applications, and creative solutions using programming, AI, and prompt engineering.
            </p>

            {/* Hero Action Buttons */}
            <div id="hero-actions" className="flex flex-wrap gap-3 w-full sm:w-auto mb-10">
              <button
                id="btn-view-projects"
                onClick={scrollToProjects}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-95 ${themeConfig.primaryButton}`}
              >
                <span>VIEW PROJECTS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="btn-download-resume"
                onClick={onOpenResume}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer border backdrop-blur-sm hover:scale-105 active:scale-95 ${
                  themeMode === 'dark'
                    ? 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                    : 'bg-white/80 border-slate-300 text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>RESUME</span>
              </button>

              <button
                id="btn-contact-me"
                onClick={scrollToContact}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer border backdrop-blur-sm ${
                  themeMode === 'dark'
                    ? 'border-white/10 text-slate-300 hover:text-white hover:bg-white/10 bg-white/[0.03]'
                    : 'border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-400 bg-slate-50/50'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>CONTACT</span>
              </button>
            </div>

            {/* Quick Metrics Bar with Separate Cards */}
            <div
              id="hero-quick-metrics"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full"
            >
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all duration-300 hover:scale-[1.02] shadow-sm flex flex-col justify-between ${
                    themeMode === 'dark'
                      ? 'bg-white/[0.04] border-white/10 hover:border-white/25 hover:bg-white/[0.07] text-white'
                      : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-md text-slate-900'
                  }`}
                >
                  <span className={`text-2xl sm:text-3xl font-extrabold font-mono mb-1 ${themeConfig.heroHighlight}`}>
                    {stat.value}
                  </span>
                  <div>
                    <span className={`block text-xs font-bold ${themeMode === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                      {stat.label}
                    </span>
                    <span className={`block text-[11px] truncate ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {stat.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Animated Profile Card with Floating Badges */}
          <div className="lg:col-span-5 flex items-center justify-center z-10">
            <div
              ref={cardRef}
              id="hero-profile-card-wrapper"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="relative w-full max-w-[340px] sm:max-w-[380px] group"
            >
              {/* Outer Atmospheric Glow Halo Effect */}
              <div
                className="absolute -inset-4 bg-gradient-to-tr from-cyan-500 via-purple-500 to-blue-500 rounded-[40px] blur-xl opacity-20 group-hover:opacity-40 transition-opacity"
              />

              {/* Main Profile Card Container (Boxless / Clean) */}
              <div
                id="hero-profile-card"
                className="relative rounded-[32px] p-2 transition-all duration-300"
              >
                {/* Card Header Tag */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span className={`text-xs font-mono font-medium ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                      Kundan Kumar • Portfolio
                    </span>
                  </div>
                  
                  {/* Photo upload toggle to let user upload or reset their photo */}
                  <label
                    htmlFor="photo-upload-input"
                    title="Change or upload custom photo"
                    className={`flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-xl border cursor-pointer transition-colors ${
                      themeMode === 'dark'
                        ? 'bg-white/10 border-white/15 text-slate-300 hover:text-white hover:bg-white/20'
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <Upload className="w-3 h-3" />
                    <span>Photo</span>
                    <input
                      id="photo-upload-input"
                      type="file"
                      accept="image/*"
                      onChange={onUploadCustomPhoto}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Profile Photo Frame with 24px inner radius */}
                <div className="relative aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-slate-800 border border-white/10 shadow-inner group/img">
                  <img
                    id="hero-profile-img"
                    src={profileImageSrc}
                    alt="Kundan Kumar - Software Developer"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-105"
                  />

                  {/* Gradient overlay at bottom for crisp depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex items-end p-5">
                    <div>
                      <div className="text-sm font-semibold text-cyan-400">Kundan Kumar</div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">BCA 2nd Year Student • SVU</div>
                    </div>
                  </div>
                </div>

                {/* Floating Atmospheric Badges Requested in Prompt */}
                {/* 1. Python Badge */}
                <div
                  id="badge-python"
                  className={`absolute -top-4 -right-4 px-4 py-2 rounded-2xl border backdrop-blur-xl shadow-xl flex items-center gap-2 text-xs font-bold transition-transform hover:scale-105 ${
                    themeMode === 'dark'
                      ? 'bg-white/10 border-white/20 text-white shadow-black/50'
                      : 'bg-white/95 border-yellow-300 text-slate-800 shadow-yellow-100'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></div>
                  <span>Python</span>
                </div>

                {/* 2. C Badge */}
                <div
                  id="badge-c"
                  className={`absolute top-24 -left-6 px-4 py-2 rounded-2xl border backdrop-blur-xl shadow-xl flex items-center gap-2 text-xs font-bold transition-transform hover:scale-105 ${
                    themeMode === 'dark'
                      ? 'bg-white/10 border-white/20 text-white shadow-black/50'
                      : 'bg-white/95 border-blue-300 text-slate-800 shadow-blue-100'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                  <span>C Expert</span>
                </div>

                {/* 3. AI Prompting Badge */}
                <div
                  id="badge-ai-prompt"
                  className={`absolute bottom-14 -right-6 px-4 py-2 rounded-2xl border backdrop-blur-xl shadow-xl flex items-center gap-2 text-xs font-bold transition-transform hover:scale-105 ${
                    themeMode === 'dark'
                      ? 'bg-white/10 border-white/20 text-white shadow-black/50'
                      : 'bg-white/95 border-purple-300 text-slate-800 shadow-purple-100'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
                  <span>AI Prompting</span>
                </div>

                {/* 4. Web Developer Badge */}
                <div
                  id="badge-web-dev"
                  className={`absolute -bottom-4 -left-4 px-4 py-2 rounded-2xl border backdrop-blur-xl shadow-xl flex items-center gap-2 text-xs font-bold transition-transform hover:scale-105 ${
                    themeMode === 'dark'
                      ? 'bg-white/10 border-white/20 text-white shadow-black/50'
                      : 'bg-white/95 border-emerald-300 text-slate-800 shadow-emerald-100'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span>Web Dev</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>


    </section>
  );
};
