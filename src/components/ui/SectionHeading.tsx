import { MotionReveal } from './MotionReveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <MotionReveal className={`mb-12 md:mb-16 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <div
        className={`mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-dark dark:text-accent ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span>{index}</span>
        <span className="h-px w-6 bg-accent/50" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}{' '}
        {accent && <span className="text-zinc-400 dark:text-zinc-500">{accent}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[1.03rem]">
          {description}
        </p>
      )}
    </MotionReveal>
  );
}
