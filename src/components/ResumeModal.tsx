import React from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { downloadResumeDocument } from '../utils/downloadResume';
import { PERSONAL_INFO, SKILLS_DATA, PROJECTS_DATA, EDUCATION_TIMELINE } from '../data/portfolioData';
import {
  X,
  Printer,
  Download,
  Mail,
  MapPin,
  Globe,
  GraduationCap,
  Briefcase,
  Code2,
  CheckCircle2,
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor: ThemeColor;
  themeMode: ThemeMode;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  themeColor,
  themeMode,
}) => {
  if (!isOpen) return null;
  const themeConfig = getThemeConfig(themeColor);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="resume-modal-card"
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl transition-all duration-300 ${
          themeMode === 'dark'
            ? 'bg-[#020617]/95 border-white/10 text-slate-100 shadow-black/80'
            : 'bg-white text-slate-900 border-slate-200 shadow-2xl'
        }`}
      >
        {/* Sticky Action Header */}
        <div
          className={`sticky top-0 z-20 px-6 py-4 border-b flex items-center justify-between backdrop-blur-xl ${
            themeMode === 'dark' ? 'bg-[#020617]/90 border-white/10' : 'bg-white/90 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-base">Curriculum Vitae • Kundan Kumar</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-download-resume-doc"
              onClick={downloadResumeDocument}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer shadow-md ${themeConfig.primaryButton}`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>

            <button
              id="btn-print-resume"
              onClick={handlePrint}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              id="btn-close-resume"
              onClick={onClose}
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-6 sm:p-10 font-sans space-y-8 print:text-black print:bg-white">
          
          {/* Header */}
          <div className="border-b pb-6 border-white/10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-1">{PERSONAL_INFO.name}</h1>
            <p className="text-sm font-mono text-cyan-400 font-semibold mb-3">
              {PERSONAL_INFO.role} • {PERSONAL_INFO.studentStatus}
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {PERSONAL_INFO.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" />
                {PERSONAL_INFO.college}
              </span>
            </div>
          </div>

          {/* Objective Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-cyan-400 mb-2">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {PERSONAL_INFO.bio} Dedicated to developing scalable web architectures, writing clean structured code in C &amp; Python, and leveraging modern prompt engineering paradigms for AI automation.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-cyan-400 mb-3">
              Education
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-sm">Bachelor of Computer Applications (BCA)</h3>
                    <p className="text-xs text-slate-400">Swami Vivekananda University (SVU), Barrackpore, Kolkata</p>
                  </div>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    2nd Year (2023 — Present)
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Coursework: Data Structures, C Programming, Object Oriented Programming, DBMS, Operating Systems, Web Technologies.
                </p>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-cyan-400 mb-3">
              Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="font-bold text-slate-200 block mb-1">Languages:</span>
                <span className="text-slate-400">C (Core &amp; Algorithms), Python (OOP &amp; Scripting), JavaScript (ES6+)</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="font-bold text-slate-200 block mb-1">Frontend &amp; Design:</span>
                <span className="text-slate-400">HTML5, CSS3, Flexbox/Grid, Tailwind CSS, Responsive Design</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="font-bold text-slate-200 block mb-1">AI &amp; Productivity:</span>
                <span className="text-slate-400">Prompt Engineering, Chain-of-Thought Workflows, LLM Automation</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="font-bold text-slate-200 block mb-1">Tools &amp; Versioning:</span>
                <span className="text-slate-400">Git, VS Code, Linux CLI, HTML5 Canvas 2D</span>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-cyan-400 mb-3">
              Featured Projects
            </h2>
            <div className="space-y-4">
              {PROJECTS_DATA.slice(0, 3).map((proj) => (
                <div key={proj.id} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-sm text-slate-100">{proj.title}</h3>
                    <div className="flex gap-1">
                      {proj.tags.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mb-2">{proj.description}</p>
                  <div className="space-y-1">
                    {proj.highlights.map((hl, hIdx) => (
                      <div key={hIdx} className="text-[11px] text-slate-400 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-cyan-400"></span>
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
