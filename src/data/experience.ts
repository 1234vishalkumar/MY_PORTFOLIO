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

export const experiences: ExperienceItem[] = [
  {
    id: 'human-archive',
    company: 'Human Archive Technologies',
    role: 'Data Quality Analyst / Quality Control',
    period: 'August 2026 – December 2026',
    location: 'Bengaluru, India',
    type: 'Full-Time / Role',
    responsibilities: [
      'Video data annotation across structured task workflows.',
      'Manual labelling and systematic review of dataset samples.',
      'Hand tracking annotation with close attention to spatial accuracy.',
      'Quality assurance and validation against defined task specifications.',
      'Reviewing annotated data to identify inconsistencies and maintain accuracy.',
      'Maintaining strict consistency with evolving project guidelines.',
    ],
    tools: ['Video Annotation', 'Hand Tracking', 'Data QA', 'Quality Validation'],
  },
  {
    id: 'metiskill',
    company: 'Metiskill Global Solution Pvt Ltd',
    role: 'Data Analytics Intern',
    period: 'January 2026 – May 2026',
    location: 'Bengaluru, India',
    type: 'Internship',
    responsibilities: [
      'Data cleaning and transformation using Microsoft Excel.',
      'SQL-based data manipulation, filtering, and query-driven preparation.',
      'Exploratory data analysis using Python, Pandas, and NumPy.',
      'Building interactive Power BI dashboards to surface business metrics.',
      'Creating structured reports and data visualizations for review.',
    ],
    tools: ['Excel', 'SQL', 'Python', 'Pandas', 'NumPy', 'Power BI'],
  },
];
