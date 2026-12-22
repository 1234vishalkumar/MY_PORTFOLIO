export type ProjectCategory = 'All' | 'Data & BI' | 'Machine Learning' | 'Web Dev' | 'Ongoing';

export type ProjectStatus = 'Completed' | 'In Development';

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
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
  /** Label shown on the bespoke SVG preview when no real screenshot is attached */
  visualKey: 'fake-news' | 'delivery' | 'dna' | 'orange' | 'datamend';
  /** For ongoing projects, distinguish planned scope clearly */
  plannedFeatures?: string[];
  highlights?: string[];
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Data & BI',
  'Machine Learning',
  'Web Dev',
  'Ongoing',
];

export const projects: ProjectItem[] = [
  {
    slug: 'fake-news-analyzer',
    title: 'Fake News Analyzer',
    shortTitle: 'Fake News Analyzer',
    categories: ['Machine Learning', 'Web Dev'],
    status: 'Completed',
    summary:
      'An end-to-end NLP classification system that processes news text, predicts authenticity using TF-IDF and Logistic Regression, and presents predictions through an interactive interface backed by SQLite.',
    problemStatement:
      'With high volumes of unverified articles circulating online, manually screening text for misleading signals is slow and inconsistent. The project explores building a transparent, lightweight classification workflow accessible through a simple web UI and API.',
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
      'Automated news classification pipeline (Real vs. Fake prediction).',
      'NLTK-based text preprocessing including cleaning, tokenization, and normalization.',
      'TF-IDF vectorization paired with a trained Logistic Regression classifier.',
      'Interactive Streamlit frontend connected to a FastAPI backend service.',
      'Analytical visualizations summarizing prediction results and history in SQLite.',
    ],
    contribution:
      'Designed and built the preprocessing pipeline, feature extraction, model training workflow, FastAPI inference endpoint, SQLite persistence layer, and Streamlit interface.',
    githubUrl: 'https://github.com/1234vishalkumar/Fake-News-Analyzer',
    visualKey: 'fake-news',
  },
  {
    slug: 'delivery-performance-analysis-system',
    title: 'Delivery Performance Analysis System',
    shortTitle: 'Delivery Performance BI',
    categories: ['Data & BI'],
    status: 'Completed',
    summary:
      'A business intelligence and analytics workflow combining Excel, SQL, Python, Power Query, and Power BI to evaluate delivery timelines, delayed orders, city-wise performance, and customer ratings.',
    problemStatement:
      'Raw logistics and order records rarely reveal where delays cluster or how delivery speed impacts customer satisfaction. This system structures historical order data into clean analytical views so performance bottlenecks can be inspected interactively.',
    technologies: ['Excel', 'SQL', 'Python', 'Power Query', 'Power BI'],
    features: [
      'End-to-end delivery performance analysis across order stages.',
      'Delayed order breakdown highlighting delay patterns and exceptions.',
      'Delivery time evaluation comparing expected versus actual timelines.',
      'City-wise performance comparison for regional drill-downs.',
      'Customer rating analysis examining satisfaction alongside fulfillment speed.',
      'Interactive Power BI Desktop dashboard built on transformed data models.',
    ],
    contribution:
      'Cleaned and transformed raw records using Excel, Power Query, and SQL; performed exploratory checks in Python; and modeled interactive reporting views inside Power BI Desktop.',
    visualKey: 'delivery',
  },
  {
    slug: 'genetic-marker-identification-ml',
    title: 'Genetic Marker Identification Using ML',
    shortTitle: 'Genetic Marker ML',
    categories: ['Machine Learning', 'Data & BI'],
    status: 'Completed',
    summary:
      'A machine learning workflow that transforms raw DNA sequences into numerical k-mer features and compares classification models using Python, Pandas, and Scikit-learn.',
    problemStatement:
      'Biological sequence strings cannot be consumed directly by standard tabular ML algorithms. Extracting informative numerical representations and systematically comparing classifiers is essential for identifying discriminative genetic markers.',
    technologies: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn'],
    features: [
      'Structured preprocessing and validation of genetic sequence datasets.',
      'K-mer feature extraction converting DNA sequences into model-ready matrices.',
      'Supervised machine learning classification pipeline built with Scikit-learn.',
      'Side-by-side model comparison to evaluate classifier behavior across runs.',
    ],
    contribution:
      'Implemented sequence preprocessing, k-mer feature engineering with Python and Pandas, model training scripts, and comparative evaluation workflows.',
    githubUrl: 'https://github.com/1234vishalkumar/DNA-Project',
    visualKey: 'dna',
  },
  {
    slug: 'orange-support-hub',
    title: 'Orange Support Hub',
    shortTitle: 'Orange Support Hub',
    categories: ['Web Dev'],
    status: 'Completed',
    summary:
      'A responsive front-end web application built with semantic HTML, CSS, and JavaScript featuring interactive UI components and API integration.',
    problemStatement:
      'Support portals need clear navigation and predictable responsiveness across desktop and mobile devices so users can find answers without friction.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive grid and layout designed to adapt smoothly across screen sizes.',
      'Interactive client-side navigation and state updates in vanilla JavaScript.',
      'API integration for dynamic content retrieval.',
    ],
    contribution:
      'Built the responsive HTML/CSS interface, implemented interactive JavaScript behaviors, and wired client-side API requests.',
    githubUrl: 'https://github.com/1234vishalkumar/html-css-for-miniproject',
    visualKey: 'orange',
  },
  {
    slug: 'datamend',
    title: 'DataMend',
    shortTitle: 'DataMend (Ongoing)',
    categories: ['Ongoing', 'Data & BI', 'Web Dev'],
    status: 'In Development',
    summary:
      'An ongoing intelligent data preparation, data quality management, and business intelligence platform designed to unify profiling, validation, SQL exploration, and visual analytics in one workspace.',
    problemStatement:
      'Analysts routinely bounce between spreadsheets, SQL clients, Python notebooks, and BI tools just to inspect and repair a single dataset. DataMend is being designed to bring data quality workflows and visual exploration closer together.',
    technologies: ['Python', 'SQL', 'Data Quality', 'BI Architecture', 'Web Platform'],
    features: [
      'Core architecture and product scope currently under active development.',
      'Designed around modular data preparation, validation, and visualization workflows.',
    ],
    plannedFeatures: [
      'Automated data cleaning pipelines (planned).',
      'Comprehensive data profiling summaries (planned).',
      'Configurable data validation rules (planned).',
      'Interactive chart and visualization builder (planned).',
      'No-code / low-code dashboard builder (planned).',
      'Integrated SQL workspace for direct querying (planned).',
      'AI-powered analytics assistance (planned).',
    ],
    contribution:
      'Originating the concept, defining data quality requirements based on industry QA/analytics experience, and architecting the platform incrementally.',
    visualKey: 'datamend',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
