export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  affiliation?: string;
  score?: string;
  level: string;
  location: string;
  details: string;
}

export const educationList: EducationItem[] = [
  {
    id: 'be-ise',
    degree: 'B.E. — Information Science and Engineering',
    institution: 'AMC Engineering College',
    affiliation: 'Affiliated with Visvesvaraya Technological University',
    score: 'CGPA: 7.44',
    level: 'Undergraduate Degree',
    location: 'Bengaluru, India',
    details: 'Focused on software engineering, databases, machine learning, and data-driven systems.',
  },
  {
    id: 'puc',
    degree: 'Pre-University Course (PUC)',
    institution: 'American PU College',
    level: 'Higher Secondary',
    location: 'Bengaluru, India',
    details: 'Foundation in mathematics, science, and analytical reasoning.',
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Jubilee National Public School',
    level: 'Secondary School',
    location: 'Bengaluru, India',
    details: 'Completed secondary education with a strong grounding in core academics.',
  },
];
