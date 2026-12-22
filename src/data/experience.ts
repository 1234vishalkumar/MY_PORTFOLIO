export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  responsibilities: string[];
  tools: string[];
}

/** Reverse chronological order (most recent first) */
export const experiences: ExperienceItem[] = [
  {
    id: 'human-archive',
    company: 'Human Archive Technologies',
    role: 'Data Quality Analyst (Quality Control Centre)',
    period: 'August 2026 – December 2026',
    location: 'Bengaluru, India',
    type: 'Quality Control',
    responsibilities: [
      'Action-based video data annotation across structured task workflows.',
      'Bounding box face and hand tracking with spatial consistency.',
      '21 anatomical hand keypoint labelling for fine-grained motion capture data.',
      'Manual review and quality assurance validation against task specifications.',
      'Checking annotated data for accuracy and guideline consistency.',
    ],
    tools: [
      'Video Annotation',
      'Bounding Box Tracking',
      '21 Hand Keypoints',
      'Quality Assurance',
      'Data Validation',
    ],
  },
  {
    id: 'metiskill',
    company: 'Metiskill Global Solution Pvt Ltd',
    role: 'Data Analytics Intern',
    period: 'January 2026 – May 2026',
    location: 'Bengaluru, India',
    type: 'Internship',
    responsibilities: [
      'Data cleaning and transformation using Excel.',
      'SQL-based data manipulation.',
      'Data analysis using Python, Pandas and NumPy.',
      'Building interactive Power BI dashboards.',
      'Creating reports and data visualizations.',
    ],
    tools: ['Excel', 'SQL', 'Python', 'Pandas', 'NumPy', 'Power BI'],
  },
];
