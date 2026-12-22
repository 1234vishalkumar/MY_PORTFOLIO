export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  focus?: string[];
  /** Add verified certificate URL here when ready */
  credentialUrl?: string;
}

export interface HighlightItem {
  id: string;
  category: 'Experience' | 'Internship' | 'Projects' | 'Learning';
  title: string;
  subtitle: string;
  description: string;
}

/**
 * Verified certifications & learning milestones.
 * Add `credentialUrl` on any item to display a clickable verification link automatically.
 */
export const certifications: CertificationItem[] = [
  {
    id: 'cdasc',
    name: 'Certified Data Analyst in Supply Chain (CDASC)',
    issuer: 'Logistics Sector Skill Council',
    focus: ['Excel', 'SQL', 'Power BI'],
    credentialUrl: '',
  },
  {
    id: 'nptel-java-2024',
    name: 'NPTEL e-Certificate: Programming in Java',
    issuer: 'NPTEL',
    year: '2024',
    focus: ['Java', 'OOP'],
    credentialUrl: '',
  },
  {
    id: 'nptel-dsa-java-2024',
    name: 'NPTEL e-Certificate: Data Structures and Algorithms using Java',
    issuer: 'NPTEL',
    year: '2024',
    focus: ['DSA', 'Java'],
    credentialUrl: '',
  },
  {
    id: 'nptel-python-2023',
    name: 'NPTEL e-Certificate: The Joy of Computing using Python',
    issuer: 'NPTEL',
    year: '2023',
    focus: ['Python', 'Problem Solving'],
    credentialUrl: '',
  },
  {
    id: 'infosys-springboard',
    name: 'Cloud Computing & Natural Language Processing modules',
    issuer: 'Infosys Springboard',
    focus: ['Cloud Computing', 'NLP'],
    credentialUrl: '',
  },
];

export const highlights: HighlightItem[] = [
  {
    id: 'industry-qa',
    category: 'Experience',
    title: 'Data Quality Analyst (QCC)',
    subtitle: 'Human Archive Technologies · Aug – Dec 2026',
    description:
      'Action-based video annotation, bounding box tracking, 21 anatomical hand keypoint labelling, and quality validation.',
  },
  {
    id: 'analytics-internship',
    category: 'Internship',
    title: 'Data Analytics Internship',
    subtitle: 'Metiskill Global Solution Pvt Ltd · Jan – May 2026',
    description:
      'Excel cleaning, SQL manipulation, Python/Pandas/NumPy analysis, and interactive Power BI dashboard development.',
  },
  {
    id: 'multidisciplinary-projects',
    category: 'Projects',
    title: 'Cross-Domain Project Portfolio',
    subtitle: 'ML · BI · Full-Stack Platforms',
    description:
      'Enhanced DNA Forensic Analyst System, DataMend (active development), Fake News Analyzer, Delivery Performance BI, and Orange Support Hub.',
  },
];
