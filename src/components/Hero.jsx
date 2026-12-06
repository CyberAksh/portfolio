import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      {/* Background Dot Grid & Radial Gradient Glows */}
      <div className="absolute inset-0 bg-dot-grid pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-sky-400/20 dark:bg-[#38BDF8]/15 blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full bg-indigo-500/15 dark:bg-[#6366F1]/15 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-sky-500/10 dark:bg-[#38BDF8]/10 border border-sky-500/25 dark:border-[#38BDF8]/25 text-sky-700 dark:text-[#38BDF8] text-xs sm:text-sm font-medium mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500 dark:bg-[#38BDF8]" />
              </span>
              <span>{PROFILE.badge}</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 dark:from-[#38BDF8] dark:via-sky-300 dark:to-[#6366F1] bg-clip-text text-transparent">
                Akash Kumar
              </span>
            </h1>

            {/* Animated / Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-4 text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2 flex-wrap"
            >
              <span className="font-mono text-sky-500 dark:text-[#38BDF8]">&gt;_</span>
              <span>{PROFILE.subHeadline}</span>
            </motion.p>

            {/* Short Bio */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#94A3B8] max-w-2xl"
            >
              {PROFILE.shortBio}
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold glass-card text-slate-800 dark:text-[#F8FAFC] hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-[#38BDF8] hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Akash_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold font-mono border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-[#38BDF8] hover:bg-indigo-500/5 hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Quick Tech Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-10 pt-6 border-t border-slate-200/80 dark:border-white/10 w-full max-w-xl flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-500 dark:text-[#94A3B8]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-sky-500 dark:text-[#38BDF8]" />
                Python • C • C++
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-[#6366F1]" />
                DSA &amp; OOP
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-500 dark:text-[#38BDF8]" />
                Cyber Security
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Glowing Tech Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px]">
              {/* Outer Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-[#38BDF8]/40 via-[#6366F1]/30 to-[#38BDF8]/40 blur-2xl opacity-75 animate-pulse"
              />

              {/* Subtle Rotating Corner Accent Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-0.5 rounded-[2rem] bg-gradient-to-br from-[#38BDF8] via-[#6366F1] to-transparent opacity-70"
              />

              {/* Portrait Container */}
              <div className="relative w-full h-full rounded-[1.9rem] overflow-hidden bg-slate-900 border border-white/15 shadow-2xl">
                {!imgError ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt="Portrait of Akash Kumar"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-[50%_15%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#111827] to-[#1e1b4b] text-center p-6">
                    <div className="w-24 h-24 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center font-mono text-3xl font-bold text-[#38BDF8] mb-3">
                      AK
                    </div>
                    <p className="font-mono text-xs text-slate-400">
                      /public/profile.jpg
                    </p>
                  </div>
                )}

                {/* Subtle Bottom Overlay Pill */}
                <div className="absolute inset-x-3 bottom-3 px-3.5 py-2.5 rounded-xl bg-[#0B1120]/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">Akash Kumar</p>
                    <p className="text-[11px] font-mono text-[#38BDF8]">
                      B.Tech CSE • 3rd Sem
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-medium">
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
