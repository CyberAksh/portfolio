import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [socialNotice, setSocialNotice] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text, field) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const handleSocialClick = (e, url, platform) => {
    if (!url || url === '#') {
      e.preventDefault();
      setSocialNotice(
        `${platform} profile URL is currently a placeholder (#). Update it in src/data/portfolioData.js.`
      );
      setTimeout(() => setSocialNotice(null), 3500);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="06 // GET IN TOUCH"
          title="Let&apos;s Connect"
          subtitle="Open to Graduate Engineer Trainee roles, Software Engineering internships, and technical collaborations. Reach out directly or drop a message below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-sky-500/40 transition-colors">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 min-w-0 group"
              >
                <span className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-[#38BDF8] shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F8FAFC] truncate group-hover:text-sky-600 dark:group-hover:text-[#38BDF8] transition-colors">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-[#38BDF8] hover:border-sky-500/40 transition-colors shrink-0"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-sky-500/40 transition-colors">
              <a href={PROFILE.phoneHref} className="flex items-center gap-4 min-w-0 group">
                <span className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-[#6366F1] shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                    Phone
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F8FAFC] group-hover:text-sky-600 dark:group-hover:text-[#38BDF8] transition-colors">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-[#38BDF8] hover:border-sky-500/40 transition-colors shrink-0"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-sky-500/40 transition-colors">
              <div className="flex items-center gap-4 min-w-0">
                <span className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-[#38BDF8] shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.location, 'location')}
                aria-label="Copy location"
                className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-[#38BDF8] hover:border-sky-500/40 transition-colors shrink-0"
              >
                {copiedField === 'location' ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Social Links Card */}
            <div className="glass-card rounded-2xl p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8] mb-3.5">
                Social Profiles
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.socials.github}
                  target={PROFILE.socials.github === '#' ? undefined : '_blank'}
                  rel={PROFILE.socials.github === '#' ? undefined : 'noopener noreferrer'}
                  onClick={(e) => handleSocialClick(e, PROFILE.socials.github, 'GitHub')}
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-[#38BDF8] transition-colors text-sm font-medium"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.socials.linkedin}
                  target={PROFILE.socials.linkedin === '#' ? undefined : '_blank'}
                  rel={PROFILE.socials.linkedin === '#' ? undefined : 'noopener noreferrer'}
                  onClick={(e) => handleSocialClick(e, PROFILE.socials.linkedin, 'LinkedIn')}
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-[#38BDF8] transition-colors text-sm font-medium"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              {socialNotice && (
                <p className="mt-3 text-xs font-mono text-sky-600 dark:text-[#38BDF8]">
                  {socialNotice}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC] mb-1.5">
              Send a Direct Message
            </h3>
            <p className="text-sm text-slate-600 dark:text-[#94A3B8] mb-6">
              Have an opportunity or question? Fill out the form below and I&apos;ll get back to
              you promptly.
            </p>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="status"
                  className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Message received!</p>
                    <p className="text-xs opacity-90 mt-0.5">
                      Thank you for reaching out. Akash will respond to your inquiry shortly.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-[#94A3B8] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120]/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 dark:focus:border-[#38BDF8] focus:ring-2 focus:ring-sky-500/20 transition-all text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-[#94A3B8] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120]/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 dark:focus:border-[#38BDF8] focus:ring-2 focus:ring-sky-500/20 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-[#94A3B8] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the role, internship, or project you'd like to discuss..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120]/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 dark:focus:border-[#38BDF8] focus:ring-2 focus:ring-sky-500/20 transition-all text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:brightness-110 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
