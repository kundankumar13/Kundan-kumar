import React, { useState, useEffect } from 'react';
import { ThemeColor, ThemeMode, Project, Skill } from './types';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { EducationTimeline } from './components/EducationTimeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { ManagePortfolioModal } from './components/ManagePortfolioModal';
import { getThemeConfig } from './utils/themeStyles';
import { SKILLS_DATA, PROJECTS_DATA } from './data/portfolioData';
import { playClickSound, isSoundEnabled, setSoundEnabled } from './utils/sound';
import {
  subscribeToSkills,
  subscribeToProjects,
  saveSkillToCloud,
  deleteSkillFromCloud,
  saveProjectToCloud,
  deleteProjectFromCloud,
  initializePortfolioData,
} from './services/portfolioCloudService';

const SKILLS_STORAGE_KEY = 'kundan_portfolio_skills_v1';
const PROJECTS_STORAGE_KEY = 'kundan_portfolio_projects_v1';

export default function App() {
  const [themeColor, setThemeColor] = useState<ThemeColor>('cyan');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => isSoundEnabled());
  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem('kundan_portfolio_custom_photo_v1') || null;
    } catch (e) {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);

  // Global click listener for button sound effects & shortcut for Owner Access
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('button') ||
        target.closest('a') ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A'
      ) {
        playClickSound();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret Owner Hotkey: Ctrl + Shift + A or Cmd + Shift + A
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsManageOpen((prev) => !prev);
      }
    };

    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabledState(nextState);
    setSoundEnabled(nextState);
    if (nextState) {
      playClickSound();
    }
  };

  // Save customPhoto to localStorage when updated
  useEffect(() => {
    if (customPhoto) {
      try {
        localStorage.setItem('kundan_portfolio_custom_photo_v1', customPhoto);
      } catch (e) {}
    }
  }, [customPhoto]);

  // Dynamic state for Skills & Projects initialized with fallback & cloud sync
  const [skills, setSkills] = useState<Skill[]>(() => {
    try {
      const saved = localStorage.getItem(SKILLS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to load saved skills', e);
    }
    return SKILLS_DATA;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem(PROJECTS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to load saved projects', e);
    }
    return PROJECTS_DATA;
  });

  // Real-time Cloud Database (Firebase Firestore) Listeners
  useEffect(() => {
    initializePortfolioData();

    const unsubscribeSkills = subscribeToSkills((cloudSkills) => {
      if (cloudSkills && cloudSkills.length > 0) {
        setSkills(cloudSkills);
        try {
          localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(cloudSkills));
        } catch (e) {}
      }
    });

    const unsubscribeProjects = subscribeToProjects((cloudProjects) => {
      if (cloudProjects && cloudProjects.length > 0) {
        setProjects(cloudProjects);
        try {
          localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(cloudProjects));
        } catch (e) {}
      }
    });

    return () => {
      unsubscribeSkills();
      unsubscribeProjects();
    };
  }, []);

  // Save to LocalStorage cache
  useEffect(() => {
    try {
      localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(skills));
    } catch (e) {
      console.warn('Failed to save skills', e);
    }
  }, [skills]);

  useEffect(() => {
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {
      console.warn('Failed to save projects', e);
    }
  }, [projects]);

  const themeConfig = getThemeConfig(themeColor);

  useEffect(() => {
    // Initial entrance loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomPhoto(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContactClick = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Skill management handlers with Cloud Firestore persistence
  const handleAddSkill = async (newSkill: Skill) => {
    setSkills((prev) => [newSkill, ...prev]);
    await saveSkillToCloud(newSkill);
  };

  const handleUpdateSkill = async (updatedSkill: Skill) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === updatedSkill.id ? updatedSkill : s))
    );
    await saveSkillToCloud(updatedSkill);
  };

  const handleDeleteSkill = async (id: string) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
    await deleteSkillFromCloud(id);
  };

  // Project management handlers with Cloud Firestore persistence
  const handleAddProject = async (newProject: Project) => {
    setProjects((prev) => [newProject, ...prev]);
    await saveProjectToCloud(newProject);
  };

  const handleUpdateProject = async (updatedProject: Project) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
    await saveProjectToCloud(updatedProject);
  };

  const handleDeleteProject = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    await deleteProjectFromCloud(id);
  };

  const handleResetToDefaults = () => {
    setSkills(SKILLS_DATA);
    setProjects(PROJECTS_DATA);
    localStorage.removeItem(SKILLS_STORAGE_KEY);
    localStorage.removeItem(PROJECTS_STORAGE_KEY);
    initializePortfolioData();
  };

  return (
    <div
      id="app-root"
      className={`min-h-screen relative font-sans selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-300 ${
        themeMode === 'dark' ? 'bg-[#020617] text-white' : 'bg-[#f8fafc] text-slate-900'
      }`}
    >
      {/* Atmospheric Ambient Glow Spheres & Micro Radial Dot Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {themeMode === 'dark' ? (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-blue-600/20 rounded-full blur-[130px] animate-float-glow" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-purple-600/20 rounded-full blur-[130px] animate-float-glow [animation-delay:3s]" />
            <div className="absolute top-[25%] right-[8%] w-[30%] h-[30%] bg-cyan-600/10 rounded-full blur-[110px]" />
            <div className="absolute top-[60%] left-[5%] w-[35%] h-[35%] bg-indigo-600/10 rounded-full blur-[120px]" />
            <div className="absolute inset-0 atmospheric-grid opacity-25" />
          </>
        ) : (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-200/40 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-[120px]" />
            <div className="absolute inset-0 atmospheric-grid opacity-15" />
          </>
        )}
      </div>

      {/* Initial Cyber Loader */}
      {isLoading && (
        <div
          id="page-initial-loader"
          className="fixed inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center transition-opacity duration-500"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur-xl opacity-50 animate-pulse" />
            <div className="relative w-16 h-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl flex items-center justify-center font-mono font-bold text-white text-2xl shadow-2xl">
              &lt;K/&gt;
            </div>
          </div>
          <div className="mt-5 text-xs font-mono tracking-widest text-cyan-400 uppercase">
            Loading Kundan Kumar's Portfolio...
          </div>
          <div className="w-52 h-1 bg-white/10 rounded-full mt-3.5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 animate-[progress_1s_ease-in-out_infinite]" />
          </div>
        </div>
      )}

      {/* Interactive Background Particle Canvas with Grid & Physics */}
      <ParticleCanvas themeColor={themeColor} themeMode={themeMode} />

      {/* Main Glassmorphic Navigation Bar */}
      <Navbar
        themeColor={themeColor}
        setThemeColor={setThemeColor}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenManage={() => setIsManageOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Content Stream */}
      <main id="main-content" className="relative z-10">
        {/* 1. Hero Section with 3D Profile Card & Floating Badges */}
        <Hero
          themeColor={themeColor}
          themeMode={themeMode}
          onOpenResume={() => setIsResumeOpen(true)}
          customProfilePhoto={customPhoto}
          onUploadCustomPhoto={handleUploadPhoto}
        />

        {/* 2. About Me with Bio, Animated Metrics & Live Terminal */}
        <About
          themeColor={themeColor}
          themeMode={themeMode}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* 3. Technical Skills with Dynamic Add/Update Feature */}
        <Skills
          themeColor={themeColor}
          themeMode={themeMode}
          skills={skills}
          onOpenManage={() => setIsManageOpen(true)}
        />

        {/* 4. Projects with Dynamic Add/Update & Interactive Sandbox Launchers */}
        <Projects
          themeColor={themeColor}
          themeMode={themeMode}
          projects={projects}
          onOpenDemo={(p) => setActiveDemoProject(p)}
          onOpenManage={() => setIsManageOpen(true)}
        />

        {/* 5. Services & Specializations */}
        <Services
          themeColor={themeColor}
          themeMode={themeMode}
          onContactClick={handleContactClick}
        />

        {/* 6. Education Timeline (BCA 2nd Year SVU, C & Python, Web, AI) */}
        <EducationTimeline
          themeColor={themeColor}
          themeMode={themeMode}
        />

        {/* 7. Contact Section with 1-Click Email Copy & Socials */}
        <Contact
          themeColor={themeColor}
          themeMode={themeMode}
        />
      </main>

      {/* Footer with Back-to-Top */}
      <Footer
        themeColor={themeColor}
        themeMode={themeMode}
        onOpenManage={() => setIsManageOpen(true)}
      />

      {/* Interactive Demo Sandbox Modal */}
      <ProjectDemoModal
        project={activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
        themeColor={themeColor}
        themeMode={themeMode}
      />

      {/* Downloadable / Printable Developer Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        themeColor={themeColor}
        themeMode={themeMode}
      />

      {/* Live Content Manager Modal (Add / Edit / Delete Skills & Projects) */}
      <ManagePortfolioModal
        isOpen={isManageOpen}
        onClose={() => setIsManageOpen(false)}
        themeColor={themeColor}
        themeMode={themeMode}
        skills={skills}
        projects={projects}
        onAddSkill={handleAddSkill}
        onUpdateSkill={handleUpdateSkill}
        onDeleteSkill={handleDeleteSkill}
        onAddProject={handleAddProject}
        onUpdateProject={handleUpdateProject}
        onDeleteProject={handleDeleteProject}
        onResetToDefaults={handleResetToDefaults}
      />
    </div>
  );
}
