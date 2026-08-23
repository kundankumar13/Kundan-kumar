import React from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { GraduationCap, Sparkles, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

interface EducationTimelineProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
}

export const EducationTimeline: React.FC<EducationTimelineProps> = ({
  themeColor,
  themeMode,
}) => {
  const themeConfig = getThemeConfig(themeColor);

  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-3 ${themeConfig.badgeBg}`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic &amp; Learning Path</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Education &amp;{' '}
            <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
              Timeline
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Progressive academic coursework at Swami Vivekananda University Barrackpore alongside self-driven software specializations.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Central Futuristic Glowing Line */}
          <div
            className={`absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b ${
              themeColor === 'cyan'
                ? 'from-cyan-500 via-teal-400 to-blue-600'
                : themeColor === 'purple'
                ? 'from-purple-500 via-fuchsia-400 to-pink-600'
                : themeColor === 'emerald'
                ? 'from-emerald-500 via-teal-400 to-cyan-600'
                : themeColor === 'amber'
                ? 'from-amber-500 via-orange-400 to-rose-600'
                : 'from-blue-500 via-sky-400 to-indigo-600'
            } opacity-50 shadow-[0_0_12px_rgba(6,182,212,0.6)]`}
          />

          {/* Timeline Nodes */}
          <div className="space-y-12 relative">
            {EDUCATION_TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  id={`timeline-item-${item.id}`}
                  className={`flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-6 group`}
                >
                  {/* Content Card (Half width on desktop) */}
                  <div className="w-full sm:w-1/2 pl-10 sm:pl-0">
                    <div
                      className={`p-6 sm:p-7 rounded-3xl border backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] ${
                        themeMode === 'dark'
                          ? 'bg-white/[0.03] border-white/10 hover:border-cyan-500/40 shadow-xl shadow-black/40'
                          : 'bg-white/80 border-slate-200 hover:border-slate-300 shadow-xl shadow-slate-200/50'
                      } ${isEven ? 'sm:mr-6' : 'sm:ml-6'}`}
                    >
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                            item.status === 'In Progress'
                              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                              : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                          }`}
                        >
                          ● {item.badge}
                        </span>

                        <span className="flex items-center gap-1 text-xs font-mono text-slate-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.period}</span>
                        </span>
                      </div>

                      {/* Main Title */}
                      <h3 className={`text-lg sm:text-xl font-bold mb-1 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        {item.title}
                      </h3>

                      {/* Institution & Location */}
                      <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-4">
                        <span>{item.institution}</span>
                        {item.location && (
                          <>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {item.location}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Description */}
                      <p className={`text-xs sm:text-sm leading-relaxed mb-5 ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                        {item.description}
                      </p>

                      {/* Course / Skill Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                        {item.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                              themeMode === 'dark'
                                ? 'bg-white/5 border-white/10 text-slate-300'
                                : 'bg-slate-100 border-slate-200 text-slate-600'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Node Indicator */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 flex items-center justify-center">
                    <div
                      className={`w-8 h-8 rounded-full border-4 transition-transform duration-300 group-hover:scale-125 flex items-center justify-center shadow-lg ${
                        themeMode === 'dark'
                          ? 'bg-slate-950 border-cyan-400 shadow-cyan-500/50'
                          : 'bg-white border-cyan-600 shadow-cyan-200'
                      }`}
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
