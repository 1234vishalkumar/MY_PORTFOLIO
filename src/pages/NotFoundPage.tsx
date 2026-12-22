import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-dark dark:text-accent">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        The link you followed may be broken or moved. Head back to the portfolio overview to explore
        my work.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </section>
  );
}
