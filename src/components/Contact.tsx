import React, { useState } from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sendContactMessageToCloud } from '../services/portfolioCloudService';
import {
  Mail,
  Send,
  Github,
  Linkedin,
  Copy,
  Check,
  MapPin,
  Sparkles,
  Phone,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';

interface ContactProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
}

export const Contact: React.FC<ContactProps> = ({ themeColor, themeMode }) => {
  const themeConfig = getThemeConfig(themeColor);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // 1. Send to Express API Proxy Backend
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      } catch (err) {
        console.warn('API route call note:', err);
      }

      // 2. Persist directly in Cloud Firestore Database
      const result = await sendContactMessageToCloud({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'Portfolio Inquiry',
        message: formData.message,
      });

      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        setErrorMessage('Could not send message. Please try again or email directly.');
      }
    } catch (err) {
      console.error('Submit error:', err);
      setErrorMessage('Failed to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-3 ${themeConfig.badgeBg}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Let's Build Together</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Get In{' '}
            <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
              Touch
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Have an exciting project, internship opportunity, or question? Send a message and let's connect!
          </p>
        </div>

        {/* 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info & Socials (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Quick Contact Info Card */}
            <div
              id="contact-info-card"
              className={`p-7 rounded-3xl border hover-spin-border backdrop-blur-xl transition-all duration-300 ${
                themeMode === 'dark'
                  ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                  : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]'
              }`}
            >
              <h3 className={`text-xl font-bold mb-4 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                Contact Information
              </h3>
              <p className={`text-sm leading-relaxed mb-6 ${themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                Feel free to email directly or reach out on social media platforms.
              </p>

              {/* Location Card */}
              <div
                className={`p-4 rounded-2xl border flex items-center gap-3.5 mb-6 ${
                  themeMode === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400">University &amp; Base</div>
                  <div className={`text-xs sm:text-sm font-semibold ${themeMode === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                    SVU Barrackpore, Kolkata, India
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-5 border-t border-white/10">
                <div className="text-xs font-mono font-medium text-slate-400 mb-3">
                  Connect on Socials
                </div>
                <div className="flex items-center gap-3">
                  {/* GitHub */}
                  <a
                    id="social-github-btn"
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex-1 p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-mono font-semibold transition-all hover:scale-105 cursor-pointer ${
                      themeMode === 'dark'
                        ? 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40'
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    id="social-linkedin-btn"
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex-1 p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-mono font-semibold transition-all hover:scale-105 cursor-pointer ${
                      themeMode === 'dark'
                        ? 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40'
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:border-blue-300'
                    }`}
                  >
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Contact Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-container"
              className={`p-7 sm:p-9 rounded-3xl border hover-spin-border backdrop-blur-xl transition-all duration-300 ${
                themeMode === 'dark'
                  ? 'bg-white/[0.03] border-[rgba(34,211,238,0.25)] hover:border-[rgba(34,211,238,0.6)] shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                  : 'bg-white/90 border-[rgba(14,165,233,0.25)] hover:border-[rgba(14,165,233,0.6)] shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]'
              }`}
            >
              <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                <MessageSquare className="w-5 h-5 text-cyan-400" />
                <span>Send a Message</span>
              </h3>

              {isSubmitted && (
                <div
                  id="contact-success-alert"
                  className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-3 text-sm font-medium animate-in fade-in slide-in-from-top duration-300"
                >
                  <Check className="w-5 h-5 flex-shrink-0" />
                  <span>Thank you! Your message has been stored in database and sent successfully. Kundan will reply soon.</span>
                </div>
              )}

              {errorMessage && (
                <div
                  id="contact-error-alert"
                  className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center gap-3 text-sm font-medium animate-in fade-in slide-in-from-top duration-300"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className={`block text-xs font-mono font-medium mb-1.5 ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Johnson"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                        themeMode === 'dark'
                          ? 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className={`block text-xs font-mono font-medium mb-1.5 ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                        themeMode === 'dark'
                          ? 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className={`block text-xs font-mono font-medium mb-1.5 ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Collaboration / Greeting"
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                      themeMode === 'dark'
                        ? 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className={`block text-xs font-mono font-medium mb-1.5 ${themeMode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your requirements, project details, or query here..."
                    className={`w-full p-4 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none ${
                      themeMode === 'dark'
                        ? 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  id="btn-submit-message"
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] ${themeConfig.primaryButton}`}
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
