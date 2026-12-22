import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navItems, profile, socials } from '../../data';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useResumeDownload } from '../../hooks/useResumeDownload';
import type { Theme } from '../../hooks/useTheme';
import { ThemeToggle } from '../ui/ThemeToggle';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const sectionIds = navItems.map((i) => i.id);

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeId = useActiveSection(sectionIds);
  const { status: resumeStatus, handleDownload } = useResumeDownload();

  const github = socials.find((s) => s.id === 'github');
  const linkedin = socials.find((s) => s.id === 'linkedin');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const goToSection = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-zinc-200/80 bg-surface-light/85 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-surface-dark/80'
            : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex shrink-0 items-center gap-1.5 font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            <span>{profile.firstName}</span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 rounded-full border border-zinc-200/80 bg-white/70 p-1 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/60 lg:flex">
            {navItems.map((item) => {
              const active = isHome && activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.id)}
                    className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors xl:px-3 ${
                      active
                        ? 'text-zinc-900 dark:text-zinc-50'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-zinc-200/80 dark:bg-zinc-800"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="hidden h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-600 transition-colors hover:border-accent/60 hover:text-accent-dark dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-accent/50 dark:hover:text-accent sm:inline-flex"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="hidden h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-600 transition-colors hover:border-accent/60 hover:text-accent-dark dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-accent/50 dark:hover:text-accent sm:inline-flex"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={handleDownload}
              disabled={resumeStatus === 'checking'}
              title={
                resumeStatus === 'missing'
                  ? 'Add PDF at public/resume/Vishal-Kumar-Resume.pdf'
                  : 'Download Resume'
              }
              className="hidden items-center gap-1.5 rounded-lg border border-zinc-900 bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-60 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{resumeStatus === 'missing' ? 'PDF Not Added' : 'Resume'}</span>
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed left-4 right-4 top-[4.5rem] z-40 rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-2xl backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/95 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isHome && activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSection(item.id)}
                    className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? 'bg-accent/10 text-accent-dark dark:text-accent-soft'
                        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
              >
                <Download className="h-4 w-4" />
                {resumeStatus === 'missing' ? 'Resume PDF Not Added' : 'Download Resume'}
              </button>
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
