import React, { useState } from 'react';
import { Project, ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import {
  Sparkles,
  Github,
  Play,
  Layers,
  CheckCircle2,
  PlusCircle,
} from 'lucide-react';

interface ProjectsProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  projects: Project[];
  onOpenDemo: (project: Project) => void;
  onOpenManage: () => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  themeColor,
  themeMode,
  projects,
  onOpenDemo,
  onOpenManage,
}) => {
  const themeConfig = getThemeConfig(themeColor);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-3 ${themeConfig.badgeBg}`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Portfolio Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Recent{' '}
            <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
              Projects
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Real-world applications spanning AI automation dashboards, modern e-commerce systems, and responsive web platforms.
          </p>

          <div className="flex justify-center mt-6">
            <button
              id="add-new-project-btn"
              onClick={onOpenManage}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 transition-all duration-200 cursor-pointer border ${
                themeMode === 'dark'
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20'
                  : 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100'
              }`}
              title="Add or update projects"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Add / Update Project (Naya Project Daalein)</span>
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onMouseEnter={() => setHoveredCardId(project.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className={`group rounded-3xl border overflow-hidden hover-spin-border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${
                  themeMode === 'dark'
                    ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                    : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]'
                }`}
              >
                {/* Image Container with Zoom & Live Demo Overlay */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 border-b border-white/10 group/img">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover/img:scale-105"
                  />

                  {/* Gradient shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Top Left: Category/Featured Pill */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {project.featured && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md">
                        ★ Featured
                      </span>
                    )}
                  </div>

                  {/* Quick Action Overlay on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-xs">
                    <button
                      id={`project-quick-demo-${project.id}`}
                      onClick={() => onOpenDemo(project)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-bold text-xs shadow-xl cursor-pointer ${themeConfig.primaryButton}`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Live Demo</span>
                    </button>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-2.5">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            themeMode === 'dark'
                              ? 'bg-white/5 border-white/10 text-slate-300'
                              : 'bg-slate-100 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                            themeMode === 'dark'
                              ? 'bg-white/5 border-white/10 text-slate-400'
                              : 'bg-slate-100 border-slate-200 text-slate-500'
                          }`}
                        >
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className={`text-base sm:text-lg font-bold tracking-tight mb-0.5 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                      {project.title}
                    </h3>
                    <p className={`text-[11px] font-mono font-medium mb-2.5 line-clamp-1 ${themeConfig.heroHighlight}`}>
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className={`text-xs leading-relaxed mb-3 line-clamp-2 ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                      {project.description}
                    </p>

                    {/* Highlights List */}
                    <div className="space-y-1 mb-4">
                      {project.highlights.slice(0, 2).map((h, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[11px]">
                          <CheckCircle2 className="w-3 h-3 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span className={`line-clamp-1 ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                            {h}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Footer: Metrics + Action Buttons */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    {/* Metrics if available */}
                    <div className="flex items-center gap-2.5">
                      {project.metrics?.slice(0, 2).map((m, mi) => (
                        <div key={mi} className="text-left">
                          <div className="text-[11px] font-mono font-bold text-cyan-400 leading-tight">{m.value}</div>
                          <div className="text-[9px] text-slate-400 leading-tight">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-1.5">
                      <button
                        id={`btn-demo-${project.id}`}
                        onClick={() => onOpenDemo(project)}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-transform hover:scale-105 cursor-pointer shadow-sm ${themeConfig.primaryButton}`}
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>Demo</span>
                      </button>

                      <a
                        id={`btn-github-${project.id}`}
                        href={project.githubUrl || 'https://github.com'}
                        target="_blank"
                        rel="noreferrer"
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          themeMode === 'dark'
                            ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                            : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                        }`}
                        title="View GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
