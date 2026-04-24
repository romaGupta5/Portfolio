import {
  FiActivity,
  FiAward,
  FiCloud,
  FiCode,
  FiDatabase,
  FiGithub,
  FiGrid,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
  FiTool,
  FiTrendingUp,
} from 'react-icons/fi'

export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = navigationItems.map((item) => item.id)

export const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/roma-gupta/',
    icon: FiLinkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/roma-gupta',
    icon: FiGithub,
  },
  {
    label: 'Email',
    href: 'mailto:roma.gupta.dev@example.com',
    icon: FiMail,
  },
]

export const heroStats = [
  {
    value: '2+ Years',
    label: 'Hands-on Experience',
    caption: 'Shipping .NET features across backend systems, APIs, and service integrations.',
  },
  {
    value: '35%',
    label: 'API Speed Improvement',
    caption: 'Measured performance gains through async workflows and backend optimization.',
  },
  {
    value: '75%',
    label: 'Test Coverage',
    caption: 'More confidence in production releases through stronger validation and QA habits.',
  },
]

export const heroCards = [
  {
    eyebrow: 'Optimization',
    title: 'Performance-focused delivery',
    description: 'Reduced API response time by around 35% through async programming and SQL query tuning.',
    icon: FiTrendingUp,
  },
  {
    eyebrow: 'Security',
    title: 'Authentication with RBAC',
    description: 'Implemented JWT-based authentication and role-driven access for secure system behavior.',
    icon: FiShield,
  },
  {
    eyebrow: 'Cloud Exposure',
    title: 'Azure fundamentals in practice',
    description: 'Brings AZ-900 aligned understanding of cloud services, governance, and deployment thinking.',
    icon: FiCloud,
  },
]

export const aboutHighlights = [
  {
    title: '2+ years delivering full stack value',
    description: 'Professional experience across backend APIs, UI integration, secure authentication, and production support.',
    icon: FiCode,
  },
  {
    title: 'Backend optimization mindset',
    description: 'Prioritizes measurable improvements in query performance, API responsiveness, and system reliability.',
    icon: FiActivity,
  },
  {
    title: 'Cloud-aware engineering',
    description: 'Pairs Azure fundamentals with modern service architecture concepts for scalable delivery.',
    icon: FiCloud,
  },
  {
    title: 'Strong ownership in production',
    description: 'Balances feature delivery with issue prevention, test coverage, and operational steadiness.',
    icon: FiAward,
  },
]

export const focusAreas = [
  'ASP.NET MVC & Web API',
  'Microservices & REST APIs',
  'MS SQL Server optimization',
  'JWT authentication & RBAC',
  'Angular-based interface work',
  'Azure-ready application thinking',
]

export const skillGroups = [
  {
    title: 'Languages',
    icon: FiCode,
    description: 'Core programming and database languages used across application logic and data operations.',
    items: ['C#', 'Java', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: FiGrid,
    description: 'Interface foundations for responsive client experiences and enterprise UI work.',
    items: ['HTML', 'CSS', 'Bootstrap', 'Angular'],
  },
  {
    title: 'Backend',
    icon: FiDatabase,
    description: 'The main .NET backend toolkit behind APIs, business logic, and persistence workflows.',
    items: ['ASP.NET MVC', 'Web API', 'EF Core'],
  },
  {
    title: 'Architecture',
    icon: FiLayers,
    description: 'Design patterns and service boundaries that keep systems modular and maintainable.',
    items: ['Microservices', 'REST API', 'Clean Architecture'],
  },
  {
    title: 'Tools',
    icon: FiTool,
    description: 'Delivery and collaboration tools used for source control, API testing, and ticket flow.',
    items: ['Git', 'GitHub', 'Postman', 'Swagger', 'ServiceNow', 'Jira'],
  },
  {
    title: 'Cloud',
    icon: FiCloud,
    description: 'Foundational cloud knowledge aligned with secure deployment and service planning.',
    items: ['Azure Fundamentals'],
  },
]

export const experience = {
  company: 'Nexturn India Pvt Ltd',
  role: 'Associate Full Stack Cloud Engineer III',
  duration: 'Jan 2023 - Present',
  metrics: [
    {
      label: 'API Performance',
      value: '35%',
      caption: 'Improved response times through optimization of data access patterns and async execution.',
    },
    {
      label: 'Production Issues',
      value: '25%',
      caption: 'Reduced recurring incidents with stronger validation, monitoring, and code quality practices.',
    },
    {
      label: 'Coverage',
      value: '75%',
      caption: 'Raised test coverage to support safer releases and more predictable maintenance cycles.',
    },
  ],
  achievements: [
    'Improved API performance by 35% through backend tuning and efficient database access patterns.',
    'Reduced production issues by 25% by strengthening reliability checks and issue prevention workflows.',
    'Built scalable backend modules that supported maintainable service growth across business use cases.',
    'Implemented JWT authentication with role-based access control for secure and auditable feature access.',
    'Increased test coverage to 75% to improve release confidence and reduce regressions.',
  ],
}

export const projects = [
  {
    title: 'Secure Healthcare Data Management Platform',
    summary:
      'A secure healthcare platform designed for reliable data access, optimized queries, and clean service boundaries.',
    description:
      'Built with ASP.NET MVC and Web API using a clean Controller-Service-Repository architecture. The platform used JWT-based authentication, SQL optimization, and asynchronous programming to keep sensitive workflows secure, maintainable, and performant under real-world demand.',
    stack: [
      'ASP.NET MVC',
      'ASP.NET Web API',
      'MS SQL Server',
      'JWT Authentication',
      'Clean Architecture',
      'Async Programming',
    ],
    metrics: [
      {
        label: 'Query Time',
        value: '-25%',
        detail: 'SQL optimization reduced slower queries and improved data retrieval efficiency.',
      },
      {
        label: 'Performance',
        value: '+35%',
        detail: 'Async programming improved responsiveness across key modules and API endpoints.',
      },
      {
        label: 'Security',
        value: 'JWT + RBAC',
        detail: 'Protected sensitive workflows with role-aware access and token-based authentication.',
      },
    ],
    github: 'https://github.com/roma-gupta/secure-healthcare-platform',
    demo: 'https://example.com/secure-healthcare-platform',
  },
]

export const certifications = [
  {
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    note: 'Covers cloud concepts, core Azure services, pricing, governance, and security fundamentals that support modern delivery decisions.',
  },
  {
    title: 'Microservices Architecture',
    issuer: 'Professional Learning',
    note: 'Reinforces service decomposition, API communication patterns, scalability thinking, and maintainable backend design.',
  },
]

export const contactDetails = [
  {
    label: 'Email',
    value: 'romagupta701@gmail.com',
    href: 'mailto:romagupta701@gmail.com',
    icon: FiMail,
  },
  {
    label: 'Phone',
    value: '+91 6266784183',
    href: 'tel:+916266784183',
    icon: FiPhone,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/roma-gupta',
    href: 'https://www.linkedin.com/in/roma-gupta-3964b7241/',
    icon: FiLinkedin,
  },
  {
    label: 'Location',
    value: 'Hyderabad, India',
    href: 'https://maps.google.com/?q=Hyderabad,India',
    icon: FiMapPin,
  },
]
