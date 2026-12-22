import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile, socials } from '../../data';
import { useResumeDownload } from '../../hooks/useResumeDownload';
import { HeroVisual } from '../hero/HeroVisual';

export function Hero() {
  const { status: resumeStatus, handleDownload } = useResumeDownload();
  const github = socials.find((s) => s.id === 'github');
  const linkedin = socials.find((s) => s.id === 'linkedin');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16 lg:pb-24"
    >
      {/* Subtle grid background */}
      <div aria-hidden="true" className="hero-grid-bg pointer-events-none absolute inset-0" />
      {/* Subtle emerald top halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-220px] h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl dark:bg-accent/[0.06]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.28fr_0.72fr] lg:gap-10">
        <div>
          {/* Availability & Location */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            {profile.isOpenToWork && (
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent-dark dark:border-accent/25 dark:text-accent-soft">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {profile.availabilityLabel}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </motion.div>

          {/* Identity */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400 sm:text-sm"
          >
            {profile.name}
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]"
          >
            <span className="block">{profile.headlineLines[0]}</span>
            <span className="mt-1 block text-zinc-500 dark:text-zinc-400">
              {profile.headlineLines[1].replace('Matters.', '')}
              <span className="text-accent-dark dark:text-accent">Matters.</span>
            </span>
          </motion.h1>

          {/* Supporting Intro */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            {profile.subheadline}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-dark dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-accent"
            >
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={resumeStatus === 'checking'}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-accent hover:text-accent-dark disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-accent dark:hover:text-accent"
            >
              <Download className="h-4 w-4" />
              <span>{resumeStatus === 'missing' ? 'Add PDF to public/resume' : 'Download Resume'}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-zinc-600 transition-colors hover:text-accent-dark dark:text-zinc-400 dark:hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Resume helper hint when file isn't added yet */}
          {resumeStatus === 'missing' && (
            <p className="mt-3 font-mono text-xs text-amber-700 dark:text-amber-300">
              Place your PDF at <code>public/resume/{profile.resumeFileName}</code> to enable direct downloads.
            </p>
          )}

          {/* Social links & role discipline line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80"
          >
            <div className="flex items-center gap-3">
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-accent-dark dark:text-zinc-400 dark:hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-accent-dark dark:text-zinc-400 dark:hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
            <span className="hidden h-4 w-px bg-zinc-300 dark:bg-zinc-700 sm:inline-block" />
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{profile.role}</p>
          </motion.div>
        </div>

        {/* Right interactive visual */}
        <HeroVisual />
      </div>
    </section>
  );
}
