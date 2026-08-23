import React, { useState } from 'react';
import { Project, ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import {
  X,
  Sparkles,
  Zap,
  ShoppingBag,
  Plus,
  Cpu,
} from 'lucide-react';

interface ProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
  themeColor: ThemeColor;
  themeMode: ThemeMode;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({
  project,
  onClose,
  themeColor,
  themeMode,
}) => {
  const themeConfig = getThemeConfig(themeColor);

  // --- 1. E-COMMERCE DEMO STATE ---
  const [cartCount, setCartCount] = useState(2);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const sampleProducts = [
    { id: 1, name: 'Neural Cyber Deck v2', price: '$249', category: 'Hardware', inStock: true },
    { id: 2, name: 'Holographic Dev Monitor 32"', price: '$699', category: 'Display', inStock: true },
    { id: 3, name: 'Quantum Mechanical Keyboard', price: '$149', category: 'Peripherals', inStock: true },
  ];

  // --- 2. AI DASHBOARD DEMO STATE ---
  const [aiPrompt, setAiPrompt] = useState('Analyze sorting algorithm complexities in C and Python.');
  const [aiResponse, setAiResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleRunAiSimulation = () => {
    setIsGenerating(true);
    setAiResponse('');
    setTimeout(() => {
      setAiResponse(
        `✓ Optimization Matrix:\n- C (QuickSort / Pointer Swap): O(N log N) average, space O(log N), execution ~0.0014s\n- Python (Timsort / list.sort): O(N log N) adaptive, highly optimized in C-API\n→ Recommended Pipeline: Use C kernels for heavy batch compute and Python orchestration for high-level APIs.`
      );
      setIsGenerating(false);
    }, 1000);
  };

  if (!project) return null;

  return (
    <div
      id="project-demo-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="project-demo-container"
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl transition-all duration-300 ${
          themeMode === 'dark'
            ? 'bg-[#020617]/95 border-white/10 text-white shadow-black/90'
            : 'bg-white/95 border-slate-200 text-slate-900 shadow-2xl'
        }`}
      >
        {/* Header */}
        <div
          className={`sticky top-0 z-20 px-6 py-4 border-b flex items-center justify-between backdrop-blur-xl ${
            themeMode === 'dark' ? 'bg-[#020617]/90 border-white/10' : 'bg-white/90 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl border ${themeConfig.badgeBg}`}>
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">{project.title}</h3>
              <p className="text-xs text-slate-400 font-mono">Interactive Live Sandbox</p>
            </div>
          </div>

          <button
            id="close-demo-modal-btn"
            onClick={onClose}
            className={`p-2 rounded-full border transition-colors cursor-pointer ${
              themeMode === 'dark'
                ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Based on Project Demo Type */}
        <div className="p-6 sm:p-8">
          
          {/* A. AI AUTOMATION DASHBOARD DEMO */}
          {project.demoType === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border bg-white/5 border-white/10">
                  <div className="text-xs text-slate-400 font-mono">Agent Status</div>
                  <div className="text-lg font-bold text-emerald-400 flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    Online &amp; Ready
                  </div>
                </div>
                <div className="p-4 rounded-2xl border bg-white/5 border-white/10">
                  <div className="text-xs text-slate-400 font-mono">Token Optimization</div>
                  <div className="text-lg font-bold text-cyan-400 mt-1">98.4% Efficiency</div>
                </div>
                <div className="p-4 rounded-2xl border bg-white/5 border-white/10">
                  <div className="text-xs text-slate-400 font-mono">Execution Engine</div>
                  <div className="text-lg font-bold text-purple-400 mt-1">Python + GenAI API</div>
                </div>
              </div>

              {/* Prompt Testing Simulator */}
              <div className="p-6 rounded-3xl border bg-white/5 border-white/10 space-y-4">
                <h4 className="font-bold text-base flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <span>Interactive Prompt Workflow Execution</span>
                </h4>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Input Prompt Pipeline
                  </label>
                  <textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={3}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-white/10 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">
                    Model: Chain-of-Thought / Deep Reasoning
                  </span>
                  <button
                    onClick={handleRunAiSimulation}
                    disabled={isGenerating}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer ${themeConfig.primaryButton}`}
                  >
                    <Zap className="w-4 h-4" />
                    <span>{isGenerating ? 'Synthesizing...' : 'Run Pipeline'}</span>
                  </button>
                </div>

                {aiResponse && (
                  <div className="p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs text-emerald-300 whitespace-pre-line leading-relaxed">
                    {aiResponse}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* B. E-COMMERCE DEMO */}
          {project.demoType === 'ecommerce' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-2xl border bg-white/5 border-white/10">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <ShoppingBag className="w-5 h-5 text-cyan-400" />
                  <span>Kundan Tech Gadgets Store</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold">
                  Cart: {cartCount} Items
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {sampleProducts.map((p) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl border bg-white/5 border-white/10 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                        {p.category}
                      </span>
                      <h5 className="font-bold text-sm mt-2">{p.name}</h5>
                      <p className="text-lg font-mono font-extrabold text-cyan-400 mt-2">{p.price}</p>
                    </div>
                    <button
                      onClick={() => setCartCount((c) => c + 1)}
                      className={`mt-4 w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${themeConfig.primaryButton}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                ))}
              </div>

              {checkoutComplete ? (
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500 text-emerald-300 text-center text-sm font-bold">
                  ✓ Checkout simulated successfully! Order confirmed.
                </div>
              ) : (
                <div className="flex justify-end">
                  <button
                    onClick={() => setCheckoutComplete(true)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                  >
                    Simulate Quick Checkout &rarr;
                  </button>
                </div>
              )}
            </div>
          )}

          {/* C. PORTFOLIO DEMO */}
          {project.demoType === 'portfolio' && (
            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              <p>
                You are currently exploring this exact portfolio application! Built with a clean, single-screen responsive architecture featuring:
              </p>
              <ul className="list-disc pl-5 space-y-1 font-mono text-xs text-slate-400">
                <li>Dynamic 60FPS Particle Canvas with interactive mouse gravity &amp; reduced-motion support</li>
                <li>5 Multi-color theme options with Dark and Light mode toggles</li>
                <li>3D Tilt Profile Card with custom upload preview capabilities</li>
                <li>Interactive Project Demonstrations and PDF-like Resume Generator</li>
              </ul>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div
          className={`px-6 py-4 border-t flex items-center justify-between text-xs text-slate-400 font-mono ${
            themeMode === 'dark' ? 'bg-slate-950 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span>Engineered by Kundan Kumar</span>
          <button
            onClick={onClose}
            className="text-cyan-400 hover:underline cursor-pointer"
          >
            Close Sandbox [Esc]
          </button>
        </div>
      </div>
    </div>
  );
};
