import { ArrowUp } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#070B14]/70 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Copyright */}
        <div className="text-center md:text-left">
          <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
            &copy; 2026 <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">Akash Kumar</span>. All rights reserved.
          </p>
        </div>

        {/* Quick Navigation Links */}
        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs sm:text-sm font-medium text-slate-600 dark:text-[#94A3B8] hover:text-sky-600 dark:hover:text-[#38BDF8] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-[#38BDF8] transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
