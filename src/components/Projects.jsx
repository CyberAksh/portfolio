import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FolderGit2, Github, Info } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [notice, setNotice] = useState(null);

  const handleLinkClick = (e, url, projectTitle, linkType) => {
    if (!url || url === '#') {
      e.preventDefault();
      setNotice(
        `${linkType} link for "${projectTitle}" is currently a placeholder (#). Update it in src/data/portfolioData.js.`
      );
      setTimeout(() => setNotice(null), 4000);
    }
  };

  return (
    <section id="projects" className="scroll-mt-20 py-20 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="03 // ACADEMIC PROJECTS"
          title="Featured Engineering Work"
          subtitle="Hands-on academic builds exploring real-world datasets, data visualization, and rule-based AI reasoning."
        />

        {/* Optional Placeholder URL Notice */}
        <AnimatePresence>
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-700 dark:text-[#38BDF8] text-sm"
            >
              <Info className="w-4 h-4 shrink-0" />
              <span>{notice}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-sky-500/40 hover:shadow-glow transition-all"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-sky-500/15 to-indigo-500/15 border border-sky-500/25 text-sky-600 dark:text-[#38BDF8]">
                    <FolderGit2 className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full font-mono text-[11px] font-medium bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-300">
                    {project.highlight}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <p className="font-mono text-xs text-sky-600 dark:text-[#38BDF8] mb-1">
                  {project.subtitle}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] group-hover:text-sky-600 dark:group-hover:text-[#38BDF8] transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md font-mono text-xs font-medium bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target={project.githubUrl === '#' ? undefined : '_blank'}
                  rel={project.githubUrl === '#' ? undefined : 'noopener noreferrer'}
                  onClick={(e) => handleLinkClick(e, project.githubUrl, project.title, 'GitHub Code')}
                  title={
                    project.githubUrl === '#'
                      ? 'Placeholder URL (#) — replace with your GitHub repository link'
                      : `Open ${project.title} on GitHub`
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white/10 text-white hover:bg-slate-800 dark:hover:bg-white/15 border border-transparent dark:border-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Code</span>
                </a>

                <a
                  href={project.liveUrl}
                  target={project.liveUrl === '#' ? undefined : '_blank'}
                  rel={project.liveUrl === '#' ? undefined : 'noopener noreferrer'}
                  onClick={(e) => handleLinkClick(e, project.liveUrl, project.title, 'Live Demo')}
                  title={
                    project.liveUrl === '#'
                      ? 'Placeholder URL (#) — replace with your Live Demo link'
                      : `Open ${project.title} Live Demo`
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-500/10 text-sky-700 dark:text-[#38BDF8] border border-sky-500/25 hover:bg-sky-500/20 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>

                {(project.githubUrl === '#' || project.liveUrl === '#') && (
                  <span className="ml-auto font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    {project.githubUrl === '#' && project.liveUrl === '#'
                      ? 'URLs: placeholder'
                      : 'Demo: placeholder'}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
