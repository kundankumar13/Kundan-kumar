import React, { useState, useEffect } from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { downloadResumePDF } from '../utils/downloadResume';
import { checkIsOwnerAuthenticated } from '../services/ownerAuth';
import {
  Sun,
  Moon,
  Menu,
  X,
  FileText,
  PlusCircle,
  Download,
  Volume2,
  VolumeX,
  Crown,
  Lock,
} from 'lucide-react';

interface NavbarProps {
  themeColor: ThemeColor;
  setThemeColor?: (color: ThemeColor) => void;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  onOpenResume: () => void;
  onOpenManage: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  themeColor,
  themeMode,
  setThemeMode,
  onOpenResume,
  onOpenManage,
  soundEnabled,
  onToggleSound,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    setIsOwner(checkIsOwnerAuthenticated());
    const interval = setInterval(() => {
      setIsOwner(checkIsOwnerAuthenticated());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const themeConfig = getThemeConfig(themeColor);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Project' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section scrollspy
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: id === 'hero' ? 0 : offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const toggleThemeMode = () => {
    setThemeMode(themeMode === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? themeMode === 'dark'
            ? 'bg-[#020617]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40 py-1'
            : 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-md shadow-slate-200/50 py-1'
          : 'bg-transparent border-b border-transparent py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          {/* Brand / Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none flex-shrink-0"
          >
            <div
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl hover-spin-border flex items-center justify-center font-mono font-bold text-base sm:text-lg transition-transform duration-300 group-hover:scale-105 ${
                themeMode === 'dark'
                  ? 'bg-white/10 border border-white/15 text-white shadow-inner'
                  : 'bg-slate-100 border border-slate-300 text-slate-900 shadow-sm'
              }`}
            >
              <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
                &lt;K/&gt;
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span
                  className="font-bold tracking-tight text-sm sm:text-base bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(135deg, rgba(6, 182, 212, 1) 0%, rgba(59, 130, 246, 1) 50%, rgba(168, 85, 247, 1) 100%)',
                  }}
                >
                  Kundan Kumar
                </span>
                <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-1 animate-pulse"></span>
                  Active
                </span>
              </div>
              <p className={`text-[11px] font-mono hidden lg:block ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                BCA 2nd Year • SVU
              </p>
            </div>
          </button>

          {/* Desktop Clean Navigation Links: Home, About, Project, Skills, Contact */}
          <nav className={`hidden md:flex items-center gap-1 lg:gap-1.5 px-2.5 py-1 rounded-xl hover-spin-border backdrop-blur-md border ${
            themeMode === 'dark'
              ? 'bg-white/[0.04] border-white/10 shadow-inner'
              : 'bg-slate-100/80 border-slate-200 shadow-sm'
          }`}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 lg:px-3.5 py-1.5 rounded-lg hover-spin-border text-xs lg:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? `${themeConfig.badgeBg} font-semibold shadow-sm`
                      : themeMode === 'dark'
                      ? 'text-slate-300 hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls: Resume Download + Add/Manage + Dark/Light Mode */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Manage Portfolio (Skills & Projects) Button - Desktop */}
            <button
              id="nav-manage-portfolio-btn"
              onClick={onOpenManage}
              title={isOwner ? "Owner Mode Active: Click to Manage Skills, Projects, Roles & Inbox" : "Owner Login: Kundan Kumar Admin Access"}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover-spin-border text-xs font-mono font-bold transition-all duration-200 cursor-pointer border ${
                isOwner
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25 shadow-sm shadow-emerald-500/10'
                  : themeMode === 'dark'
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20'
                  : 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100'
              }`}
            >
              {isOwner ? (
                <>
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden lg:inline">👑 Admin: Kundan</span>
                  <span className="lg:hidden">Admin</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden lg:inline">🔐 Admin Access</span>
                  <span className="lg:hidden">Admin</span>
                </>
              )}
            </button>

            {/* Sound Effects Toggle Button */}
            <button
              id="sound-toggle"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute Button Click Sound' : 'Enable Button Click Sound'}
              className={`p-1.5 sm:p-2 rounded-lg hover-spin-border border transition-colors cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10'
                  : 'bg-slate-100 border-slate-200 text-cyan-700 hover:bg-slate-200'
              }`}
              title={soundEnabled ? 'Sound Enabled (Click to Mute)' : 'Sound Muted (Click to Enable)'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              id="theme-mode-toggle"
              onClick={toggleThemeMode}
              aria-label="Toggle Light/Dark Mode"
              className={`p-1.5 sm:p-2 rounded-lg hover-spin-border border transition-colors cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-amber-400 hover:bg-white/10'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {themeMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Resume / Download Button - Always Visible & Highly Styled */}
            <div className="flex items-center">
              <button
                id="nav-download-resume-btn"
                onClick={() => downloadResumePDF()}
                title="Download Kundan Kumar's ATS Resume (PDF)"
                className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg hover-spin-border text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md hover:scale-105 whitespace-nowrap ${themeConfig.primaryButton}`}
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </button>

              <button
                id="nav-preview-resume-btn"
                onClick={onOpenResume}
                title="Preview Interactive Resume"
                className={`hidden md:flex ml-1 p-1.5 rounded-lg hover-spin-border border transition-colors cursor-pointer ${
                  themeMode === 'dark'
                    ? 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Hamburger Menu */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 sm:p-2 rounded-lg hover-spin-border border md:hidden cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-900'
              }`}
              aria-label="Open Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className={`md:hidden border-b px-6 py-6 transition-all duration-300 ${
            themeMode === 'dark'
              ? 'bg-slate-950/95 backdrop-blur-2xl border-slate-800 text-white'
              : 'bg-white/95 backdrop-blur-2xl border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-col gap-2.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`py-3 px-4.5 rounded-xl hover-spin-border text-left font-medium transition-colors ${
                  activeSection === item.id
                    ? `${themeConfig.badgeBg} font-bold`
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-slate-800/80 flex flex-col gap-2.5">
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    downloadResumePDF();
                  }}
                  className={`flex-1 py-3 rounded-xl hover-spin-border font-bold text-xs flex items-center justify-center gap-2 shadow-md ${themeConfig.primaryButton}`}
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV (PDF)</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="px-4 py-3 rounded-xl hover-spin-border border border-white/15 bg-white/5 text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5"
                  title="View Resume"
                >
                  <FileText className="w-4 h-4" />
                  <span>Preview</span>
                </button>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenManage();
                }}
                className={`w-full py-2.5 rounded-xl hover-spin-border border font-bold text-xs font-mono flex items-center justify-center gap-2 ${
                  isOwner
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                }`}
              >
                {isOwner ? (
                  <>
                    <Crown className="w-4 h-4 text-amber-400" />
                    <span>👑 Owner Dashboard (Active)</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span>🔐 Admin Access (Kundan)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
