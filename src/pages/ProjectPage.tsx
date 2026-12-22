import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock, GitFork, Github, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProjectVisual } from '../components/projects/ProjectVisual';
import { Badge } from '../components/ui/Badge';
import { getProjectBySlug, projects } from '../data';
import { useGitHubRepo } from '../hooks/useGitHubRepo';
import { NotFoundPage } from './NotFoundPage';

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const repoMeta = useGitHubRepo(project?.githubUrl);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} — Vishal Kumar`;
    }
    return () => {
      document.title = 'Vishal Kumar — Data Analytics, Data Quality & Software Developer';
    };
  }, [project]);

  if (!project) return <NotFoundPage />;

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const isOngoing = project.status === 'Active Development';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8"
    >
      <Link
        to="/#projects"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-accent-dark dark:text-zinc-400 dark:hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Portfolio
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge variant={isOngoing ? 'amber' : 'accent'}>
          {isOngoing && <Clock className="h-3 w-3" />}
          {project.status}
        </Badge>
        <Badge variant="outline">{project.timeline}</Badge>
        {project.categories.map((cat) => (
          <Badge key={cat} variant="outline">
            {cat}
          </Badge>
        ))}
      </div>

      <h1 className="font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        {project.summary}
      </p>

      {/* Action Links */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-accent"
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-accent bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent-dark dark:text-accent-soft"
          >
            Open Live Demo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
        {!project.githubUrl && !project.liveUrl && (
          <span className="rounded-xl border border-zinc-200 bg-zinc-100 px-4 py-2 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            {isOngoing
              ? 'Repository will be linked once public release is published.'
              : 'Local Power BI Desktop / portfolio project.'}
          </span>
        )}
        {repoMeta && (
          <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200 bg-white/80 px-3.5 py-2 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            {repoMeta.language && <span>{repoMeta.language}</span>}
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-amber-500" />
              {repoMeta.stars}
            </span>
            <span className="inline-flex items-center gap-1">
              <GitFork className="h-3.5 w-3.5 text-zinc-400" />
              {repoMeta.forks}
            </span>
            <span className="text-zinc-500">Updated {repoMeta.updatedAt}</span>
          </div>
        )}
      </div>

      {/* Preview Visual */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <ProjectVisual project={project} />
      </div>

      {/* Case Study Content */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800 dark:bg-surface-darkCard">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark dark:text-accent">
            Problem Statement
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.problemStatement}
          </p>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800 dark:bg-surface-darkCard">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark dark:text-accent">
            My Contribution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.contribution}
          </p>
        </section>
      </div>

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white/80 p-6 sm:p-8 dark:border-zinc-800 dark:bg-surface-darkCard">
        <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark dark:text-accent">
          {isOngoing ? 'Implemented Modules' : 'Key Features'}
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {project.plannedFeatures && project.plannedFeatures.length > 0 && (
          <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-amber-600 dark:text-amber-300">
              Planned Roadmap (Not Yet Released)
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.plannedFeatures.map((plan) => (
                <li
                  key={plan}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                >
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>{plan}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="mt-8">
        <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
          Technologies Used
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </section>

      {/* Next Project */}
      <div className="mt-14 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <Link
          to={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white/80 p-6 transition-colors hover:border-accent dark:border-zinc-800 dark:bg-surface-darkCard"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Next Project
            </span>
            <div className="mt-1 font-display text-xl font-semibold text-zinc-900 group-hover:text-accent-dark dark:text-zinc-50 dark:group-hover:text-accent">
              {nextProject.title}
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-accent" />
        </Link>
      </div>
    </motion.article>
  );
}
