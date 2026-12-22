import { Award, Briefcase, FolderGit2, Sparkles } from 'lucide-react';
import { certifications, highlights } from '../../data';
import { Badge } from '../ui/Badge';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeading } from '../ui/SectionHeading';

const iconMap = {
  Experience: Briefcase,
  Internship: Sparkles,
  Projects: FolderGit2,
  Learning: Award,
};

export function Achievements() {
  return (
    <section
      id="highlights"
      className="border-t border-zinc-200/70 py-24 dark:border-zinc-800/70 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Highlights"
          title="Verified milestones"
          accent="& continuous growth."
          description="Grounded in actual roles, completed systems, and ongoing technical learning — no inflated claims."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, idx) => {
            const Icon = iconMap[item.category];
            return (
              <MotionReveal key={item.id} delay={0.05 * idx}>
                <div className="flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white/80 p-5 dark:border-zinc-800/80 dark:bg-surface-darkCard">
                  <div className="mb-4 flex items-center justify-between">
                    <Icon className="h-4 w-4 text-accent-dark dark:text-accent" />
                    <Badge variant="outline">{item.category}</Badge>
                  </div>
                  <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        {/* Certifications container — stays clean when empty, automatically renders when added to src/data/achievements.ts */}
        {certifications.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800 dark:bg-surface-darkCard"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-dark dark:text-accent">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent"
                      >
                        {cert.name}
                      </a>
                    ) : (
                      cert.name
                    )}
                  </h4>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
