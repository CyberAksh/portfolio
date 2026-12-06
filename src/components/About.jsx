import { motion } from 'framer-motion';
import { GraduationCap, Languages, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  MapPin,
  GraduationCap,
  Languages,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="01 // ABOUT ME"
          title="Engineering Mindset, Leadership Drive"
          subtitle="Combining a strong academic foundation in Computer Engineering with hands-on problem solving, community leadership, and a security-first curiosity."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Professional Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-sky-600 dark:text-[#38BDF8]">
              <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                profile.summary
              </span>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-200">
              I am a B.Tech Computer Engineering student at{' '}
              <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Shri Vishwakarma Skill University, Haryana
              </span>
              , building a strong foundation in algorithms, object-oriented design, and software
              engineering fundamentals.
            </p>

            <p className="text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              Driven by curiosity in{' '}
              <span className="text-sky-600 dark:text-[#38BDF8] font-medium">
                Competitive Programming
              </span>
              ,{' '}
              <span className="text-indigo-600 dark:text-[#6366F1] font-medium">
                Artificial Intelligence
              </span>
              , and{' '}
              <span className="text-sky-600 dark:text-[#38BDF8] font-medium">
                Cyber Security
              </span>
              , I enjoy translating theoretical concepts into practical tools—from NASA exoplanet
              data dashboards to Prolog-based expert systems.
            </p>

            <p className="text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              Beyond the terminal, I bring a proven track record of campus leadership—having served
              as a <span className="font-medium text-slate-800 dark:text-slate-200">Google Student Ambassador</span>,{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">Campus Ambassador for E-Cell, IIT Bombay</span>,
              and <span className="font-medium text-slate-800 dark:text-slate-200">Head Boy &amp; School Vice Captain</span>.
            </p>
          </motion.div>

          {/* Right Column: Highlight Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl p-5 sm:p-6 hover:border-sky-500/40 transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="p-2.5 rounded-xl bg-gradient-to-br from-sky-500/15 to-indigo-500/15 border border-sky-500/20 text-sky-600 dark:text-[#38BDF8]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8] mb-1.5">
                      {item.label}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F8FAFC] leading-snug">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
