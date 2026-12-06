import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-20 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="05 // EDUCATION & ACHIEVEMENTS"
          title="Academic Background &amp; Honours"
          subtitle="Consistent academic performance paired with active participation in athletics, debating, and campus initiatives."
        />

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-sky-500/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-[#38BDF8]">
                    {idx === 0 ? (
                      <GraduationCap className="w-5 h-5" />
                    ) : (
                      <BookOpen className="w-5 h-5" />
                    )}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                  {edu.status}
                </span>
                {edu.score && (
                  <span className="px-2.5 py-1 rounded-full font-mono text-xs font-semibold bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-300">
                    {edu.score}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Co-Curricular Achievements Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 sm:p-8 border-indigo-500/20 dark:border-indigo-500/25 bg-gradient-to-br from-white/90 via-white/80 to-indigo-50/40 dark:from-[#111827]/85 dark:via-[#111827]/80 dark:to-indigo-950/30"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-500/15 to-indigo-500/20 border border-indigo-500/25 text-indigo-600 dark:text-[#38BDF8] w-fit shrink-0">
              <Trophy className="w-7 h-7" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <Award className="w-4 h-4 text-indigo-500 dark:text-[#6366F1]" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {ACHIEVEMENTS.title}
                </h3>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {ACHIEVEMENTS.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {ACHIEVEMENTS.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg font-mono text-xs font-medium bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
