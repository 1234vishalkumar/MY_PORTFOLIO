import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { projectCategories, projects } from '../../data';
import type { ProjectCategory } from '../../data/projects';
import { ProjectCard } from '../projects/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const catMatch =
        activeCategory === 'All' || project.categories.includes(activeCategory);
      if (!catMatch) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <section
      id="projects"
      className="border-t border-zinc-200/70 py-24 dark:border-zinc-800/70 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Selected work"
          accent="& case studies."
          description="Applied systems across machine learning, business intelligence, web development, and ongoing product architecture."
        />

        {/* Filter & Search Toolbar */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {projectCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'text-zinc-950 dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white/70 text-zinc-600 hover:border-accent/50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools or projects..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-zinc-200 bg-white/80 py-2 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-accent focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.16) }}
                className={idx === 0 && activeCategory === 'All' && !query ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700">
            No projects match your current filter. Try clearing the search query.
          </div>
        )}
      </div>
    </section>
  );
}
