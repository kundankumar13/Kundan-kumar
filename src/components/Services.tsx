import React from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { SERVICES_DATA } from '../data/portfolioData';
import {
  Globe,
  LayoutGrid,
  Terminal,
  Cpu,
  Sparkles,
  Briefcase,
  Check,
  ArrowRight,
} from 'lucide-react';

interface ServicesProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  onContactClick: () => void;
}

export const Services: React.FC<ServicesProps> = ({ themeColor, themeMode, onContactClick }) => {
  const themeConfig = getThemeConfig(themeColor);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-6 h-6 text-cyan-400" />;
      case 'LayoutGrid':
        return <LayoutGrid className="w-6 h-6 text-emerald-400" />;
      case 'Terminal':
        return <Terminal className="w-6 h-6 text-blue-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-purple-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-pink-400" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-3 ${themeConfig.badgeBg}`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Solutions &amp; Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Services &amp;{' '}
            <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
              Specializations
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Delivering clean, maintainable web engineering, smart AI prompt solutions, and tailored developer portfolios.
          </p>
        </div>

        {/* 3x2 Grid for 6 Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className={`p-7 rounded-3xl border hover-spin-border backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group ${
                themeMode === 'dark'
                  ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                  : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]'
              }`}
            >
              <div>
                {/* Header: Icon & Popular Tag */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`p-3 rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${
                      themeMode === 'dark'
                        ? 'bg-white/5 border-white/10'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {getServiceIcon(service.icon)}
                  </div>
                  {service.popular && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Popular
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className={`text-lg font-bold tracking-tight mb-2.5 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                  {service.title}
                </h3>

                {/* Description */}
                <p className={`text-xs sm:text-sm leading-relaxed mb-5 ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  {service.description}
                </p>

                {/* Features list */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      <div className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className={themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer CTA */}
              <button
                onClick={onContactClick}
                className={`w-full py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  themeMode === 'dark'
                    ? 'border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-white/10'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <span>Inquire For Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
