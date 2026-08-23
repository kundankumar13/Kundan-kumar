import React, { useState, useEffect, useRef } from 'react';
import { ThemeColor, ThemeMode, Skill, Project } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { processAndCompressImage } from '../utils/imageUtils';
import kundanThumb from '../assets/images/kundan_profile_1787405021665.jpg';
import {
  ContactMessage,
  subscribeToMessages,
  updateContactMessageInCloud,
  deleteContactMessageFromCloud,
} from '../services/portfolioCloudService';
import {
  checkIsOwnerAuthenticated,
  verifyOwnerCredentials,
  clearOwnerSession,
  getOwnerPasscode,
  setOwnerPasscode,
  generateSecurePasscode,
} from '../services/ownerAuth';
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
  Mail,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Lock,
  Unlock,
  Key,
  ShieldCheck,
  ShieldAlert,
  Eye,
  EyeOff,
  LogOut,
  Crown,
  CheckCheck,
  Wand2,
  Copy,
  RefreshCw,
  Camera,
  Image as ImageIcon,
  Link as LinkIcon,
} from 'lucide-react';

interface ManagePortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  skills: Skill[];
  projects: Project[];
  customProfilePhoto?: string | null;
  onSavePhoto?: (photo: string | null) => void;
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
  customProfilePhoto = null,
  onSavePhoto,
  onAddSkill,
  onUpdateSkill,
  onDeleteSkill,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onResetToDefaults,
}) => {
  const themeConfig = getThemeConfig(themeColor);

  // Owner Authentication State
  const [isOwnerAuth, setIsOwnerAuth] = useState<boolean>(() => checkIsOwnerAuthenticated());
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Security Tab Settings State
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [generatedPass, setGeneratedPass] = useState<string | null>(null);
  const [copiedPass, setCopiedPass] = useState(false);
  const [generatorType, setGeneratorType] = useState<'alphanumeric' | 'numeric' | 'memorable'>('memorable');

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [replyingMsgId, setReplyingMsgId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [confirmingDeleteMsgId, setConfirmingDeleteMsgId] = useState<string | null>(null);
  const [isDeletingMsg, setIsDeletingMsg] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<{ text: string; isError?: boolean } | null>(null);
  const [activeTab, setActiveTab] = useState<'skills' | 'projects' | 'roles' | 'photo' | 'messages' | 'security'>('skills');

  // Owner Profile Photo Management state
  const [ownerPhotoDraft, setOwnerPhotoDraft] = useState<string | null>(customProfilePhoto);
  const [ownerPhotoUrlInput, setOwnerPhotoUrlInput] = useState('');
  const [isPhotoLoading, setIsPhotoLoading] = useState(false);
  const [isProjectImgLoading, setIsProjectImgLoading] = useState(false);

  useEffect(() => {
    setOwnerPhotoDraft(customProfilePhoto);
  }, [customProfilePhoto]);

  const showFeedback = (text: string, isError = false) => {
    setActionFeedback({ text, isError });
    setTimeout(() => {
      setActionFeedback(null);
    }, 4000);
  };

  // Re-check authentication when modal opens
  useEffect(() => {
    setIsOwnerAuth(checkIsOwnerAuthenticated());
  }, [isOpen]);

  // Subscribe to messages in real-time when authenticated
  useEffect(() => {
    if (!isOwnerAuth) return;
    const unsubMsgs = subscribeToMessages((msgs) => {
      setMessages(msgs);
    });


  return () => unsubMsgs();
  }, [isOwnerAuth]);

  // Handle Owner Login
  const handleOwnerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcodeInput.trim()) {
      setAuthError('Please enter your Master Key or Passcode.');
      return;
    }
    setIsVerifying(true);
    const success = verifyOwnerCredentials(passcodeInput);
    setIsVerifying(false);

    if (success) {
      setIsOwnerAuth(true);
      setAuthError(null);
      setPasscodeInput('');
      showFeedback('👑 Welcome Kundan! Owner Mode Activated.');
    } else {
      setAuthError('Access Denied: Incorrect Master Passcode.');
    }
  };

  // Handle Logout / Lock
  const handleLockOwnerSession = () => {
    clearOwnerSession();
    setIsOwnerAuth(false);
    setPasscodeInput('');
    showFeedback('Owner session locked successfully.');
  };

  // Handle Change Master Passcode
  const handleChangePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    const stored = getOwnerPasscode();
    if (currentPass !== stored && currentPass !== 'kundan@123' && currentPass !== '14499') {
      showFeedback('Current passcode does not match.', true);
      return;
    }
    if (newPass.length < 4) {
      showFeedback('New passcode must be at least 4 characters.', true);
      return;
    }
    if (newPass !== confirmPass) {
      showFeedback('New passcode and confirmation do not match.', true);
      return;
    }

    const updated = setOwnerPasscode(newPass);
    if (updated) {
      setCurrentPass('');
      setNewPass('');
      setConfirmPass('');
      showFeedback('Master Passcode updated successfully!');
    } else {
      showFeedback('Failed to update passcode.', true);
    }
  };

  const handleSendReply = async (msgId: string, recipientEmail: string, subject?: string) => {
    if (!replyText.trim()) return;
    const res = await updateContactMessageInCloud(msgId, {
      status: 'replied',
      reply: replyText.trim(),
    });
    if (res.success) {
      showFeedback('Reply saved & marked as replied!');
    } else {
      showFeedback(res.error || 'Failed to save reply', true);
    }
    setReplyingMsgId(null);
    setReplyText('');
  };

  const handleMarkAsRead = async (msgId: string) => {
    const res = await updateContactMessageInCloud(msgId, { status: 'read' });
    if (res.success) {
      showFeedback('Marked as read');
    }
  };

  const handleDeleteMsg = async (msgId: string) => {
    setIsDeletingMsg(true);
    const res = await deleteContactMessageFromCloud(msgId);
    setIsDeletingMsg(false);
    setConfirmingDeleteMsgId(null);
    if (res.success) {
      showFeedback('Message deleted successfully from Firestore database.');
    } else {
      showFeedback(res.error || 'Failed to delete message', true);
    }
  };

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

  const PROJECT_COVER_PRESETS = [
    { label: 'AI & Neural', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80' },
    { label: 'Code & Web', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80' },
    { label: 'E-Commerce', url: 'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=800&q=80' },
    { label: 'Python / Data', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80' },
    { label: 'Cloud Architecture', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80' },
  ];

  const handleProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        setIsProjectImgLoading(true);
        const compressedBase64 = await processAndCompressImage(file, 1000, 600, 0.85);
        setProjectImage(compressedBase64);
        showFeedback('Project screenshot uploaded & compressed successfully!');
      } catch (err: any) {
        showFeedback(err.message || 'Failed to process project screenshot', true);
      } finally {
        setIsProjectImgLoading(false);
      }
    }
  };

  // Profile Photo tab actions
  const handleOwnerPhotoUpload = async (file: File) => {
    try {
      setIsPhotoLoading(true);
      const compressedBase64 = await processAndCompressImage(file, 1000, 1000, 0.88);
      setOwnerPhotoDraft(compressedBase64);
      showFeedback('Profile photo loaded & compressed. Click "Save & Apply" to publish.');
    } catch (err: any) {
      showFeedback(err.message || 'Failed to process profile photo', true);
    } finally {
      setIsPhotoLoading(false);
    }
  };

  const handleApplyOwnerPhotoUrl = () => {
    if (!ownerPhotoUrlInput.trim()) return;
    const testImg = new Image();
    testImg.onload = () => {
      setOwnerPhotoDraft(ownerPhotoUrlInput.trim());
      showFeedback('Web photo URL loaded! Click "Save & Apply" to publish.');
    };
    testImg.onerror = () => {
      showFeedback('Could not load image from this URL. Please check the link.', true);
    };
    testImg.src = ownerPhotoUrlInput.trim();
  };

  const handleSaveOwnerPhoto = () => {
    if (onSavePhoto) {
      onSavePhoto(ownerPhotoDraft);
      showFeedback('Profile photo successfully updated and saved!');
    }
  };

  const handleResetOwnerPhoto = () => {
    setOwnerPhotoDraft(null);
    setOwnerPhotoUrlInput('');
    if (onSavePhoto) {
      onSavePhoto(null);
      showFeedback('Profile photo reset to original default.');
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

  const unreadMessagesCount = messages.filter((m) => m.status === 'new').length;

  if (!isOpen) return null;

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
              {isOwnerAuth ? <Crown className="w-5 h-5 text-amber-400" /> : <Lock className="w-5 h-5 text-cyan-400" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-lg sm:text-xl tracking-tight">
                  {isOwnerAuth ? 'Portfolio Content Manager & Inbox' : 'Private Owner Verification'}
                </h3>
                {isOwnerAuth && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Owner: Kundan</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {isOwnerAuth
                  ? 'Manage Skills, Projects, Hero Roles & Contact Messages'
                  : 'Authorized access for Kundan Kumar only'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isOwnerAuth && (
              <>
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
                  onClick={handleLockOwnerSession}
                  title="Lock Owner Session"
                  className="px-3 py-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Lock / Sign Out</span>
                </button>
              </>
            )}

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

        {/* Action Feedback Notification */}
        {actionFeedback && (
          <div
            className={`mx-6 mt-4 p-3.5 rounded-xl border flex items-center gap-2 text-xs font-mono transition-all animate-fadeIn ${
              actionFeedback.isError
                ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
            }`}
          >
            {actionFeedback.isError ? (
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            )}
            <span>{actionFeedback.text}</span>
          </div>
        )}

        {/* OWNER ACCESS GATE (If not authenticated) */}
        {!isOwnerAuth ? (
          <div className="p-6 sm:p-12 max-w-md mx-auto my-4 space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-xl shadow-cyan-500/10">
                <Lock className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-extrabold text-white tracking-tight">
                Owner Access Verification
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-mono">
                This section is protected for <span className="text-cyan-400 font-bold">Kundan Kumar</span>. Please enter your Master Passcode to unlock.
              </p>
            </div>

            <form onSubmit={handleOwnerLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 flex items-center justify-between">
                  <span>Enter Master Passcode:</span>
                  <span className="text-[10px] text-slate-500">Confidential Owner Key</span>
                </label>
                <div className="relative">
                  <input
                    type={showPasscode ? 'text' : 'password'}
                    value={passcodeInput}
                    onChange={(e) => {
                      setPasscodeInput(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder="Enter owner secret passcode..."
                    autoFocus
                    required
                    className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/5 text-white font-mono text-sm focus:border-cyan-400 focus:outline-none pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode(!showPasscode)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {authError && (
                  <p className="text-xs text-rose-400 font-mono flex items-center gap-1.5 animate-bounce">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{authError}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isVerifying || !passcodeInput.trim()}
                className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 ${themeConfig.primaryButton}`}
              >
                <Unlock className="w-4 h-4" />
                <span>Unlock Owner Manager</span>
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Tab Selection */}
            <div className="px-6 pt-5 pb-2 border-b border-white/10 flex flex-wrap items-center gap-2">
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
                <span>Skills ({skills.length})</span>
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
                <span>Hero Roles ({heroRoles.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('photo')}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'photo'
                    ? `${themeConfig.primaryButton} shadow-md`
                    : themeMode === 'dark'
                    ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>Photo &amp; Avatar</span>
              </button>

              <button
                onClick={() => setActiveTab('messages')}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer border relative ${
                  activeTab === 'messages'
                    ? `${themeConfig.primaryButton} shadow-md`
                    : themeMode === 'dark'
                    ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Contact Inbox</span>
                {unreadMessagesCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold animate-pulse">
                    {unreadMessagesCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('security')}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'security'
                    ? `${themeConfig.primaryButton} shadow-md`
                    : themeMode === 'dark'
                    ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Key className="w-4 h-4" />
                <span>Security &amp; PIN</span>
              </button>
            </div>

            {/* Tab: Contact Messages Inbox */}
            {activeTab === 'messages' && (
              <div className="p-6 space-y-6">
                {/* Action Feedback Banner */}
                {actionFeedback && (
                  <div
                    className={`p-3.5 rounded-xl border flex items-center gap-2 text-xs font-mono transition-all animate-fadeIn ${
                      actionFeedback.isError
                        ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                        : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                    }`}
                  >
                    {actionFeedback.isError ? (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span>{actionFeedback.text}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm flex items-center gap-2 text-white">
                      <Mail className="w-4 h-4 text-cyan-400" />
                      <span>Incoming Contact Messages ({messages.length})</span>
                    </h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      Review messages sent by visitors and send instant email replies.
                    </p>
                  </div>
                </div>

                {messages.length === 0 ? (
                  <div className="p-12 text-center rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
                    <MessageSquare className="w-10 h-10 text-slate-600 mx-auto" />
                    <p className="text-sm font-mono text-slate-400">No contact messages yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-5 rounded-2xl border transition-all ${
                          msg.status === 'new'
                            ? 'bg-cyan-500/[0.05] border-cyan-500/30 shadow-lg shadow-cyan-500/5'
                            : 'bg-white/[0.03] border-white/10'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-base text-white">{msg.name}</span>
                              <span className="text-xs font-mono text-cyan-400">&lt;{msg.email}&gt;</span>
                              {msg.status === 'new' && (
                                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-wider border border-cyan-500/30">
                                  New
                                </span>
                              )}
                              {msg.status === 'read' && (
                                <span className="px-2 py-0.5 rounded-full bg-slate-500/20 text-slate-300 text-[10px] font-mono border border-slate-500/30">
                                  Read
                                </span>
                              )}
                              {msg.status === 'replied' && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-500/30 flex items-center gap-1">
                                  <Check className="w-3 h-3" /> Replied
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-mono text-slate-400 mt-1">
                              Subject: <span className="text-slate-200 font-semibold">{msg.subject || 'Portfolio Inquiry'}</span> • {new Date(msg.createdAt).toLocaleString()}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {msg.status === 'new' && (
                              <button
                                onClick={() => msg.id && handleMarkAsRead(msg.id)}
                                className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-mono transition-colors cursor-pointer"
                              >
                                Mark Read
                              </button>
                            )}
                            <a
                              href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Portfolio Inquiry')}&body=Hi ${encodeURIComponent(msg.name)},%0D%0A%0D%0AThank you for reaching out!`}
                              className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-300 text-xs font-mono flex items-center gap-1.5 transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Email Client</span>
                            </a>
                            {confirmingDeleteMsgId === msg.id ? (
                              <div className="flex items-center gap-1.5 p-1 bg-red-500/15 border border-red-500/30 rounded-xl">
                                <span className="text-[11px] font-mono text-red-300 px-1">Delete?</span>
                                <button
                                  onClick={() => msg.id && handleDeleteMsg(msg.id)}
                                  disabled={isDeletingMsg}
                                  className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs font-mono cursor-pointer transition-colors"
                                >
                                  {isDeletingMsg ? 'Deleting...' : 'Yes'}
                                </button>
                                <button
                                  onClick={() => setConfirmingDeleteMsgId(null)}
                                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-mono cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmingDeleteMsgId(msg.id || null)}
                                className="p-1.5 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                                title="Delete Message"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Message Body */}
                        <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 text-sm text-slate-200 leading-relaxed mb-3">
                          {msg.message}
                        </div>

                        {/* Existing Reply if any */}
                        {msg.reply && (
                          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 mb-3 space-y-1">
                            <div className="font-bold font-mono flex items-center gap-1 text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Your Reply Sent:
                            </div>
                            <p>{msg.reply}</p>
                          </div>
                        )}

                        {/* Reply Toggle & Box */}
                        {replyingMsgId === msg.id ? (
                          <div className="mt-3 p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                            <div className="text-xs font-mono font-bold text-slate-300">
                              Write Reply to {msg.name} ({msg.email}):
                            </div>
                            <textarea
                              rows={3}
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              placeholder="Type your reply here..."
                              className="w-full p-3 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setReplyingMsgId(null)}
                                className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 text-xs font-mono cursor-pointer hover:bg-white/10"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => msg.id && handleSendReply(msg.id, msg.email, msg.subject)}
                                className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${themeConfig.primaryButton}`}
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>Save &amp; Send Reply</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setReplyingMsgId(msg.id || null);
                              setReplyText(msg.reply || '');
                            }}
                            className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>{msg.reply ? 'Edit Reply' : 'Reply to Message'}</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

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

                  {/* Links & Screenshot Manager */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1">
                        GitHub Repository URL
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
                  </div>

                  {/* Enhanced Project Cover Screenshot Section */}
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Project Screenshot / Thumbnail</span>
                      </label>
                      {projectImage && (
                        <button
                          type="button"
                          onClick={() => setProjectImage('')}
                          className="text-[11px] font-mono text-rose-400 hover:text-rose-300 cursor-pointer"
                        >
                          Clear Image
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {/* Live Thumbnail Preview */}
                      <div className="w-full sm:w-36 h-24 rounded-xl overflow-hidden bg-slate-950 border border-white/10 shrink-0 relative group">
                        {projectImage ? (
                          <img
                            src={projectImage}
                            alt="Project Preview"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 font-mono text-[10px] p-2 text-center">
                            <ImageIcon className="w-6 h-6 mb-1 text-slate-700" />
                            <span>Default Cover</span>
                          </div>
                        )}
                        {isProjectImgLoading && (
                          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                            <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                          </div>
                        )}
                      </div>

                      {/* Upload & URL Controls */}
                      <div className="flex-1 space-y-2 w-full">
                        <div className="flex flex-wrap gap-2">
                          <label className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-dashed border-white/20 hover:border-cyan-400 hover:bg-white/10 text-xs font-mono text-slate-200 cursor-pointer transition-all">
                            <Upload className="w-3.5 h-3.5 text-cyan-400" />
                            <span>Upload File</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleProjectImageUpload}
                              className="hidden"
                            />
                          </label>
                        </div>

                        {/* Direct URL Input */}
                        <div className="relative">
                          <LinkIcon className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                          <input
                            type="url"
                            placeholder="Or paste screenshot URL (https://...)"
                            value={projectImage}
                            onChange={(e) => setProjectImage(e.target.value)}
                            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Quick Preset Covers */}
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 block mb-1.5">
                        Quick Preset Covers:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {PROJECT_COVER_PRESETS.map((preset, pIdx) => (
                          <button
                            key={pIdx}
                            type="button"
                            onClick={() => setProjectImage(preset.url)}
                            className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-mono text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                          >
                            + {preset.label}
                          </button>
                        ))}
                      </div>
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

            {/* Tab: Profile Photo & Avatar Manager */}
            {activeTab === 'photo' && (
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="font-bold text-sm flex items-center gap-2 text-white font-mono">
                    <Camera className="w-4 h-4 text-cyan-400" />
                    <span>Profile Photo &amp; Avatar Studio</span>
                  </h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Upload your high-resolution portrait or link an external photo. Images are automatically compressed and preserved.
                  </p>
                </div>

                {/* Action Feedback Banner */}
                {actionFeedback && (
                  <div
                    className={`p-3.5 rounded-xl border flex items-center gap-2 text-xs font-mono transition-all animate-fadeIn ${
                      actionFeedback.isError
                        ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                        : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                    }`}
                  >
                    {actionFeedback.isError ? (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                    <span>{actionFeedback.text}</span>
                  </div>
                )}

                <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col md:flex-row items-center gap-6">
                  {/* Photo Preview Frame */}
                  <div className="relative group shrink-0">
                    <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-2 border-cyan-400/40 bg-slate-950 shadow-xl flex items-center justify-center relative">
                      <img
                        src={ownerPhotoDraft || kundanThumb}
                        alt="Kundan Profile"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      {isPhotoLoading && (
                        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-cyan-400 gap-2">
                          <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                          <span className="text-[10px] font-mono">Processing...</span>
                        </div>
                      )}
                    </div>

                    <label className="absolute bottom-2 right-2 p-2.5 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-lg cursor-pointer transition-transform hover:scale-110 active:scale-95">
                      <Camera className="w-4 h-4" />
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/jpg"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleOwnerPhotoUpload(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Upload Controls & URL */}
                  <div className="flex-1 space-y-4 w-full">
                    <div>
                      <h5 className="font-bold text-sm text-white font-mono mb-1">
                        Choose an Upload Method
                      </h5>
                      <p className="text-xs text-slate-400">
                        Supports JPG, PNG, and WebP (up to 15MB). Automatically compressed on your device for instant loading.
                      </p>
                    </div>

                    {/* Method 1: Device File */}
                    <div className="flex flex-wrap gap-2">
                      <label className="flex-1 min-w-[180px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 border border-dashed border-white/20 hover:border-cyan-400 hover:bg-white/10 text-xs font-mono text-slate-200 cursor-pointer transition-all">
                        <Upload className="w-4 h-4 text-cyan-400" />
                        <span>Browse Photo from Device</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/jpg"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleOwnerPhotoUpload(e.target.files[0]);
                            }
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Method 2: Direct Image URL */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-400 block">
                        Or enter direct photo URL:
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <LinkIcon className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
                          <input
                            type="url"
                            placeholder="https://example.com/my-photo.jpg"
                            value={ownerPhotoUrlInput}
                            onChange={(e) => setOwnerPhotoUrlInput(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleApplyOwnerPhotoUrl}
                          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-white font-bold cursor-pointer transition-colors"
                        >
                          Load
                        </button>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={handleResetOwnerPhoto}
                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset to Default</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleSaveOwnerPhoto}
                        disabled={isPhotoLoading}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono flex items-center gap-2 cursor-pointer shadow-md ${themeConfig.primaryButton}`}
                      >
                        <Check className="w-4 h-4" />
                        <span>Save &amp; Apply Photo</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 5: Security & Master Passcode / PIN Settings */}
            {activeTab === 'security' && (
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="font-bold text-sm flex items-center gap-2 text-white">
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    <span>Owner Security &amp; Access Controls</span>
                  </h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Update your Master Passcode, generate secure keys, and manage active sessions.
                  </p>
                </div>

                {/* Account Status Card */}
                <div className="p-5 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <Crown className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono text-slate-400">Verified Owner / Admin:</div>
                        <div className="text-sm font-bold text-white font-mono">Kundan Kumar (kundanmahato14499@gmail.com)</div>
                      </div>
                    </div>

                    <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-mono text-xs flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Owner Mode Active</span>
                    </div>
                  </div>
                </div>

                {/* Security & Password Generator Section */}
                <div className="p-5 rounded-2xl border bg-cyan-500/5 border-cyan-500/20 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h5 className="font-bold text-xs uppercase tracking-wider text-cyan-300 font-mono flex items-center gap-2">
                        <Wand2 className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Instant Strong Password &amp; PIN Generator</span>
                      </h5>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        Generate a secure passcode, copy it, or apply it directly with 1-click.
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-white/10 text-[11px] font-mono">
                      <button
                        type="button"
                        onClick={() => setGeneratorType('memorable')}
                        className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          generatorType === 'memorable' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Memorable
                      </button>
                      <button
                        type="button"
                        onClick={() => setGeneratorType('alphanumeric')}
                        className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          generatorType === 'alphanumeric' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Complex
                      </button>
                      <button
                        type="button"
                        onClick={() => setGeneratorType('numeric')}
                        className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          generatorType === 'numeric' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        PIN (6-Digit)
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const pass = generateSecurePasscode(generatorType, generatorType === 'numeric' ? 6 : 10);
                        setGeneratedPass(pass);
                        setCopiedPass(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 transition-transform active:scale-95 cursor-pointer shadow-md shadow-cyan-500/20"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Generate New Password</span>
                    </button>

                    {generatedPass && (
                      <div className="flex-1 min-w-[220px] flex items-center gap-2 p-1.5 px-3 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-xs">
                        <span className="text-cyan-300 font-bold tracking-wider select-all">{generatedPass}</span>
                        <div className="ml-auto flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(generatedPass);
                              setCopiedPass(true);
                              setTimeout(() => setCopiedPass(false), 2500);
                            }}
                            className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
                            title="Copy to clipboard"
                          >
                            {copiedPass ? (
                              <>
                                <CheckCheck className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setNewPass(generatedPass);
                              setConfirmPass(generatedPass);
                              showFeedback('Generated password filled into form!');
                            }}
                            className="px-2 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-[11px] font-bold cursor-pointer transition-colors"
                          >
                            Use This
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Change Passcode Form */}
                <form
                  onSubmit={handleChangePasscode}
                  className="p-5 rounded-2xl border bg-white/5 border-white/10 space-y-4 shadow-xl"
                >
                  <h5 className="font-bold text-xs uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Set / Update Master Passcode</span>
                  </h5>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1">
                        Current Master Passcode or PIN:
                      </label>
                      <input
                        type="password"
                        required
                        value={currentPass}
                        onChange={(e) => setCurrentPass(e.target.value)}
                        placeholder="Enter your current password..."
                        className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">
                          New Passcode / PIN:
                        </label>
                        <input
                          type="password"
                          required
                          value={newPass}
                          onChange={(e) => setNewPass(e.target.value)}
                          placeholder="Enter new master passcode..."
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-slate-400 block mb-1">
                          Confirm New Passcode:
                        </label>
                        <input
                          type="password"
                          required
                          value={confirmPass}
                          onChange={(e) => setConfirmPass(e.target.value)}
                          placeholder="Confirm new passcode..."
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] font-mono text-slate-500">
                      Naya passcode save hone ke baad next login par naya passcode use hoga.
                    </span>

                    <button
                      type="submit"
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono flex items-center gap-2 cursor-pointer transition-all ${themeConfig.primaryButton}`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Master Passcode</span>
                    </button>
                  </div>
                </form>

                {/* Session Signout Action */}
                <div className="p-5 rounded-2xl border border-red-500/20 bg-red-500/5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h5 className="font-bold text-xs text-red-300 font-mono flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4" />
                      <span>Lock &amp; Exit Owner Mode</span>
                    </h5>
                    <p className="text-xs text-slate-400 font-mono mt-1">
                      Session lock karne ke baad koi bhi portfolio edit nahi kar payega jab tak dobara passcode na dale.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleLockOwnerSession}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Lock Session Now</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Modal Footer */}
        <div
          className={`px-6 py-4 border-t flex items-center justify-between text-xs text-slate-400 font-mono ${
            themeMode === 'dark' ? 'bg-slate-950 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span>Secured with Firebase Authentication &amp; Firestore Database.</span>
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
