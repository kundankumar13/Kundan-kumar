import React, { useState } from 'react';
import { ThemeColor, ThemeMode, Skill, Project } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import {
  X,
  Plus,
  Trash2,
  Edit3,
  Code2,
  FolderPlus,
  Sparkles,
  Check,
  RotateCcw,
  Upload,
} from 'lucide-react';

interface ManagePortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  skills: Skill[];
  projects: Project[];
  onAddSkill: (skill: Skill) => void;
  onUpdateSkill: (skill: Skill) => void;
  onDeleteSkill: (id: string) => void;
  onAddProject: (project: Project) => void;
  onUpdateProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onResetToDefaults: () => void;
}

export const ManagePortfolioModal: React.FC<ManagePortfolioModalProps> = ({
  isOpen,
  onClose,
  themeColor,
  themeMode,
  skills,
  projects,
  onAddSkill,
  onUpdateSkill,
  onDeleteSkill,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onResetToDefaults,
}) => {
  if (!isOpen) return null;
  const themeConfig = getThemeConfig(themeColor);

  const [activeTab, setActiveTab] = useState<'skills' | 'projects' | 'roles'>('skills');

  // --- HERO ROLES STATE ---
  const [heroRoles, setHeroRoles] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kundan_portfolio_custom_roles_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ['Software Developer', 'Prompt Engineer', 'BCA 2nd Year Student', 'Modern Web Creator'];
  });
  const [newRoleText, setNewRoleText] = useState('');

  const handleAddHeroRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleText.trim()) return;
    const updated = [...heroRoles, newRoleText.trim()];
    setHeroRoles(updated);
    try {
      localStorage.setItem('kundan_portfolio_custom_roles_v1', JSON.stringify(updated));
      window.dispatchEvent(new Event('roles-updated'));
    } catch (e) {}
    setNewRoleText('');
  };

  const handleDeleteHeroRole = (index: number) => {
    if (heroRoles.length <= 1) return;
    const updated = heroRoles.filter((_, i) => i !== index);
    setHeroRoles(updated);
    try {
      localStorage.setItem('kundan_portfolio_custom_roles_v1', JSON.stringify(updated));
      window.dispatchEvent(new Event('roles-updated'));
    } catch (e) {}
  };

  // --- SKILL FORM STATE ---
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillName, setSkillName] = useState('');
  const [skillCategory, setSkillCategory] = useState<'programming' | 'web' | 'ai' | 'tools'>('programming');
  const [skillLevel, setSkillLevel] = useState(85);
  const [skillDescription, setSkillDescription] = useState('');
  const [skillYearsOrExp, setSkillYearsOrExp] = useState('2+ Years Practical');
  const [skillBadge, setSkillBadge] = useState('Production Standard');

  // --- PROJECT FORM STATE ---
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectSubtitle, setProjectSubtitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectTags, setProjectTags] = useState('React, Tailwind CSS, TypeScript');
  const [projectHighlights, setProjectHighlights] = useState('');
  const [projectImage, setProjectImage] = useState('');
  const [projectGithub, setProjectGithub] = useState('https://github.com');
  const [projectLive, setProjectLive] = useState('#demo');
  const [projectFeatured, setProjectFeatured] = useState(false);
  const [projectDemoType, setProjectDemoType] = useState<'portfolio' | 'dashboard' | 'ecommerce'>('portfolio');

  // Pre-fill skill edit
  const startEditSkill = (skill: Skill) => {
    setEditingSkillId(skill.id);
    setSkillName(skill.name);
    setSkillCategory(skill.category);
    setSkillLevel(skill.level);
    setSkillDescription(skill.description);
    setSkillYearsOrExp(skill.yearsOrExp || '2+ Years Practical');
    setSkillBadge(skill.badge || 'Production Standard');
  };

  const clearSkillForm = () => {
    setEditingSkillId(null);
    setSkillName('');
    setSkillCategory('programming');
    setSkillLevel(85);
    setSkillDescription('');
    setSkillYearsOrExp('2+ Years Practical');
    setSkillBadge('Production Standard');
  };

  const handleSaveSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName.trim()) return;

    const id =
      editingSkillId ||
      `custom-skill-${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 4)}`;

    const newSkill: Skill = {
      id,
      name: skillName.trim(),
      category: skillCategory,
      level: Number(skillLevel),
      iconName:
        skillCategory === 'programming'
          ? 'Code2'
          : skillCategory === 'web'
          ? 'Layout'
          : skillCategory === 'ai'
          ? 'Bot'
          : 'Terminal',
      description:
        skillDescription.trim() ||
        `${skillName.trim()} proficiency, architectural best practices, and clean implementation.`,
      yearsOrExp: skillYearsOrExp.trim() || 'Active Development',
      badge: skillBadge.trim() || 'Verified Skill',
      highlight: `${skillName.trim()} integration & workflows`,
    };

    if (editingSkillId) {
      onUpdateSkill(newSkill);
    } else {
      onAddSkill(newSkill);
    }
    clearSkillForm();
  };

  // Pre-fill project edit
  const startEditProject = (p: Project) => {
    setEditingProjectId(p.id);
    setProjectTitle(p.title);
    setProjectSubtitle(p.subtitle);
    setProjectDescription(p.description);
    setProjectTags(p.tags.join(', '));
    setProjectHighlights(p.highlights.join('\n'));
    setProjectImage(p.image);
    setProjectGithub(p.githubUrl || 'https://github.com');
    setProjectLive(p.liveUrl || '#demo');
    setProjectFeatured(p.featured);
    setProjectDemoType(p.demoType);
  };

  const clearProjectForm = () => {
    setEditingProjectId(null);
    setProjectTitle('');
    setProjectSubtitle('');
    setProjectDescription('');
    setProjectTags('React, Tailwind CSS, TypeScript');
    setProjectHighlights('');
    setProjectImage('');
    setProjectGithub('https://github.com');
    setProjectLive('#demo');
    setProjectFeatured(false);
    setProjectDemoType('portfolio');
  };

  const handleProjectImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setProjectImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim()) return;

    const tagsArray = projectTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const highlightsArray = projectHighlights
      .split('\n')
      .map((h) => h.trim())
      .filter(Boolean);

    const id =
      editingProjectId ||
      `custom-proj-${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 4)}`;

    const defaultCover =
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';

    const newProj: Project = {
      id,
      title: projectTitle.trim(),
      subtitle: projectSubtitle.trim() || 'Modern Responsive Web Application',
      description:
        projectDescription.trim() ||
        'Engineered responsive web application featuring clean modular architecture and optimized user workflows.',
      image: projectImage || defaultCover,
      tags: tagsArray.length > 0 ? tagsArray : ['JavaScript', 'HTML5', 'CSS3'],
      featured: projectFeatured,
      demoType: projectDemoType,
      liveUrl: projectLive || '#demo',
      githubUrl: projectGithub || 'https://github.com',
      highlights:
        highlightsArray.length > 0
          ? highlightsArray
          : ['Optimized component design', 'Responsive mobile-first layout'],
      metrics: [
        { label: 'Status', value: 'Live' },
        { label: 'Build', value: 'Production' },
      ],
    };

    if (editingProjectId) {
      onUpdateProject(newProj);
    } else {
      onAddProject(newProj);
    }
    clearProjectForm();
  };

  return (
    <div
      id="manage-portfolio-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="manage-portfolio-card"
        className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border shadow-2xl transition-all duration-300 ${
          themeMode === 'dark'
            ? 'bg-[#020617]/95 border-white/10 text-white shadow-black/90'
            : 'bg-white/95 border-slate-200 text-slate-900 shadow-2xl'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`sticky top-0 z-30 px-6 py-4 border-b flex items-center justify-between backdrop-blur-xl ${
            themeMode === 'dark' ? 'bg-[#020617]/90 border-white/10' : 'bg-white/90 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${themeConfig.badgeBg}`}>
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg sm:text-xl tracking-tight">
                Portfolio Content Manager
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                New Technologies &amp; Projects Add / Edit / Delete Karein
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onResetToDefaults}
              title="Reset all skills & projects to original default list"
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>

            <button
              id="close-manage-modal-btn"
              onClick={onClose}
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="px-6 pt-5 pb-2 border-b border-white/10 flex items-center gap-3">
          <button
            onClick={() => setActiveTab('skills')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'skills'
                ? `${themeConfig.primaryButton} shadow-md`
                : themeMode === 'dark'
                ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Skills &amp; Technologies ({skills.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'projects'
                ? `${themeConfig.primaryButton} shadow-md`
                : themeMode === 'dark'
                ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            <FolderPlus className="w-4 h-4" />
            <span>Projects ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('roles')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'roles'
                ? `${themeConfig.primaryButton} shadow-md`
                : themeMode === 'dark'
                ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Hero Typing Roles ({heroRoles.length})</span>
          </button>
        </div>

        {/* Tab 3: Hero Roles Management */}
        {activeTab === 'roles' && (
          <div className="p-6 space-y-6">
            <div className="p-5 rounded-2xl border bg-white/5 border-white/10 space-y-4 shadow-xl">
              <h4 className="font-bold text-sm flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-cyan-400" />
                <span>Add New Hero Typing Role (Hero Section me rotate hone wala title jodein)</span>
              </h4>
              <form onSubmit={handleAddHeroRole} className="flex gap-3">
                <input
                  type="text"
                  value={newRoleText}
                  onChange={(e) => setNewRoleText(e.target.value)}
                  placeholder="e.g. Full Stack Architect"
                  className={`flex-1 px-4 py-2.5 rounded-xl text-sm border outline-none ${
                    themeMode === 'dark'
                      ? 'bg-white/5 border-white/10 text-white placeholder-slate-500 focus:border-cyan-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-cyan-600'
                  }`}
                />
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer ${themeConfig.primaryButton}`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Role</span>
                </button>
              </form>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-sm text-slate-300 font-mono">
                Current Hero Typing Roles ({heroRoles.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {heroRoles.map((role, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 rounded-xl border bg-white/5 border-white/10"
                  >
                    <span className="font-bold text-sm text-white">{role}</span>
                    {heroRoles.length > 1 && (
                      <button
                        onClick={() => handleDeleteHeroRole(idx)}
                        className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                        title="Delete Role"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Skills Management */}
        {activeTab === 'skills' && (
          <div className="p-6 space-y-8">
            {/* Form */}
            <form
              onSubmit={handleSaveSkill}
              className="p-5 rounded-2xl border bg-white/5 border-white/10 space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>{editingSkillId ? `Edit Technology / Skill` : 'Add New Technology / Skill (Nayi Technology Daalein)'}</span>
                </h4>
                {editingSkillId && (
                  <button
                    type="button"
                    onClick={clearSkillForm}
                    className="text-xs font-mono text-slate-400 hover:text-white underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Skill / Tech Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. React.js, Next.js, Node.js, C++, Java"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Category *
                  </label>
                  <select
                    value={skillCategory}
                    onChange={(e) => setSkillCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="programming">C &amp; Python (Core Languages)</option>
                    <option value="web">Web Development (HTML, CSS, JS, Frameworks)</option>
                    <option value="ai">Prompt Engineering &amp; AI Tools</option>
                    <option value="tools">Tools, Git &amp; Environments</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-mono text-slate-400">
                      Proficiency Level
                    </label>
                    <span className="text-xs font-mono font-bold text-cyan-400">{skillLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="100"
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(Number(e.target.value))}
                    className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Experience / Badge
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2+ Years Practical / Academic Focus"
                    value={skillYearsOrExp}
                    onChange={(e) => setSkillYearsOrExp(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Key Focus Badge
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Algorithms, Full-Stack, Responsive Design"
                    value={skillBadge}
                    onChange={(e) => setSkillBadge(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">
                  Description
                </label>
                <input
                  type="text"
                  placeholder="Brief description of your expertise with this tech"
                  value={skillDescription}
                  onChange={(e) => setSkillDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer ${themeConfig.primaryButton}`}
                >
                  <Check className="w-4 h-4" />
                  <span>{editingSkillId ? 'Update Skill' : '💾 Save & Add Skill'}</span>
                </button>
              </div>
            </form>

            {/* List of Existing Skills */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-slate-300 font-mono">
                Current Active Skills ({skills.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-4 rounded-xl border bg-white/5 border-white/10 flex items-center justify-between gap-3 group hover:border-cyan-500/30 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white truncate">{skill.name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-cyan-300">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{skill.description}</p>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        onClick={() => startEditSkill(skill)}
                        className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
                        title="Edit Skill"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteSkill(skill.id)}
                        className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                        title="Delete Skill"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Projects Management */}
        {activeTab === 'projects' && (
          <div className="p-6 space-y-8">
            {/* Project Form */}
            <form
              onSubmit={handleSaveProject}
              className="p-5 rounded-2xl border bg-white/5 border-white/10 space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm flex items-center gap-2">
                  <FolderPlus className="w-4 h-4 text-cyan-400" />
                  <span>{editingProjectId ? 'Edit Project' : 'Add New Project (Naya Project Daalein)'}</span>
                </h4>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={clearProjectForm}
                    className="text-xs font-mono text-slate-400 hover:text-white underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AI Workflow Generator, Crypto Tracker"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Subtitle / Punchline
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Real-Time High-Performance Dashboard"
                    value={projectSubtitle}
                    onChange={(e) => setProjectSubtitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">
                  Project Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Detailed breakdown of what this project does and what problems it solves..."
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Tech Stack Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    placeholder="React, TypeScript, Python, Tailwind"
                    value={projectTags}
                    onChange={(e) => setProjectTags(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Interactive Demo Mode
                  </label>
                  <select
                    value={projectDemoType}
                    onChange={(e) => setProjectDemoType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="dashboard">AI Automation Dashboard Simulator</option>
                    <option value="ecommerce">E-Commerce Storefront Simulator</option>
                    <option value="portfolio">Portfolio Technical Overview</option>
                  </select>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">
                  Bullet Points / Highlights (one per line)
                </label>
                <textarea
                  rows={2}
                  placeholder="Feature 1: Real-time data synchronization&#10;Feature 2: Responsive glassmorphic layout"
                  value={projectHighlights}
                  onChange={(e) => setProjectHighlights(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Project Image & Links */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/your-username/repo"
                    value={projectGithub}
                    onChange={(e) => setProjectGithub(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Live Demo Link
                  </label>
                  <input
                    type="text"
                    placeholder="#demo or https://..."
                    value={projectLive}
                    onChange={(e) => setProjectLive(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Upload Screenshot
                  </label>
                  <label className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/5 border border-dashed border-white/20 hover:border-cyan-400/50 text-xs font-mono text-slate-300 hover:text-white cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProjectImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={projectFeatured}
                    onChange={(e) => setProjectFeatured(e.target.checked)}
                    className="rounded border-white/20 bg-slate-950 text-cyan-500 focus:ring-0"
                  />
                  <span>Mark as ★ Featured Project</span>
                </label>

                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer ${themeConfig.primaryButton}`}
                >
                  <Check className="w-4 h-4" />
                  <span>{editingProjectId ? 'Update Project' : '💾 Save & Add Project'}</span>
                </button>
              </div>
            </form>

            {/* List of Existing Projects */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-slate-300 font-mono">
                Current Projects ({projects.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 rounded-2xl border bg-white/5 border-white/10 flex flex-col justify-between gap-3 group hover:border-cyan-500/30 transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white truncate">{proj.title}</span>
                            {proj.featured && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                Featured
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-cyan-400 font-mono truncate mt-0.5">{proj.subtitle}</p>
                        </div>

                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button
                            onClick={() => startEditProject(proj)}
                            className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
                            title="Edit Project"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteProject(proj.id)}
                            className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                            title="Delete Project"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                      {proj.tags.map((t, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div
          className={`px-6 py-4 border-t flex items-center justify-between text-xs text-slate-400 font-mono ${
            themeMode === 'dark' ? 'bg-slate-950 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span>Saved directly in your browser's LocalStorage.</span>
          <button
            onClick={onClose}
            className="text-cyan-400 hover:underline cursor-pointer"
          >
            Close Manager [Esc]
          </button>
        </div>
      </div>
    </div>
  );
};
