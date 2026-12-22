import { ArrowUpRight, Award, Briefcase, FolderGit2, Sparkles } from 'lucide-react';
import { certifications, highlights } from '../../data';
import { Badge } from '../ui/Badge';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

const iconMap = {
  Experience: Briefcase,
  Internship: Sparkles,
  Projects: FolderGit2,
  Learning: Award,
};

export function Achievements() {
  return (
    <section
      id="certifications"
      className="border-t border-zinc-200/70 py-24 dark:border-zinc-800/70 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Certifications & Achievements"
          title="Verified credentials"
          accent="& milestones."
          description="Certifications, coursework, and practical engineering milestones — no fabricated awards or unverified claims."
        />

        {/* Verified Certifications Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <MotionReveal key={cert.id} delay={0.04 * idx}>
              <SpotlightCard className="flex h-full flex-col p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent-dark dark:text-accent">
                    <Award className="h-5 w-5" />
                  </div>
                  {cert.year && <Badge variant="outline">{cert.year}</Badge>}
                </div>

                <h3 className="font-display text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-accent-dark dark:text-accent">
                  {cert.issuer}
                </p>

                {cert.focus && cert.focus.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                    {cert.focus.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                )}

                {cert.credentialUrl && (
                  <div className="mt-auto border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-dark transition-colors hover:underline dark:text-accent"
                    >
                      Verify Credential
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>

        {/* Highlights row */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {highlights.map((item, idx) => {
            const Icon = iconMap[item.category];
            return (
              <MotionReveal key={item.id} delay={0.05 * idx}>
                <div className="flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white/80 p-5 dark:border-zinc-800/80 dark:bg-surface-darkCard">
                  <div className="mb-3 flex items-center justify-between">
                    <Icon className="h-4 w-4 text-accent-dark dark:text-accent" />
                    <Badge variant="outline">{item.category}</Badge>
                  </div>
                  <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </h4>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
