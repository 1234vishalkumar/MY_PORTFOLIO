export type ProjectCategory = 'All' | 'Data & BI' | 'Machine Learning' | 'Web Dev' | 'Ongoing';

export type ProjectStatus = 'Completed' | 'Active Development';

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  timeline: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  status: ProjectStatus;
  summary: string;
  problemStatement: string;
  technologies: string[];
  features: string[];
  contribution: string;
  githubUrl?: string;
  liveUrl?: string;
  /** Optional path to a real screenshot placed under public/projects/ */
  image?: string;
  /** Key selecting the bespoke SVG preview when no real screenshot is attached */
  visualKey: 'dna' | 'datamend' | 'fake-news' | 'delivery' | 'orange';
  /** Upcoming / planned scope clearly separated from implemented features */
  plannedFeatures?: string[];
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Data & BI',
  'Machine Learning',
  'Web Dev',
  'Ongoing',
];

/** Ordered most recent to oldest (descending date order) */
export const projects: ProjectItem[] = [
  {
    slug: 'enhanced-dna-forensic-analyst-system',
    title: 'Enhanced DNA Forensic Analyst System',
    shortTitle: 'DNA Forensic Analyst',
    timeline: 'Updated December 2026',
    categories: ['Machine Learning', 'Data & BI'],
    status: 'Completed',
    summary:
      'A machine learning and forensic analysis workflow that transforms raw genetic sequences into numerical k-mer features and compares classification models using Python, Pandas, and Scikit-learn.',
    problemStatement:
      'Raw biological sequence strings cannot be fed directly into standard tabular ML algorithms. Building repeatable preprocessing, forensic analysis workflows, k-mer feature representations, and systematic classifier comparison is essential for identifying discriminative genetic markers.',
    technologies: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn'],
    features: [
      'Genetic data processing and structured forensic analysis workflows.',
      'K-mer feature extraction converting DNA sequences into numerical matrices.',
      'Supervised machine learning classification pipelines built with Scikit-learn.',
      'Side-by-side model comparison across classification experiments.',
    ],
    contribution:
      'Built the sequence preprocessing and forensic analysis workflow, implemented k-mer feature extraction with Python and Pandas, trained Scikit-learn classifiers, and structured comparative model evaluation.',
    githubUrl: 'https://github.com/1234vishalkumar/DNA-Project',
    visualKey: 'dna',
  },
  {
    slug: 'datamend',
    title: 'DataMend',
    shortTitle: 'DataMend (Active Dev)',
    timeline: 'Active Development — December 2026',
    categories: ['Ongoing', 'Data & BI', 'Web Dev'],
    status: 'Active Development',
    summary:
      'An intelligent Data Preparation, Data Quality Management, and Business Intelligence platform built with React, TypeScript, Python/FastAPI, and DuckDB.',
    problemStatement:
      'Analysts routinely switch between spreadsheets, SQL clients, Python scripts, and BI tools just to inspect, clean, validate, and report on a single dataset. DataMend unifies these core data workflows into one structured web platform.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'DuckDB', 'ECharts'],
    features: [
      'Overview, Data Sources, and Data Preparation Studio (cleaning, outlier capping, undo/redo).',
      'Data Quality Management (6-dimension scoring, custom validation rules, schema drift tracking).',
      'Data Analysis & Visualization Studio (descriptive stats, correlation, ECharts).',
      'Interactive multi-page Dashboards with KPI cards and layout editing.',
      'DuckDB SQL Workspace, Reports & Export Center, Data Catalog, and Settings.',
    ],
    plannedFeatures: [
      'AI-powered analytics assistant and automated insight generation (in development).',
      'Additional external data source connectors and scheduled quality checks (planned).',
    ],
    contribution:
      'Architecting and developing the full-stack platform across React/TypeScript UI modules, Python/FastAPI backend services, DuckDB analytical querying, ECharts visualizations, and 6-dimension data quality workflows.',
    visualKey: 'datamend',
  },
  {
    slug: 'fake-news-analyzer',
    title: 'Fake News Analyzer',
    shortTitle: 'Fake News Analyzer',
    timeline: 'Completed',
    categories: ['Machine Learning', 'Web Dev'],
    status: 'Completed',
    summary:
      'An NLP classification application that preprocesses article text, predicts authenticity with TF-IDF and Logistic Regression, and serves predictions through FastAPI, Streamlit, and SQLite.',
    problemStatement:
      'Manually evaluating large volumes of unverified articles is slow and inconsistent. This project demonstrates a lightweight, transparent classification pipeline accessible through both a REST API and an interactive web interface.',
    technologies: [
      'Python',
      'FastAPI',
      'Streamlit',
      'Machine Learning',
      'TF-IDF',
      'Logistic Regression',
      'NLTK',
      'SQLite',
    ],
    features: [
      'Automated news classification workflow.',
      'NLTK text preprocessing including cleaning, tokenization, and normalization.',
      'TF-IDF feature extraction paired with a Logistic Regression model.',
      'Interactive Streamlit interface connected to a FastAPI backend.',
      'Analytical visualizations and SQLite-backed prediction logging.',
    ],
    contribution:
      'Implemented text preprocessing, TF-IDF + Logistic Regression modeling, FastAPI inference endpoints, SQLite persistence, and the interactive Streamlit interface.',
    githubUrl: 'https://github.com/1234vishalkumar/Fake-News-Analyzer',
    visualKey: 'fake-news',
  },
  {
    slug: 'delivery-performance-analysis-system',
    title: 'Delivery Performance Analysis System',
    shortTitle: 'Delivery Performance BI',
    timeline: 'Completed',
    categories: ['Data & BI'],
    status: 'Completed',
    summary:
      'An analytics and business intelligence workflow using Excel, SQL, Python, Power Query, and Power BI to track delayed orders, delivery times, city-wise performance, and customer ratings.',
    problemStatement:
      'Raw logistics records make it difficult to spot where delays concentrate or how delivery speed relates to customer ratings. Structuring the data inside Power BI allows clear operational comparison.',
    technologies: ['Excel', 'SQL', 'Python', 'Power Query', 'Power BI'],
    features: [
      'Delivery performance analysis and delayed order tracking.',
      'Delivery time evaluation comparing expected versus actual timelines.',
      'City-wise performance breakdown for regional drill-downs.',
      'Customer rating analysis examining satisfaction alongside delivery speed.',
      'Interactive Power BI Desktop dashboard built on transformed data models.',
    ],
    contribution:
      'Cleaned and transformed raw records using Excel, Power Query, and SQL; performed exploratory checks in Python; and modeled interactive reporting views in Power BI Desktop.',
    visualKey: 'delivery',
  },
  {
    slug: 'orange-support-hub',
    title: 'Orange Support Hub',
    shortTitle: 'Orange Support Hub',
    timeline: 'Completed',
    categories: ['Web Dev'],
    status: 'Completed',
    summary:
      'A responsive front-end web application built with HTML, CSS, and JavaScript featuring interactive UI behaviors and client-side API integration.',
    problemStatement:
      'Support hubs require clear layout hierarchy and predictable responsiveness across desktop and mobile devices so users can quickly access information.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive interface adapting cleanly across desktop, tablet, and mobile.',
      'Interactive user experience implemented with vanilla JavaScript.',
      'API integration for dynamic data rendering.',
    ],
    contribution:
      'Built the responsive HTML/CSS interface, implemented client-side interactivity in JavaScript, and integrated external API calls.',
    githubUrl: 'https://github.com/1234vishalkumar/html-css-for-miniproject',
    visualKey: 'orange',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
