export interface HighlightItem {
  id: string;
  category: 'Experience' | 'Internship' | 'Projects' | 'Learning';
  title: string;
  subtitle: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export const highlights: HighlightItem[] = [
  {
    id: 'industry-qa',
    category: 'Experience',
    title: 'Data Quality & Annotation Role',
    subtitle: 'Human Archive Technologies · Aug – Dec 2026',
    description:
      'Hands-on video data annotation, hand tracking annotation, manual labelling, and quality validation under strict guideline compliance.',
  },
  {
    id: 'analytics-internship',
    category: 'Internship',
    title: 'Data Analytics Internship',
    subtitle: 'Metiskill Global Solution Pvt Ltd · Jan – May 2026',
    description:
      'Practical workflow spanning Excel cleaning, SQL querying, Python/Pandas/NumPy analysis, and interactive Power BI dashboard development.',
  },
  {
    id: 'multidisciplinary-projects',
    category: 'Projects',
    title: 'Cross-Domain Project Portfolio',
    subtitle: 'ML · BI · Web Development',
    description:
      'Built practical systems across NLP classification, BI delivery analytics, genomic ML modeling, responsive web UI, and ongoing DataMend architecture.',
  },
  {
    id: 'continuous-learning',
    category: 'Learning',
    title: 'Data-to-Product Engineering Focus',
    subtitle: 'Self-directed Technical Growth',
    description:
      'Continuously deepening skills across SQL modeling, DAX/Power BI reporting, Python backend APIs (FastAPI, Django), and modern React/TypeScript frontends.',
  },
];

/**
 * Add verified certifications here whenever you are ready.
 * Intentionally left empty until verified credential details are provided.
 */
export const certifications: CertificationItem[] = [];
