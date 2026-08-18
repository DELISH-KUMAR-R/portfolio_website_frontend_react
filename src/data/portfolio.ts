export const personalInfo = {
  name: 'Delish Kumar R',
  title: 'Full Stack Developer',
  location: 'Chennai, India',
  email: 'delishkumarr@gmail.com',
  phone: '+91 9361430032',
  summary:
    'Motivated Full Stack Developer with 2.2 years of experience in React, Spring Boot and Databases. Passionate about learning, delivering quality solutions, and contributing to team success. Skilled in problem-solving, clean coding, and adapting quickly in dynamic, fast-paced environments.',
}

export const skills = [
  { category: 'Programming Languages', items: ['Java', 'JavaScript (ES6+)', 'TypeScript'] },
  { category: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Material UI (MUI)', 'Axios', 'Redux Toolkit'] },
  {
    category: 'Backend',
    items: [
      'Spring Boot',
      'Hibernate',
      'Spring Data JPA',
      'REST API Development',
      'JWT Authentication',
      'WebSocket',
      'Apache Kafka',
    ],
  },
  { category: 'Databases', items: ['MySQL', 'MongoDB'] },
  { category: 'Tools', items: ['GitLab', 'Postman'] },
  { category: 'Software Engineering', items: ['SDLC', 'Data Structures'] },
  { category: 'DevOps & Build Tools', items: ['Maven', 'Docker', 'Kubernetes', 'CI/CD Pipelines'] },
  { category: 'AI & Emerging Technologies', items: ['Generative AI (Gen AI)'] },
]

export const experience = {
  company: 'Cavin Infotech Private Limited',
  role: 'Full Stack Developer',
  period: 'June 2024 – Present',
  highlights: [
    'Developed and maintained full-stack web applications using React and Spring Boot to build scalable and user-friendly business solutions.',
    'Designed and implemented RESTful APIs, integrated frontend with backend services, and managed secure authentication using JWT and role-based access control.',
    'Built responsive UI components, reusable modules, and dynamic workflows using React, TypeScript, and Redux Toolkit for efficient state management.',
    'Developed and optimized database operations using MySQL / PostgreSQL, including query optimization and performance tuning.',
    'Participated in requirement analysis, bug fixing, testing, production deployments, and issue resolution to ensure smooth application delivery.',
    'Collaborated with cross-functional teams in Agile/Scrum environments and used tools like Git, GitHub, and Postman for development and release management.',
  ],
}

export const projects = [
  {
    name: 'Zoho CRM Integration',
    description:
      'Backend service to push internal sales data to Zoho CRM using Spring Boot REST APIs with OAuth2 and JWT security, including validation, error handling, logging, and email notifications.',
    tech: ['Spring Boot', 'Java', 'JWT', 'OAuth2 (Zoho)', 'Zoho CRM APIs', 'MSSQL', 'SMTP'],
    color: '#C4A882',
    gradient: 'linear-gradient(135deg, #C4A882 0%, #E0C9A8 100%)',
  },
  {
    name: 'MyTheron – Resource Management Platform',
    description:
      'Full-stack web application to manage job requisitions, approvals, recruiter assignments, candidate tracking, and AI-powered resume parsing through role-based access. Implemented secure JWT login, real-time WebSocket updates, AI-powered resume parsing, and email notifications. Integrated Azure Blob Storage for profile images and resume files.',
    tech: [
      'Spring Boot',
      'React',
      'TypeScript',
      'MUI',
      'JWT',
      'Redux Toolkit',
      'MongoDB',
      'Azure Blob Storage',
      'WebSocket',
      'OpenAI API',
      'SMTP',
    ],
    color: '#D4726A',
    gradient: 'linear-gradient(135deg, #D4726A 0%, #E8A598 100%)',
  },
  {
    name: 'Traceability – Inventory Management',
    description:
      'Full-stack inventory management system to track raw materials in a factory, including rack-wise placement, quantity (kg), usage, and remaining stock. Built RESTful APIs for inventory tracking and reports, with a React UI to manage materials, racks, stock usage, and remaining quantity with validations and secure access.',
    tech: ['Spring Boot', 'React', 'TypeScript', 'JWT', 'Redux Toolkit', 'Axios', 'MySQL', 'REST API'],
    color: '#b026ff',
  },
  {
    name: 'Safety Dashboard',
    description:
      'Full-stack dashboard to display CSR safety event data with financial year–wise reports and analytics from complex relational tables. Built complex SQL queries and Spring Boot APIs to aggregate CSR data from multiple tables and filter results by financial year, with React dashboards for reports and key metrics with secure role-based access.',
    tech: ['Spring Boot', 'React', 'TypeScript', 'JWT', 'Axios', 'MS SQL Server'],
    color: '#B8A9C9',
    gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
  },
]

export const marqueeItems = [
  'React',
  'Spring Boot',
  'TypeScript',
  'Docker',
  'Kubernetes',
  'CI/CD',
  'MongoDB',
  'MySQL',
  'Redux Toolkit',
  'REST APIs',
  'JWT',
  'WebSocket',
  'Gen AI',
]

export const education = {
  degree: 'Bachelor of Engineering – Computer Science',
  institution: 'St. Joseph Institute of Technology, Chennai',
  period: '2020 – 2024',
  grade: '8.9 CGPA',
}

export const certifications = [
  'J2EE – Wipro Talent Next Programming',
  'Essentials in Python – Cisco Networking Academy',
  'Business English Certification',
]

export const achievements = [
  { label: 'LeetCode Problems', value: '105+', detail: 'Strengthening problem-solving and algorithmic skills' },
  { label: 'HackerRank Java', value: 'Silver', detail: '118.83 points achieved' },
  { label: 'SkillRack Problems', value: '1070+', detail: 'Enhanced coding proficiency and logical thinking' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
