import React, { useState } from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import {
  GraduationCap,
  Sparkles,
  Calendar,
  MapPin,
  CheckCircle2,
  BookOpen,
  Award,
  Trophy,
  TrendingUp,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface EducationTimelineProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
}

export const EducationTimeline: React.FC<EducationTimelineProps> = ({
  themeColor,
  themeMode,
}) => {
  const themeConfig = getThemeConfig(themeColor);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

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
              Academic Journey
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Undergraduate Computer Science studies at Swami Vivekanand Subharti University (SVU) paired with continuous practical software engineering.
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
                  <div className="w-full sm:w-1/2 pl-11 sm:pl-0">
                    <div
                      className={`p-5 sm:p-7 rounded-3xl border hover-spin-border backdrop-blur-xl transition-all duration-300 hover:scale-[1.01] flex flex-col min-h-[240px] sm:min-h-[250px] ${
                        themeMode === 'dark'
                          ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                          : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]'
                      } ${isEven ? 'sm:mr-6' : 'sm:ml-6'}`}
                    >
                      <div className="flex-grow flex flex-col">
                        {/* Top Badges */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span
                            className="text-[10px] sm:text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                          >
                            ● {item.badge}
                          </span>

                          <span className="flex items-center gap-1 text-[10px] sm:text-xs font-mono text-slate-400">
                            <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>{item.period}</span>
                          </span>
                        </div>

                        {/* Main Title */}
                        <h3 className={`text-base sm:text-xl font-bold mb-1.5 sm:mb-2 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                          {item.title}
                        </h3>

                        {/* Institution & Location */}
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono text-cyan-400 mb-3 sm:mb-4">
                          <span className="font-semibold">{item.institution}</span>
                          {item.location && (
                            <>
                              <span className="text-slate-600 hidden sm:inline">•</span>
                              <span className="text-slate-400 flex items-center gap-1">
                                <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                {item.location}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Overall Cumulative Score / Distinction if any */}
                        {item.score && (
                          <div className="mb-4 inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] sm:text-xs font-mono font-bold w-fit">
                            <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
                            <span>{item.score}</span>
                          </div>
                        )}
                      </div>

                      {/* Expandable Details Section - Pushed to bottom */}
                      <div className="mt-2 sm:mt-4 pt-4 border-t border-slate-200/50 dark:border-white/10">
                        <button
                          onClick={() => toggleCard(item.id)}
                          className={`flex items-center justify-between w-full text-[11px] sm:text-xs font-mono font-bold transition-colors ${
                            themeMode === 'dark' ? 'text-cyan-400 hover:text-cyan-300' : 'text-cyan-600 hover:text-cyan-700'
                          }`}
                        >
                          {expandedCards[item.id] ? (
                            <>
                              <span>Hide Details</span>
                              <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </>
                          ) : (
                            <>
                              <span>View Academic Details</span>
                              <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </>
                          )}
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedCards[item.id] ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                          <div className="mt-5 space-y-5">
                            
                            {/* Description */}
                            <p className={`text-xs sm:text-sm leading-relaxed ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                              {item.description}
                            </p>

                            {/* Course / Skill Badges */}
                            <div className="flex flex-wrap gap-1.5 pt-2">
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

                            {/* Semester Scores Matrix */}
                            {item.semesterScores && item.semesterScores.length > 0 && (
                              <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 mt-4">
                                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300 mb-2.5">
                                  <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                                  <span>Semester Breakdown &amp; Performance:</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  {item.semesterScores.map((sem, sIdx) => (
                                    <div
                                      key={sIdx}
                                      className={`p-2 rounded-xl border text-[11px] font-mono flex flex-col ${
                                        themeMode === 'dark'
                                          ? 'bg-black/30 border-white/5 text-slate-300'
                                          : 'bg-white border-slate-200 text-slate-700'
                                      }`}
                                    >
                                      <span className="text-slate-400 text-[10px]">{sem.semester}</span>
                                      <span className="font-bold text-cyan-400">{sem.score}</span>
                                      {sem.status && (
                                        <span className="text-[9px] text-slate-500">{sem.status}</span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Key Coursework Section */}
                            {item.coursework && item.coursework.length > 0 && (
                              <div className="pt-3 border-t border-white/10">
                                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300 mb-2">
                                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                                  <span>Key Coursework:</span>
                                </div>
                                <ul className="space-y-1 text-xs text-slate-400 font-sans">
                                  {item.coursework.map((course, cIdx) => (
                                    <li key={cIdx} className="flex items-start gap-1.5">
                                      <span className="text-cyan-400 text-[10px] mt-0.5">•</span>
                                      <span className={themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                                        {course}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Academic Achievements / Highlights */}
                            {item.achievements && item.achievements.length > 0 && (
                              <div className="pt-3 border-t border-white/10">
                                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300 mb-2">
                                  <Award className="w-3.5 h-3.5 text-amber-400" />
                                  <span>Achievements &amp; Academic Honors:</span>
                                </div>
                                <ul className="space-y-1 text-xs text-slate-400 font-sans">
                                  {item.achievements.map((ach, aIdx) => (
                                    <li key={aIdx} className="flex items-start gap-1.5">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                      <span className={themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                                        {ach}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center Node Indicator */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 flex items-center justify-center">
                    <div
                      className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-[3px] sm:border-4 transition-transform duration-300 group-hover:scale-125 flex items-center justify-center shadow-lg ${
                        themeMode === 'dark'
                          ? 'bg-slate-950 border-cyan-400 shadow-cyan-500/50'
                          : 'bg-white border-cyan-600 shadow-cyan-200'
                      }`}
                    >
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-cyan-400 animate-pulse" />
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
