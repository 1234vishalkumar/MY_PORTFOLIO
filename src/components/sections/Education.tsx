import { GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../../data';
import { Badge } from '../ui/Badge';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-zinc-200/70 bg-zinc-100/50 py-24 dark:border-zinc-800/70 dark:bg-zinc-950/60 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic"
          accent="foundation."
          description="Formal engineering and foundational education completed in Bengaluru."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {educationList.map((edu, idx) => (
            <MotionReveal key={edu.id} delay={0.07 * idx}>
              <SpotlightCard className="flex h-full flex-col p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent-dark dark:text-accent">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <Badge variant="outline">{edu.level}</Badge>
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm font-medium text-accent-dark dark:text-accent">
                  {edu.institution}
                </p>
                {edu.affiliation && (
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{edu.affiliation}</p>
                )}
                {edu.score && (
                  <div className="mt-3">
                    <Badge variant="accent">{edu.score}</Badge>
                  </div>
                )}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {edu.details}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 border-t border-zinc-200/80 pt-4 font-mono text-xs text-zinc-500 dark:border-zinc-800/80">
                  <MapPin className="h-3.5 w-3.5" />
                  {edu.location}
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
