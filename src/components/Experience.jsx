import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="04 // EXPERIENCE & LEADERSHIP"
          title="Programs, Campus Roles &amp; Leadership"
          subtitle="Driving developer communities, entrepreneurship initiatives, and student leadership across technical and academic environments."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#38BDF8] via-[#6366F1] to-transparent opacity-50"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => {
              const isLeadership = exp.categoryType === 'leadership';
              const BadgeIcon = isLeadership ? Award : Briefcase;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[31px] top-7 w-4 h-4 rounded-full border-2 border-white dark:border-[#0B1120] shadow-md ${
                      isLeadership
                        ? 'bg-indigo-500 dark:bg-[#6366F1]'
                        : 'bg-sky-500 dark:bg-[#38BDF8]'
                    }`}
                  />

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={`glass-card rounded-2xl p-6 sm:p-7 transition-all ${
                      isLeadership
                        ? 'hover:border-indigo-500/40 hover:shadow-glow-indigo'
                        : 'hover:border-sky-500/40 hover:shadow-glow'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-medium border ${
                          isLeadership
                            ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-600 dark:text-indigo-300'
                            : 'bg-sky-500/10 border-sky-500/25 text-sky-700 dark:text-[#38BDF8]'
                        }`}
                      >
                        <BadgeIcon className="w-3.5 h-3.5" />
                        <span>{exp.category}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.duration}</span>
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-medium text-sky-600 dark:text-[#38BDF8]">
                      {exp.organization}
                    </p>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                      {exp.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
