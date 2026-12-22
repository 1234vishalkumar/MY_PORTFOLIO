import type { ProjectItem } from '../../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  if (project.image) {
    return (
      <div className={`relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 ${className}`}>
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-5 ${className}`}
    >
      {/* Subtle grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Emerald glow */}
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-accent/15 blur-2xl"
      />

      {project.visualKey === 'fake-news' && (
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="20" y="22" width="170" height="136" rx="10" fill="#18181b" stroke="#27272a" />
          <rect x="34" y="38" width="90" height="8" rx="4" fill="#3f3f46" />
          <rect x="34" y="56" width="140" height="5" rx="2.5" fill="#27272a" />
          <rect x="34" y="68" width="132" height="5" rx="2.5" fill="#27272a" />
          <rect x="34" y="80" width="118" height="5" rx="2.5" fill="#27272a" />
          <rect x="34" y="102" width="142" height="40" rx="6" fill="#09090b" stroke="#10b981" strokeOpacity="0.4" />
          <text x="46" y="120" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono, monospace">
            TF-IDF · LOGREG
          </text>
          <text x="46" y="134" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
            NLP Classification
          </text>
          <rect x="208" y="36" width="92" height="48" rx="8" fill="#18181b" stroke="#27272a" />
          <text x="220" y="56" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
            API
          </text>
          <text x="220" y="72" fill="#e4e4e7" fontSize="11" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
            FastAPI
          </text>
          <rect x="208" y="96" width="92" height="48" rx="8" fill="#18181b" stroke="#27272a" />
          <text x="220" y="116" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
            STORE
          </text>
          <text x="220" y="132" fill="#10b981" fontSize="11" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
            SQLite
          </text>
          <path d="M190 60 L208 60 M190 120 L208 120" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      )}

      {project.visualKey === 'delivery' && (
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="16" y="16" width="288" height="148" rx="10" fill="#18181b" stroke="#27272a" />
          <rect x="30" y="30" width="80" height="32" rx="6" fill="#09090b" stroke="#27272a" />
          <rect x="120" y="30" width="80" height="32" rx="6" fill="#09090b" stroke="#27272a" />
          <rect x="210" y="30" width="80" height="32" rx="6" fill="#09090b" stroke="#10b981" strokeOpacity="0.4" />
          <rect x="40" y="40" width="38" height="4" rx="2" fill="#3f3f46" />
          <rect x="40" y="49" width="22" height="6" rx="2" fill="#e4e4e7" />
          <rect x="130" y="40" width="44" height="4" rx="2" fill="#3f3f46" />
          <rect x="130" y="49" width="28" height="6" rx="2" fill="#e4e4e7" />
          <rect x="220" y="40" width="42" height="4" rx="2" fill="#3f3f46" />
          <rect x="220" y="49" width="32" height="6" rx="2" fill="#10b981" />
          {/* Bar chart schematic */}
          <rect x="30" y="74" width="166" height="76" rx="6" fill="#09090b" stroke="#27272a" />
          {[32, 48, 28, 56, 42, 62, 50].map((h, i) => (
            <rect
              key={i}
              x={44 + i * 21}
              y={140 - h}
              width="12"
              height={h}
              rx="3"
              fill={i === 5 ? '#10b981' : '#27272a'}
            />
          ))}
          {/* Line trend schematic */}
          <rect x="206" y="74" width="84" height="76" rx="6" fill="#09090b" stroke="#27272a" />
          <polyline
            points="216,130 232,118 248,122 264,98 280,90"
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="280" cy="90" r="3" fill="#10b981" />
        </svg>
      )}

      {project.visualKey === 'dna' && (
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="20" y="20" width="280" height="140" rx="10" fill="#18181b" stroke="#27272a" />
          {/* Stylized DNA double strand */}
          <path
            d="M44 65 Q80 28 116 65 T188 65 T260 65"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.2"
          />
          <path
            d="M44 105 Q80 142 116 105 T188 105 T260 105"
            fill="none"
            stroke="#52525b"
            strokeWidth="2.2"
          />
          {[62, 80, 98, 134, 152, 170, 206, 224, 242].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={i % 3 === 1 ? 50 : 62}
              x2={x}
              y2={i % 3 === 1 ? 120 : 108}
              stroke="#10b981"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
          ))}
          <text x="36" y="146" fill="#a1a1aa" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ATG · GCT · K-MER VECTORIZATION → SCIKIT-LEARN
          </text>
        </svg>
      )}

      {project.visualKey === 'orange' && (
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="22" y="18" width="276" height="144" rx="10" fill="#18181b" stroke="#27272a" />
          <rect x="22" y="18" width="276" height="24" rx="10" fill="#09090b" />
          <circle cx="38" cy="30" r="3" fill="#52525b" />
          <circle cx="49" cy="30" r="3" fill="#52525b" />
          <circle cx="60" cy="30" r="3" fill="#10b981" />
          <rect x="38" y="56" width="110" height="88" rx="7" fill="#09090b" stroke="#27272a" />
          <rect x="50" y="70" width="60" height="7" rx="3.5" fill="#10b981" />
          <rect x="50" y="85" width="84" height="4" rx="2" fill="#3f3f46" />
          <rect x="50" y="95" width="76" height="4" rx="2" fill="#27272a" />
          <rect x="50" y="114" width="52" height="18" rx="5" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeOpacity="0.5" />
          <rect x="162" y="56" width="120" height="40" rx="7" fill="#09090b" stroke="#27272a" />
          <rect x="162" y="104" width="120" height="40" rx="7" fill="#09090b" stroke="#27272a" />
          <rect x="174" y="69" width="72" height="5" rx="2.5" fill="#52525b" />
          <rect x="174" y="80" width="90" height="4" rx="2" fill="#27272a" />
          <rect x="174" y="117" width="64" height="5" rx="2.5" fill="#52525b" />
          <rect x="174" y="128" width="84" height="4" rx="2" fill="#27272a" />
        </svg>
      )}

      {project.visualKey === 'datamend' && (
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full" aria-hidden="true">
          {[
            { x: 18, y: 26, w: 88, label: 'PREP STUDIO', sub: 'Clean & Cap' },
            { x: 116, y: 26, w: 88, label: '6D QUALITY', sub: 'Rules & Drift' },
            { x: 214, y: 26, w: 88, label: 'DUCKDB SQL', sub: 'Workspace' },
            { x: 18, y: 86, w: 88, label: 'ANALYSIS', sub: 'ECharts Lab' },
            { x: 116, y: 86, w: 88, label: 'DASHBOARDS', sub: 'Multi-Page' },
            { x: 214, y: 86, w: 88, label: 'AI ASSISTANT', sub: 'In Progress', planned: true },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height="48"
                rx="8"
                fill="#18181b"
                stroke={node.planned ? '#fbbf24' : node.label === '6D QUALITY' ? '#10b981' : '#27272a'}
                strokeDasharray={node.planned ? '4 3' : undefined}
              />
              <text
                x={node.x + 10}
                y={node.y + 18}
                fill={node.planned ? '#fbbf24' : '#10b981'}
                fontSize="7"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
              <text
                x={node.x + 10}
                y={node.y + 35}
                fill="#e4e4e7"
                fontSize="10"
                fontWeight="600"
                fontFamily="Space Grotesk, sans-serif"
              >
                {node.sub}
              </text>
            </g>
          ))}
          <text
            x="160"
            y="156"
            textAnchor="middle"
            fill="#a1a1aa"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            REACT · TYPESCRIPT · FASTAPI · DUCKDB
          </text>
        </svg>
      )}
    </div>
  );
}
