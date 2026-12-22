import { BarChart3, Code2, GraduationCap, ShieldCheck } from 'lucide-react';
import { educationList, profile } from '../../data';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

const focusIcons = [BarChart3, ShieldCheck, Code2];

export function About() {
  const degree = educationList[0];

  return (
    <section
      id="about"
      className="border-t border-zinc-200/70 bg-zinc-100/50 py-24 dark:border-zinc-800/70 dark:bg-zinc-950/60 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Reliable data."
          accent="Practical software."
          description="Grounded in Information Science and shaped by hands-on work in data quality, analytics, and web development."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial narrative */}
          <MotionReveal className="space-y-5 lg:col-span-7">
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-[1.85] text-zinc-700 dark:text-zinc-300 sm:text-[1.03rem]"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800 dark:bg-surface-darkCard">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-dark dark:text-accent">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Education
                </div>
                <div className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100 sm:text-base">
                  {degree.degree}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400">
                  {degree.institution}
                  {degree.affiliation ? ` · ${degree.affiliation}` : ''}
                </div>
                {degree.score && (
                  <div className="mt-1 font-mono text-xs font-medium text-accent-dark dark:text-accent">
                    {degree.score}
                  </div>
                )}
              </div>
            </div>
          </MotionReveal>

          {/* 3 focus pillar cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {profile.focusAreas.map((area, idx) => {
              const Icon = focusIcons[idx] ?? Code2;
              return (
                <MotionReveal key={area.title} delay={0.08 * (idx + 1)}>
                  <SpotlightCard className="p-6">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent-dark dark:text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {area.description}
                    </p>
                  </SpotlightCard>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
