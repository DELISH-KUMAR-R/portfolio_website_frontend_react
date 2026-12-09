export type BentoTheme = 'cobalt' | 'obsidian' | 'white' | 'emerald' | 'glass' | 'midnight-glass'

export interface SkillGroup {
  category: string
  shortLabel: string
  filterGroup: 'Backend & Data' | 'Frontend & UI' | 'DevOps & AI' | 'Core & Tools'
  theme: BentoTheme
  items: string[]
}

export interface ProjectItem {
  id: string
  name: string
  subtitle: string
  category: 'Full-Stack' | 'Backend' | 'AI & Cloud'
  theme: Exclude<BentoTheme, 'glass'>
  description: string
  highlights: string[]
  architecture: {
    label: string
    nodes: string[]
    metricLabel: string
    metricValue: string
  }
  tech: string[]
}

export interface AchievementItem {
  label: string
  value: string
  numericTarget?: number
  suffix?: string
  platform: string
  detail: string
  theme: Exclude<BentoTheme, 'glass'>
}

export const personalInfo = {
  name: 'Delish Kumar R',
  firstName: 'DELISH',
  lastName: 'KUMAR R',
  handle: '@delishkumarr',
  title: 'Full Stack Developer',
  experienceDuration: '2 Years 6 Months',
  location: 'Chennai, India',
  email: 'delishkumarr@gmail.com',
  phone: '+91 9361430032',
  rawPhone: '9361430032',
  summary:
    'Motivated Full Stack Developer with 2 years 6 months of experience in React, Spring Boot, and database development. Passionate about building quality applications and contributing to team success. Skilled in REST APIs, problem-solving, clean coding, and adapting quickly within fast-paced environments.',
}

export const skills: SkillGroup[] = [
  {
    category: 'Programming Languages',
    shortLabel: 'Languages',
    filterGroup: 'Core & Tools',
    theme: 'cobalt',
    items: ['Java', 'JavaScript (ES6+)', 'TypeScript'],
  },
  {
    category: 'Backend',
    shortLabel: 'Backend',
    filterGroup: 'Backend & Data',
    theme: 'obsidian',
    items: [
      'Spring Boot',
      'Hibernate',
      'Spring Data JPA',
      'Spring Security',
      'REST API Development',
      'JWT Authentication',
      'WebSocket',
      'Apache Kafka',
    ],
  },
  {
    category: 'Frontend',
    shortLabel: 'Frontend',
    filterGroup: 'Frontend & UI',
    theme: 'white',
    items: ['React.js', 'HTML5', 'CSS3', 'Material UI (MUI)', 'Axios', 'Redux Toolkit'],
  },
  {
    category: 'Databases',
    shortLabel: 'Databases',
    filterGroup: 'Backend & Data',
    theme: 'emerald',
    items: ['MySQL', 'MongoDB', 'PostgreSQL', 'MS SQL Server'],
  },
  {
    category: 'DevOps & Build Tools',
    shortLabel: 'DevOps',
    filterGroup: 'DevOps & AI',
    theme: 'cobalt',
    items: ['Maven', 'Docker', 'Kubernetes', 'CI/CD Pipelines'],
  },
  {
    category: 'Tools',
    shortLabel: 'API & Git Tools',
    filterGroup: 'Core & Tools',
    theme: 'white',
    items: ['GitLab', 'Postman', 'Swagger', 'Git', 'GitHub'],
  },
  {
    category: 'Software Engineering',
    shortLabel: 'Engineering',
    filterGroup: 'Core & Tools',
    theme: 'emerald',
    items: ['SDLC', 'Data Structures', 'Agile / Scrum'],
  },
  {
    category: 'AI & Emerging Technologies',
    shortLabel: 'Gen AI',
    filterGroup: 'DevOps & AI',
    theme: 'obsidian',
    items: ['Generative AI (Gen AI)', 'OpenAI API (LLM)'],
  },
]

