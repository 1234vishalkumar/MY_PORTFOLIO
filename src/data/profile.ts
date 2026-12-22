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
    'I am a Bachelor of Engineering graduate in Information Science and Engineering from AMC Engineering College (VTU, CGPA: 7.44), based in Bengaluru. My work sits at the intersection of trustworthy data and practical software engineering.',
    'Through hands-on industry experience, I have worked on action-based video data annotation, bounding box tracking, 21-point anatomical hand keypoint labelling, and structured quality assurance — alongside cleaning and transforming datasets in Excel and SQL, analyzing patterns with Python, and building interactive Power BI dashboards.',
    'Beyond analytics, I build machine learning workflows and web applications — including the Enhanced DNA Forensic Analyst System, Fake News Analyzer, and DataMend, an actively developed data preparation, data quality management, and BI platform.',
  ],
  focusAreas: [
    {
      title: 'Data Analytics & BI',
      description:
        'Cleaning, structuring, and visualizing data with SQL, Excel, Python, and Power BI to support clear reporting and operational decisions.',
    },
    {
      title: 'Data Quality & Annotation',
      description:
        'Action-based video annotation, bounding box face and hand tracking, 21 anatomical hand keypoint labelling, and strict QA validation.',
    },
    {
      title: 'ML & Software Engineering',
      description:
        'End-to-end systems across Python, FastAPI, Streamlit, Scikit-learn, DuckDB, React, TypeScript, Django, and Node.js.',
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
