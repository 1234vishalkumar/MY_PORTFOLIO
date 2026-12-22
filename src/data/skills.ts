export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for analysis, scripting, automation, and application logic.',
    items: ['Python', 'SQL', 'Java', 'JavaScript'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & ML',
    description: 'Libraries and tools for cleaning, statistical exploration, and modeling.',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'Excel'],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    description: 'Dashboarding, reporting, and visual storytelling for business metrics.',
    items: ['Power BI', 'Tableau'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Frontend interfaces and backend services for shipping functional products.',
    items: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'React.js', 'Django', 'Node.js'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    description: 'Version control, interactive notebooks, and daily development environment.',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
];
