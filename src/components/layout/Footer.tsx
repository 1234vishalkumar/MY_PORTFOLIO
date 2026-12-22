import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navItems, profile, socials } from '../../data';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-surface-light py-10 dark:border-zinc-800/80 dark:bg-surface-dark">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            <span>{profile.name}</span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </Link>
          <p className="mt-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-500">
            © {year} {profile.name} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
          {navItems.slice(1).map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className="transition-colors hover:text-accent-dark dark:hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {socials.map((s) => {
            const Icon = s.id === 'github' ? Github : s.id === 'linkedin' ? Linkedin : Mail;
            return (
              <a
                key={s.id}
                href={s.url}
                target={s.id === 'email' ? undefined : '_blank'}
                rel={s.id === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={s.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-accent/60 hover:text-accent-dark dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-accent/50 dark:hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-accent/60 hover:text-accent-dark dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-accent/50 dark:hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
