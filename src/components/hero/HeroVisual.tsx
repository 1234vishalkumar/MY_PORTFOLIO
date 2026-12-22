import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, ShieldCheck } from 'lucide-react';
import { profile } from '../../data';

export function HeroVisual() {
  const nodes = [
    { icon: Database, label: 'SQL & Data Prep', pos: 'top-4 left-2 sm:-left-6' },
    { icon: ShieldCheck, label: 'Quality Control', pos: 'top-12 right-0 sm:-right-6' },
    { icon: BarChart3, label: 'Power BI & Insights', pos: 'bottom-14 left-0 sm:-left-8' },
    { icon: Code2, label: 'Python & Web Apps', pos: 'bottom-4 right-2 sm:-right-4' },
  ];

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center lg:max-w-[400px]">
      {/* Ambient emerald glow */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-accent/10 blur-3xl dark:bg-accent/[0.08]"
      />

      {/* Concentric rings */}
      <svg
        viewBox="0 0 360 360"
        className="absolute inset-0 h-full w-full text-zinc-300/70 dark:text-zinc-800"
        aria-hidden="true"
      >
        <circle cx="180" cy="180" r="168" fill="none" stroke="currentColor" strokeDasharray="4 6" />
        <circle cx="180" cy="180" r="130" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="180" cy="180" r="94" fill="none" stroke="currentColor" strokeOpacity="0.6" />
        <motion.circle
          cx="180"
          cy="180"
          r="130"
          fill="none"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="60 760"
          strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 180px' }}
        />
      </svg>

      {/* Center portrait / monogram frame */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-white shadow-2xl dark:border-zinc-700/80 dark:bg-zinc-900 sm:h-52 sm:w-52"
      >
        {profile.portraitUrl ? (
          <img
            src={profile.portraitUrl}
            alt={profile.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-white to-zinc-200/80 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900">
            <span className="font-display text-5xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-100">
              VK<span className="text-accent">.</span>
            </span>
            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Portrait Ready
            </span>
          </div>
        )}
      </motion.div>

      {/* Floating discipline chips */}
      {nodes.map(({ icon: Icon, label, pos }, idx) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, idx % 2 === 0 ? -5 : 5, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: 0.25 + idx * 0.1 },
            scale: { duration: 0.5, delay: 0.25 + idx * 0.1 },
            y: { duration: 5 + idx * 0.7, repeat: Infinity, ease: 'easeInOut' },
          }}
          className={`absolute z-20 hidden items-center gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-3 py-1.5 text-[11px] font-medium text-zinc-700 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 dark:text-zinc-200 sm:inline-flex ${pos}`}
        >
          <Icon className="h-3.5 w-3.5 text-accent-dark dark:text-accent" />
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