export const experience = {
  company: 'Cavin Infotech Private Limited',
  role: 'Full Stack Developer',
  period: 'June 2024 – Present',
  location: 'Chennai, India',
  highlights: [
    'Developed and maintained full-stack web applications using React and Spring Boot to build scalable and user-friendly business solutions.',
    'Designed and implemented RESTful APIs, integrated frontend with backend services, and managed secure authentication using JWT and role-based access control.',
    'Built responsive UI components, reusable modules, and dynamic workflows using React, TypeScript, and Redux Toolkit for efficient state management.',
    'Developed and optimized database operations using MySQL / PostgreSQL, including query optimization and performance tuning.',
    'Participated in requirement analysis, bug fixing, testing, production deployments, and issue resolution to ensure smooth application delivery.',
    'Collaborated with cross-functional teams in Agile/Scrum environments and used tools like Git, GitHub, and Postman for development and release management.',
  ],
}

export const projects: ProjectItem[] = [
  {
    id: 'mytheron',
    name: 'MyTheron – Resource Management Platform',
    subtitle: 'AI-Powered Talent & Requisition Suite',
    category: 'AI & Cloud',
    theme: 'obsidian',
    description:
      'A full-stack web application to manage job requisitions, approvals, recruiter assignments, candidate tracking, and AI-powered resume parsing through role-based access. Implemented secure login with JWT, real-time updates via WebSocket, AI-powered resume parsing to extract candidate details from resumes, and email notifications for status changes. Built RESTful APIs with Spring Boot and used MongoDB for data storage. The frontend was developed using React and MUI with global state managed by Redux Toolkit. Integrated Azure Blob Storage for uploading and sharing profile images and resume files.',
    highlights: [
      'AI-powered resume parsing with OpenAI API (LLM) to extract candidate details automatically',
      'Real-time recruiter & approval status updates via WebSocket channels',
      'Azure Blob Storage integration for profile images and resume file sharing',
      'Role-based access control with JWT security and automated SMTP notifications',
    ],
    architecture: {
      label: 'Event & AI Parsing Pipeline',
      nodes: ['React + MUI', 'Spring Boot + JWT', 'OpenAI LLM', 'Azure Blob + MongoDB'],
      metricLabel: 'Real-Time Sync',
      metricValue: 'WebSocket + AI',
    },
    tech: [
      'Spring Boot',
      'React',
      'TypeScript',
      'MUI',
      'HTML',
      'CSS',
      'JWT',
      'Redux Toolkit',
      'Axios',
      'MongoDB',
      'Azure Blob Storage',
      'WebSocket',
      'OpenAI API (LLM)',
      'SMTP',
    ],
  },
  {
    id: 'zoho-crm',
    name: 'Zoho CRM Integration',
    subtitle: 'Enterprise Sales Sync Microservice',
    category: 'Backend',
    theme: 'cobalt',
    description:
      'Backend service to push internal sales data to Zoho CRM using Spring Boot REST APIs with OAuth2 and JWT security, including validation, error handling, logging, and email notifications.',
    highlights: [
      'Automated bidirectional token refresh and sync using OAuth2 (Zoho) & JWT security',
      'Strict payload validation, structured error handling, and audit logging',
      'Transactional persistence with MSSQL and automated SMTP failure/sync alerts',
    ],
    architecture: {
      label: 'OAuth2 Sales Sync Flow',
      nodes: ['MSSQL Sales DB', 'Spring Boot API', 'OAuth2 + JWT', 'Zoho CRM + SMTP'],
      metricLabel: 'Security Layer',
      metricValue: 'OAuth2 + JWT',
    },
    tech: ['Spring Boot', 'Java', 'JWT', 'OAuth2 (Zoho)', 'Zoho CRM APIs', 'MSSQL', 'SMTP'],
  },
  {
    id: 'traceability',
    name: 'Traceability – Inventory Management',
    subtitle: 'Factory Raw Material & Rack Tracker',
    category: 'Full-Stack',
    theme: 'white',
    description:
      'A full-stack inventory management system to track raw materials in a factory, including rack-wise placement, quantity (kg), usage, and remaining stock. Built RESTful APIs for inventory tracking and reports, and developed React UI to manage materials, racks, stock usage, and remaining quantity with validations and secure access.',
    highlights: [
      'Granular rack-wise material placement tracking with exact weight (kg) accounting',
      'Real-time stock usage deduction, remaining quantity checks, and validation rules',
      'Redux Toolkit state management paired with Spring Boot REST APIs and MySQL',
    ],
    architecture: {
      label: 'Rack & Weight Inventory Flow',
      nodes: ['React + Redux', 'Axios + JWT', 'REST Inventory API', 'MySQL Stock Ledger'],
      metricLabel: 'Precision Tracking',
      metricValue: 'Rack / kg Live',
    },
    tech: [
      'Spring Boot',
      'React',
      'JavaScript/TypeScript',
      'HTML',
      'CSS',
      'JWT',
      'Redux Toolkit',
      'Axios',
      'MySQL',
      'REST API',
    ],
  },
  {
    id: 'safety-dashboard',
    name: 'Safety Dashboard',
    subtitle: 'CSR Safety Analytics & FY Reporting',
    category: 'Full-Stack',
    theme: 'emerald',
    description:
      'A full-stack dashboard to display CSR safety event data with financial year–wise reports and analytics from complex relational tables. Built complex SQL queries and Spring Boot APIs to aggregate CSR data from multiple tables and filter results by financial year. Developed React dashboards to visualize reports and key metrics with secure role-based access.',
    highlights: [
      'Multi-table relational aggregation queries in MS SQL Server for CSR event metrics',
      'Dynamic financial year-wise filtering and executive KPI visualization in React',
      'Protected reporting views governed by JWT authentication and role-based access',
    ],
    architecture: {
      label: 'Relational Analytics Engine',
      nodes: ['MS SQL Server', 'Complex SQL Joins', 'Spring Boot Aggregator', 'React KPI Charts'],
      metricLabel: 'Reporting Scope',
      metricValue: 'FY Multi-Table',
    },
    tech: ['Spring Boot', 'React', 'JavaScript/TypeScript', 'HTML', 'CSS', 'JWT', 'Axios', 'MS SQL Server'],
  },
]

