import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../../data/projects';
import { Badge } from '../ui/Badge';
import { SpotlightCard } from '../ui/SpotlightCard';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isOngoing = project.status === 'In Development';

  return (
    <SpotlightCard className="flex h-full flex-col">
      <Link
        to={`/projects/${project.slug}`}
        className="block overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
        aria-label={`Open ${project.title} case study`}
      >
        <ProjectVisual project={project} />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Badge variant={isOngoing ? 'amber' : 'accent'}>{project.status}</Badge>
          <span className="font-mono text-[11px] text-zinc-500">
            {project.categories[0]}
          </span>
        </div>

        <Link to={`/projects/${project.slug}`} className="group/title">
          <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 transition-colors group-hover/title:text-accent-dark dark:text-zinc-50 dark:group-hover/title:text-accent">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {project.technologies.length > 5 && (
            <Badge variant="outline">+{project.technologies.length - 5}</Badge>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 transition-colors hover:text-accent-dark dark:text-zinc-100 dark:hover:text-accent"
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-accent hover:text-accent-dark dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-accent dark:hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-950 transition-colors hover:bg-accent-soft"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
