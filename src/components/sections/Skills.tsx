import { BarChart3, Code2, Cpu, Globe, Wrench } from 'lucide-react';
import { skillCategories } from '../../data';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  'data-analytics': Cpu,
  'business-intelligence': BarChart3,
  'web-development': Globe,
  tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-zinc-200/70 py-24 dark:border-zinc-800/70 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Tools & technologies"
          accent="I work with."
          description="Grouped cleanly across analytics, business intelligence, software engineering, and daily development workflow."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const spanClass = category.id === 'web-development' ? 'md:col-span-2 lg:col-span-2' : '';
            return (
              <MotionReveal key={category.id} delay={0.05 * idx} className={spanClass}>
                <SpotlightCard className="flex h-full flex-col p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {category.description}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-accent-dark dark:border-zinc-800 dark:bg-zinc-900 dark:text-accent">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-accent/50 hover:text-accent-dark dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-accent/50 dark:hover:text-accent-soft"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
