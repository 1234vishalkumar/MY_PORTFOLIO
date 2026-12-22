export interface ProfileConfig {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  headlineLines: [string, string];
  subheadline: string;
  location: string;
  availabilityLabel: string;
  isOpenToWork: boolean;
  email: string;
  /** Place your PDF at public/resume/Vishal-Kumar-Resume.pdf or update this path */
  resumeUrl: string;
  resumeFileName: string;
  /** Optional portrait path (e.g. /images/portrait.jpg). Leave empty to show refined initials monogram. */
  portraitUrl: string;
  aboutParagraphs: string[];
  focusAreas: { title: string; description: string }[];
  openToRoles: string[];
}

export const profile: ProfileConfig = {
  name: 'Vishal Kumar',
  firstName: 'Vishal',
  lastName: 'Kumar',
  role: 'Data Analytics · Data Quality · Software Development',
  headlineLines: ['Turning Data Into Insights.', 'Building Technology That Matters.'],
  subheadline:
    'I am an Information Science and Engineering graduate interested in data analytics, data quality and software development. I enjoy working with data, building useful applications and solving practical problems through technology.',
  location: 'Bengaluru, India',
  availabilityLabel: 'Open to work',
  isOpenToWork: true,
  email: 'vk3785940@gmail.com',
  resumeUrl: '/resume/Vishal-Kumar-Resume.pdf',
  resumeFileName: 'Vishal-Kumar-Resume.pdf',
  portraitUrl: '',
  aboutParagraphs: [
    'I hold a Bachelor of Engineering in Information Science and Engineering from AMC Engineering College, Bengaluru. My work sits at the intersection of reliable data and practical software engineering.',
    'Through hands-on roles in data quality analysis and data analytics, I have worked closely with raw and structured datasets — reviewing video and manual annotations for consistency, cleaning and transforming records with Excel and SQL, analyzing patterns with Python, and translating findings into interactive Power BI dashboards.',
    'Beyond analytics, I build full-stack web tools and machine learning projects — from text classification APIs and genomic sequence modeling to DataMend, an ongoing intelligent data preparation and business intelligence platform.',
  ],
  focusAreas: [
    {
      title: 'Data Analytics & BI',
      description:
        'Cleaning, structuring, and visualizing data with SQL, Excel, Python, and Power BI to support clear reporting and operational decisions.',
    },
    {
      title: 'Data Quality & Assurance',
      description:
        'Manual review, video and hand-tracking annotation, edge-case validation, and guideline enforcement so downstream models and reports stay reliable.',
    },
    {
      title: 'ML & Software Engineering',
      description:
        'End-to-end applications across Python, FastAPI, Streamlit, Scikit-learn, React, Django, and Node.js — turning analysis into usable software.',
    },
  ],
  openToRoles: [
    'Data Analyst',
    'Data Quality Analyst',
    'Business Intelligence Analyst',
    'Junior ML / Python Developer',
    'Software Developer',
    'Full-Stack Developer',
  ],
};
