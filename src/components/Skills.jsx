import { motion } from 'framer-motion';
import { Code2, Cpu, ShieldCheck, Users, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  Code2,
  Cpu,
  Wrench,
  ShieldCheck,
  Users,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-20 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="02 // TECHNICAL SKILLS"
          title="Core Stack &amp; Capabilities"
          subtitle="Structured across systems programming, foundational computer science, developer tooling, and collaborative leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            const isIndigo = category.accent === 'indigo';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
                className={`glass-card rounded-2xl p-6 transition-all ${
                  isIndigo
                    ? 'hover:border-indigo-500/40 hover:shadow-glow-indigo'
                    : 'hover:border-sky-500/40 hover:shadow-glow'
                } ${idx === SKILL_CATEGORIES.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <div
                    className={`p-3 rounded-xl border ${
                      isIndigo
                        ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-600 dark:text-[#6366F1]'
                        : 'bg-sky-500/10 border-sky-500/25 text-sky-600 dark:text-[#38BDF8]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center px-3 py-1.5 rounded-lg font-mono text-xs font-medium border transition-colors ${
                        isIndigo
                          ? 'bg-indigo-500/5 dark:bg-indigo-500/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                          : 'bg-sky-500/5 dark:bg-sky-500/10 border-sky-500/20 text-sky-700 dark:text-sky-300'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
