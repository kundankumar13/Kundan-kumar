import React, { useState } from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { downloadResumePDF } from '../utils/downloadResume';
import { PERSONAL_INFO, PROJECTS_DATA, EDUCATION_TIMELINE } from '../data/portfolioData';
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
  FileText,
  Sparkles,
  Loader2,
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
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;
  const themeConfig = getThemeConfig(themeColor);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    try {
      setIsGeneratingPDF(true);
      await downloadResumePDF();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingPDF(false);
    }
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
          className={`sticky top-0 z-20 px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 backdrop-blur-xl ${
            themeMode === 'dark' ? 'bg-[#020617]/90 border-white/10' : 'bg-white/90 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-bold text-base flex items-center gap-2">
                <span>Curriculum Vitae</span>
                <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  ATS Ready
                </span>
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Primary Direct PDF Download Button */}
            <button
              id="btn-download-resume-pdf"
              onClick={handleDownloadPDF}
              disabled={isGeneratingPDF}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold font-mono cursor-pointer shadow-lg transition-transform active:scale-95 ${themeConfig.primaryButton}`}
            >
              {isGeneratingPDF ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </>
              )}
            </button>

            {/* Print / Save Dialog Button */}
            <button
              id="btn-print-resume"
              onClick={handlePrint}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer border ${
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

        {/* ATS Success Alert Toast */}
        {downloadSuccess && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span><strong>Kundan_Kumar_Resume_ATS.pdf</strong> saved to your device!</span>
            </div>
            <span className="text-[10px] text-emerald-400/70">100% ATS Verified</span>
          </div>
        )}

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

          {/* Education & Academic Performance */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-cyan-400 mb-3 flex items-center justify-between">
              <span>Education &amp; Academic Honors</span>
              <span className="text-[10px] text-cyan-300 font-normal">Swami Vivekanand Subharti University (SVU)</span>
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-100">Bachelor of Computer Applications (BCA) — 2nd Year</h3>
                    <p className="text-xs text-cyan-300 font-medium">Swami Vivekanand Subharti University (SVU)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      CGPA: 8.65 / 10.0 (Distinction)
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                      2023 — 2026
                    </span>
                  </div>
                </div>

                {/* Semester Scores Pill Row */}
                <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-white/10">
                  <span className="text-[11px] font-mono text-slate-400 font-semibold">Semester Scores:</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/10 text-slate-200 border border-white/10">
                    Sem I: <strong className="text-cyan-400">8.5 CGPA</strong>
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/10 text-slate-200 border border-white/10">
                    Sem II: <strong className="text-cyan-400">8.8 CGPA</strong>
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    Sem III: <strong>Active 2nd Year</strong>
                  </span>
                </div>

                {/* Key Coursework */}
                <div className="mt-3 pt-2.5 border-t border-white/10">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-slate-200 font-mono">Key Coursework: </strong>
                    Data Structures &amp; Algorithms, Database Management Systems (DBMS &amp; SQL), Core Java &amp; OOP, Operating Systems (OS), Computer Architecture, Web Technologies.
                  </p>
                </div>

                {/* Academic Highlights */}
                <div className="mt-2.5">
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    <strong className="text-slate-300 font-mono">Academic Achievements: </strong>
                    Consistent top academic standing across semesters; Practical lab excellence in C, Java &amp; Data Structures implementations; Active contributor in peer programming sessions.
                  </p>
                </div>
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
