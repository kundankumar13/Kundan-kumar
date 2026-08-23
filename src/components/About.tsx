import React, { useState } from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  GraduationCap,
  Sparkles,
  Terminal,
  Code2,
  Cpu,
  Flame,
  CheckCircle2,
  Compass,
  Laptop,
  Award,
} from 'lucide-react';

interface AboutProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ themeColor, themeMode, onOpenResume }) => {
  const themeConfig = getThemeConfig(themeColor);
  const [activeTab, setActiveTab] = useState<'overview' | 'terminal' | 'strengths'>('overview');

  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-cyan-400" />,
      title: 'BCA 2nd Year Student',
      desc: 'Swami Vivekananda University (SVU), Barrackpore, Kolkata',
    },
    {
      icon: <Code2 className="w-5 h-5 text-purple-400" />,
      title: 'Core Programming',
      desc: 'Strong algorithmic logic and memory control in C & Python',
    },
    {
      icon: <Laptop className="w-5 h-5 text-emerald-400" />,
      title: 'Modern Web Engineering',
      desc: 'Responsive, accessible, and fast web UIs with HTML5, CSS3, JS',
    },
    {
      icon: <Cpu className="w-5 h-5 text-amber-400" />,
      title: 'AI & Prompt Engineering',
      desc: 'Prompt structuring, LLM workflows, and intelligent automation',
    },
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-3 ${themeConfig.badgeBg}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover My Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            About{' '}
            <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
              Kundan Kumar
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Bridging foundational computer science principles with cutting-edge web technologies and generative AI.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Bio & Stats Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Primary Bio Card */}
            <div
              id="about-bio-card"
              className={`p-6 sm:p-8 rounded-3xl border hover-spin-border backdrop-blur-xl transition-all duration-300 ${
                themeMode === 'dark'
                  ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                  : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]'
              }`}
            >
              <h3 className={`text-xl font-bold mb-4 flex items-center gap-2.5 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                <Terminal className="w-5 h-5 text-cyan-400" />
                <span>Student, Developer & Tech Enthusiast</span>
              </h3>

              <p
                id="about-statement"
                className={`text-base leading-relaxed mb-6 ${
                  themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {PERSONAL_INFO.aboutSummary}
              </p>

              <p
                className={`text-sm leading-relaxed mb-6 ${
                  themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Currently pursuing my Bachelor of Computer Applications at SVU Barrackpore, I combine theoretical foundations with hands-on project engineering. Whether solving algorithmic challenges in C, automating pipelines in Python, or engineering high-performance web applications, I am committed to clean code and continuous growth.
              </p>

              {/* Highlights 2x2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                {highlights.map((h, i) => (
                  <div
                    key={i}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-colors ${
                      themeMode === 'dark'
                        ? 'bg-white/5 border-white/10 hover:border-cyan-500/30'
                        : 'bg-slate-50 border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-white/10 border border-white/10 flex-shrink-0">
                      {h.icon}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold ${themeMode === 'dark' ? 'text-slate-200' : 'text-slate-900'}`}>
                        {h.title}
                      </h4>
                      <p className={`text-[11px] leading-tight mt-0.5 ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                        {h.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Four Animated Key Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div
                id="stat-bca-year"
                className={`p-5 rounded-2xl border hover-spin-border text-center transition-all duration-300 hover:scale-105 ${
                  themeMode === 'dark'
                    ? 'bg-white/[0.04] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] text-white'
                    : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)] text-slate-900'
                }`}
              >
                <div className={`text-2xl sm:text-3xl font-extrabold font-mono mb-1 ${themeConfig.heroHighlight}`}>
                  2nd Year
                </div>
                <div className="text-xs font-semibold text-slate-400">BCA Candidate</div>
                <div className="text-[10px] text-slate-500 mt-0.5">SVU Barrackpore</div>
              </div>

              <div
                id="stat-technologies"
                className={`p-5 rounded-2xl border hover-spin-border text-center transition-all duration-300 hover:scale-105 ${
                  themeMode === 'dark'
                    ? 'bg-white/[0.04] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] text-white'
                    : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)] text-slate-900'
                }`}
              >
                <div className={`text-2xl sm:text-3xl font-extrabold font-mono mb-1 ${themeConfig.heroHighlight}`}>
                  5+
                </div>
                <div className="text-xs font-semibold text-slate-400">Technologies</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Core Mastery</div>
              </div>

              <div
                id="stat-projects"
                className={`p-5 rounded-2xl border hover-spin-border text-center transition-all duration-300 hover:scale-105 ${
                  themeMode === 'dark'
                    ? 'bg-white/[0.04] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] text-white'
                    : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)] text-slate-900'
                }`}
              >
                <div className={`text-2xl sm:text-3xl font-extrabold font-mono mb-1 ${themeConfig.heroHighlight}`}>
                  Projects
                </div>
                <div className="text-xs font-semibold text-slate-400">Growing Suite</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Active Builds</div>
              </div>

              <div
                id="stat-passion"
                className={`p-5 rounded-2xl border hover-spin-border text-center transition-all duration-300 hover:scale-105 ${
                  themeMode === 'dark'
                    ? 'bg-white/[0.04] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] text-white'
                    : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)] text-slate-900'
                }`}
              >
                <div className={`text-2xl sm:text-3xl font-extrabold font-mono mb-1 text-rose-400`}>
                  100%
                </div>
                <div className="text-xs font-semibold text-slate-400">Passion</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Code & AI Drive</div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Developer Terminal / Code Philosophy */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Terminal Window */}
            <div
              id="about-interactive-terminal"
              className={`rounded-3xl border overflow-hidden hover-spin-border backdrop-blur-xl shadow-2xl transition-all duration-300 ${
                themeMode === 'dark'
                  ? 'bg-[#020617]/90 border-white/10 shadow-black/80'
                  : 'bg-slate-900 text-white border-slate-700 shadow-slate-400/30'
              }`}
            >
              {/* Terminal Header */}
              <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                  <span className="text-xs font-mono text-slate-400 ml-2">kundan_developer.c</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-cyan-400 border border-white/10">
                  gcc -Wall -O2
                </span>
              </div>

              {/* Code Editor Body */}
              <div className="p-5 font-mono text-xs leading-relaxed text-slate-300 overflow-x-auto space-y-1">
                <div><span className="text-purple-400">#include</span> <span className="text-emerald-400">&lt;stdio.h&gt;</span></div>
                <div><span className="text-purple-400">#include</span> <span className="text-emerald-400">&lt;developer.h&gt;</span></div>
                <div className="text-slate-500 py-1">// Kundan Kumar — Software Developer & Prompt Engineer</div>
                <div>
                  <span className="text-blue-400">typedef struct</span> &#123;
                </div>
                <div className="pl-4">
                  <span className="text-amber-400">char*</span> name; <span className="text-slate-500">// "Kundan Kumar"</span>
                </div>
                <div className="pl-4">
                  <span className="text-amber-400">char*</span> education; <span className="text-slate-500">// "BCA 2nd Year @ SVU"</span>
                </div>
                <div className="pl-4">
                  <span className="text-amber-400">char*</span> skills[6]; <span className="text-slate-500">// "C", "Python", "HTML", "CSS", "JS", "AI"</span>
                </div>
                <div className="pl-4">
                  <span className="text-amber-400">int</span> passion; <span className="text-slate-500">// 100%</span>
                </div>
                <div>&#125; <span className="text-cyan-400">Developer</span>;</div>
                <div className="py-1"></div>
                <div>
                  <span className="text-blue-400">int</span> <span className="text-yellow-300">main</span>() &#123;
                </div>
                <div className="pl-4">
                  <span className="text-cyan-400">Developer</span> me = create_innovator();
                </div>
                <div className="pl-4">
                  <span className="text-yellow-300">while</span>(me.passion &gt; 0) &#123;
                </div>
                <div className="pl-8 text-emerald-300">
                  learn_new_tech();
                </div>
                <div className="pl-8 text-emerald-300">
                  build_impactful_solutions();
                </div>
                <div className="pl-4">&#125;</div>
                <div className="pl-4">
                  <span className="text-purple-400">return</span> <span className="text-orange-400">0</span>;
                </div>
                <div>&#125;</div>
              </div>

              {/* Terminal Footer Status */}
              <div className="px-5 py-3 bg-white/5 border-t border-white/10 text-[11px] font-mono flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Compiled with 0 errors
                </span>
                <span>UTF-8</span>
              </div>
            </div>

            {/* Quick Resume CTA card */}
            <div
              className={`p-5 rounded-3xl border hover-spin-border flex items-center justify-between ${
                themeMode === 'dark'
                  ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                  : 'bg-gradient-to-r from-slate-50 to-white border-slate-200'
              }`}
            >
              <div>
                <h4 className={`text-sm font-bold ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                  Looking for a dedicated developer?
                </h4>
                <p className={`text-xs ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  View qualifications, coursework & achievements
                </p>
              </div>
              <button
                onClick={onOpenResume}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shadow-md transition-transform hover:scale-105 ${themeConfig.primaryButton}`}
              >
                View Resume
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