export const marqueeItemsTop = [
  'React.js',
  'Spring Boot',
  'TypeScript',
  'Spring Security',
  'Apache Kafka',
  'Docker',
  'Kubernetes',
  'Generative AI',
]

export const marqueeItemsBottom = [
  'Java',
  'Redux Toolkit',
  'MongoDB',
  'MySQL',
  'PostgreSQL',
  'WebSocket',
  'Swagger',
  'CI/CD Pipelines',
]

export const education = {
  degree: 'Bachelor of Engineering',
  field: 'Computer Science',
  institution: "St. Joseph's Institute Of Technology, OMR, Chennai",
  period: '2020 – 2024',
  grade: '8.89 CGPA',
}

export const certifications = [
  {
    title: 'J2EE – Wipro Talent Next Programming',
    issuer: 'Wipro Talent Next',
    badge: 'Enterprise Java',
  },
  {
    title: 'Essentials in Python',
    issuer: 'Cisco Networking Academy',
    badge: 'Python Programming',
  },
  {
    title: 'Business English Certification',
    issuer: 'Communication Credential',
    badge: 'Business English',
  },
]

export const achievements: AchievementItem[] = [
  {
    label: 'LeetCode Problems',
    value: '105+',
    numericTarget: 105,
    suffix: '+',
    platform: 'LeetCode',
    detail: 'Strengthening problem-solving and algorithmic skills.',
    theme: 'white',
  },
  {
    label: 'Java Silver Badge',
    value: '118.83',
    platform: 'HackerRank',
    detail: 'Achieved Silver Level in Java on HackerRank with 118.83 points.',
    theme: 'cobalt',
  },
  {
    label: 'SkillRack Problems',
    value: '1070+',
    numericTarget: 1070,
    suffix: '+',
    platform: 'SkillRack',
    detail: 'Solved over 1070+ programming problems enhancing logical thinking.',
    theme: 'midnight-glass',
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
