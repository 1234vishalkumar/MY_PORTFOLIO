import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../../data';
import { Badge } from '../ui/Badge';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-200/70 bg-zinc-100/50 py-24 dark:border-zinc-800/70 dark:bg-zinc-950/60 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Professional"
          accent="journey."
          description="Practical roles spanning data quality assurance, annotation review, SQL/Python analytics, and Power BI reporting."
        />

        <div className="relative space-y-6 pl-6 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-gradient-to-b before:from-accent before:via-zinc-300 before:to-transparent dark:before:via-zinc-800 sm:pl-10 sm:before:left-[11px]">
          {experiences.map((exp, idx) => (
            <MotionReveal key={exp.id} delay={0.08 * idx} className="relative">
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-surface-light dark:bg-surface-dark sm:-left-[37px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80 md:flex-row md:items-start">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Badge variant="accent">
                        <Briefcase className="h-3 w-3" />
                        {exp.type}
                      </Badge>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 font-medium text-accent-dark dark:text-accent">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400 md:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                      <Calendar className="h-3.5 w-3.5 text-accent-dark dark:text-accent" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 md:pr-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tools.map((tool) => (
                    <Badge key={tool}>{tool}</Badge>
                  ))}
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
