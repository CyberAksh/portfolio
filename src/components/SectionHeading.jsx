import { motion } from 'framer-motion';

export default function SectionHeading({ tag, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-12 md:mb-14"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-[#38BDF8] font-mono text-xs font-medium mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-[#38BDF8]" />
        <span>{tag}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-[#94A3B8]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
