import React, { useState } from 'react';
import { ThemeColor, ThemeMode, Skill } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import {
  Sparkles,
  Terminal,
  Code2,
  Layout,
  Palette,
  Bot,
  Zap,
  CheckCircle2,
  PlusCircle,
} from 'lucide-react';

interface SkillsProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  skills: Skill[];
  onOpenManage: () => void;
}

export const Skills: React.FC<SkillsProps> = ({
  themeColor,
  themeMode,
  skills,
  onOpenManage,
}) => {
  const themeConfig = getThemeConfig(themeColor);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal':
        return <Terminal className="w-6 h-6 text-blue-400" />;
      case 'Code2':
        return <Code2 className="w-6 h-6 text-cyan-400" />;
      case 'Layout':
        return <Layout className="w-6 h-6 text-orange-400" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-pink-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-400" />;
      case 'Bot':
        return <Bot className="w-6 h-6 text-purple-400" />;
      default:
        return <Zap className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-3 ${themeConfig.badgeBg}`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Skills &amp;{' '}
            <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
              Expertise
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Mastered technologies spanning foundational systems, modern web engineering, and generative AI prompt workflows.
          </p>

          {/* Action Row: Category Pills + Add/Manage Technology Button */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {[
              { id: 'all', label: 'All Skills' },
              { id: 'programming', label: 'C & Python' },
              { id: 'web', label: 'Web Development' },
              { id: 'ai', label: 'Prompt & AI' },
              { id: 'tools', label: 'Tools & Git' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer border ${
                  selectedCategory === cat.id
                    ? `${themeConfig.primaryButton} font-bold shadow-md`
                    : themeMode === 'dark'
                    ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                    : 'bg-white/80 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}

            <button
              id="add-new-skill-btn"
              onClick={onOpenManage}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 transition-all duration-200 cursor-pointer border ${
                themeMode === 'dark'
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20'
                  : 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100'
              }`}
              title="Add or update technologies"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Add / Update Tech</span>
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              id={`skill-card-${skill.id}`}
              className={`group p-6 sm:p-7 rounded-3xl border hover-spin-border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${
                themeMode === 'dark'
                  ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                  : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]'
              }`}
            >
              {/* Card Top: Icon, Name & Percentage */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`p-3 rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${
                      themeMode === 'dark'
                        ? 'bg-white/5 border-white/10'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg leading-tight ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                      {skill.name}
                    </h3>
                    <span className="text-xs font-mono text-slate-400">
                      {skill.yearsOrExp}
                    </span>
                  </div>
                </div>

                {/* Score Circular / Pill Meter */}
                <div
                  className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold border ${
                    themeMode === 'dark'
                      ? 'bg-white/5 border-white/10 text-cyan-400'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  {skill.level}%
                </div>
              </div>

              {/* Skill Description */}
              <p
                className={`text-xs sm:text-sm leading-relaxed mb-5 ${
                  themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {skill.description}
              </p>

              {/* Animated Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <span className={themeMode === 'dark' ? 'text-slate-400' : 'text-slate-500'}>
                    Proficiency Index
                  </span>
                  <span className={themeConfig.heroHighlight}>{skill.level}%</span>
                </div>
                <div
                  className={`h-2 w-full rounded-full overflow-hidden p-0.5 ${
                    themeMode === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-slate-200 border border-slate-300'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${themeConfig.gradientText}`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              {/* Bottom Feature Badge */}
              <div
                className={`pt-3 border-t flex items-center justify-between text-xs ${
                  themeMode === 'dark' ? 'border-white/10 text-slate-400' : 'border-slate-200/80 text-slate-600'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span className="truncate">{skill.badge}</span>
                </span>
                <span className="font-mono text-[10px] text-slate-500 flex-shrink-0 ml-2">
                  VERIFIED
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
