import profilePhoto from '../assets/vaishnavi-profile.png';

export const portfolioData = {
  personal: {
    name: 'PERKA VAISHNAVI',
    firstName: 'Vaishnavi',
    lastName: 'Perka',
    monogram: 'PV',
    photo: profilePhoto,
    role: 'Full-Stack Software Engineer & UI Architect',
    rolesTyped: [
      'Full-Stack Software Engineer',
      'Frontend & UI Architect',
      'Cloud & API Builder',
      'Problem Solver & Innovator',
    ],
    availability: 'Open to Software Engineering Roles & Collaborations',
    location: 'Hyderabad, India',
    email: 'vaishnavi.perka@example.com',
    phone: '+91 98765 43210',
    degree: 'B.Tech in Computer Science & Engineering',
    university: 'JNTUH / Premier Engineering Institute',
    languages: ['English', 'Telugu', 'Hindi'],
    tagline:
      'Crafting resilient, accessible web applications and human-centered digital interfaces with precision engineering.',
    bio: [
      'I am PERKA VAISHNAVI, a software engineer passionate about bridging thoughtful user experience with scalable backend architecture. From responsive design systems to real-time cloud APIs, I enjoy turning complex ideas into fast, maintainable products.',
      'My work focuses on clean TypeScript/JavaScript architectures, accessible UI motion, automated testing, and modern cloud deployment workflows. Outside of shipping code, I actively participate in hackathons, mentor peers, and explore applied AI interfaces.',
    ],
    stats: [
      { label: 'Projects Shipped', value: 18, suffix: '+' },
      { label: 'Core Technologies', value: 24, suffix: '+' },
      { label: 'Awards & Certs', value: 10, suffix: '+' },
      { label: 'Code Commits', value: 1200, suffix: '+' },
    ],
    socials: [
      { label: 'GitHub', url: 'https://github.com/', handle: '@perka-vaishnavi' },
      { label: 'LinkedIn', url: 'https://linkedin.com/', handle: 'in/perka-vaishnavi' },
      { label: 'X / Twitter', url: 'https://x.com/', handle: '@vaishnavi_dev' },
    ],
    highlights: [
      { label: 'Focus', value: 'Full-Stack Web & UI Systems' },
      { label: 'Education', value: 'B.Tech CSE (Honors)' },
      { label: 'Location', value: 'Hyderabad, India (Remote Ready)' },
      { label: 'Availability', value: 'Immediate / Full-Time & Freelance' },
    ],
  },

  skillCategories: ['All', 'Frontend', 'Backend & APIs', 'Cloud & DevOps', 'Tools & Design'],

  skills: [
    {
      name: 'React & Next.js',
      category: 'Frontend',
      level: 94,
      experience: '3+ yrs',
      summary: 'Component architecture, hooks, SSR/SSG, state management & performance tuning.',
      tags: ['React 18', 'Next.js', 'Hooks', 'Context'],
    },
    {
      name: 'TypeScript & JavaScript (ES6+)',
      category: 'Frontend',
      level: 92,
      experience: '3+ yrs',
      summary: 'Type-safe application logic, async pipelines, modular ESM design.',
      tags: ['TypeScript', 'ES2024', 'Async/Await', 'DOM'],
    },
    {
      name: 'Modern CSS & Responsive UI',
      category: 'Frontend',
      level: 95,
      experience: '3+ yrs',
      summary: 'CSS Grid, Flexbox, design tokens, fluid typography, and WCAG accessibility.',
      tags: ['CSS3', 'Tailwind', 'Animations', 'A11y'],
    },
    {
      name: 'Node.js & Express / Fastify',
      category: 'Backend & APIs',
      level: 88,
      experience: '2.5+ yrs',
      summary: 'RESTful APIs, JWT/OAuth2 auth flows, rate limiting & middleware design.',
      tags: ['Node.js', 'Express', 'REST', 'WebSockets'],
    },
    {
      name: 'Python & FastAPI',
      category: 'Backend & APIs',
      level: 85,
      experience: '2+ yrs',
      summary: 'Data-driven microservices, Pydantic schemas, automation & AI integrations.',
      tags: ['Python', 'FastAPI', 'Scripting', 'Pytest'],
    },
    {
      name: 'PostgreSQL & MongoDB',
      category: 'Backend & APIs',
      level: 86,
      experience: '2.5+ yrs',
      summary: 'Relational schema modeling, indexing, aggregation pipelines & Prisma ORM.',
      tags: ['PostgreSQL', 'MongoDB', 'SQL', 'Prisma'],
    },
    {
      name: 'Docker & CI/CD Pipelines',
      category: 'Cloud & DevOps',
      level: 82,
      experience: '2 yrs',
      summary: 'Multi-stage containers, GitHub Actions, automated linting & preview deploys.',
      tags: ['Docker', 'GitHub Actions', 'CI/CD', 'Linux'],
    },
    {
      name: 'Cloud Platforms (Vercel / Firebase / AWS)',
      category: 'Cloud & DevOps',
      level: 84,
      experience: '2 yrs',
      summary: 'Static & edge deployments, serverless functions, storage & CDN caching.',
      tags: ['Vercel', 'Firebase', 'AWS S3', 'Edge'],
    },
    {
      name: 'UI/UX Prototyping & Figma',
      category: 'Tools & Design',
      level: 89,
      experience: '2.5+ yrs',
      summary: 'Wireframing, component libraries, interactive prototypes & design handoff.',
      tags: ['Figma', 'Design Systems', 'Prototyping'],
    },
    {
      name: 'Git, Testing & Quality Engineering',
      category: 'Tools & Design',
      level: 90,
      experience: '3+ yrs',
      summary: 'Branching strategies, unit/integration testing, Lighthouse optimization.',
      tags: ['Git', 'Vitest', 'Playwright', 'Lighthouse'],
    },
  ],

  projectCategories: ['All', 'Full-Stack', 'Frontend / UI', 'AI & Data'],

  projects: [
    {
      id: 'aurora-workspace',
      title: 'Aurora Collaborative Workspace',
      category: 'Full-Stack',
      year: '2026',
      featured: true,
      accent: 'from-indigo-500 to-cyan-400',
      tagline: 'Real-time team task board, shared docs, and presence engine.',
      description:
        'A responsive collaborative project suite featuring live cursor presence, drag-and-drop kanban boards, role-based workspaces, and instant activity notifications.',
      challenge:
        'Synchronizing concurrent board updates across connected clients without UI flicker or stale state conflicts.',
      solution:
        'Implemented optimistic UI updates backed by WebSocket room channels and deterministic event versioning.',
      features: [
        'Live multi-user board sync & presence indicators',
        'Keyboard-first command palette (Ctrl+K)',
        'Role-based permissions & audit trail',
        '99/100 Lighthouse performance score',
      ],
      metrics: [
        { label: 'Sync Latency', value: '<45ms' },
        { label: 'Lighthouse', value: '99/100' },
      ],
      tech: ['React', 'Node.js', 'WebSockets', 'PostgreSQL', 'CSS Grid'],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/',
    },
    {
      id: 'pulse-ai-resume',
      title: 'PulseAI Career & Skill Analyzer',
      category: 'AI & Data',
      year: '2026',
      featured: true,
      accent: 'from-amber-400 to-rose-500',
      tagline: 'Intelligent resume parser and job-readiness gap visualizer.',
      description:
        'Analyzes candidate resumes against target engineering job descriptions, surfacing skill-gap heatmaps, ATS keyword diagnostics, and tailored project talking points.',
      challenge:
        'Presenting dense NLP scoring insights in a calm, actionable dashboard for students and early-career engineers.',
      solution:
        'Designed progressive disclosure cards, interactive radar/bar breakdowns, and exportable improvement checklists.',
      features: [
        'Structured skill extraction & match percentage scoring',
        'Interactive gap breakdown by domain',
        'One-click PDF checklist export',
      ],
      metrics: [
        { label: 'Avg Match Lift', value: '+34%' },
        { label: 'Parse Speed', value: '1.2s' },
      ],
      tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Chart UI'],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/',
    },
    {
      id: 'finflow-ledger',
      title: 'FinFlow Personal Budget & Analytics',
      category: 'Full-Stack',
      year: '2025',
      featured: false,
      accent: 'from-emerald-400 to-teal-500',
      tagline: 'Smart expense categorization, recurring alerts & savings forecasts.',
      description:
        'Full-stack personal finance web app with interactive monthly cashflow visualizations, custom budget envelopes, and CSV bank statement import.',
      challenge:
        'Making multi-currency and recurring expense forecasting intuitive on small mobile screens.',
      solution:
        'Built responsive swipeable summary cards and an accessible SVG trend chart with keyboard tooltips.',
      features: [
        'Automated rule-based transaction tagging',
        'Goal tracking with visual milestone rings',
        'Encrypted export & CSV batch importer',
      ],
      metrics: [
        { label: 'Mobile Score', value: '98/100' },
        { label: 'Load Time', value: '0.7s' },
      ],
      tech: ['Next.js', 'MongoDB', 'Node.js', 'JWT Auth', 'SVG Charts'],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/',
    },
    {
      id: 'lumina-design-system',
      title: 'Lumina Accessible UI Kit',
      category: 'Frontend / UI',
      year: '2025',
      featured: false,
      accent: 'from-violet-500 to-fuchsia-500',
      tagline: 'Zero-dependency accessible component primitives & motion tokens.',
      description:
        'A curated design system of 30+ WCAG AA compliant components including modals, comboboxes, data tables, and toast notifications with dark/light theming.',
      challenge:
        'Ensuring full keyboard navigation, focus trapping, and reduced-motion support across every interactive widget.',
      solution:
        'Engineered semantic ARIA patterns paired with CSS custom property themes and automated Playwright a11y checks.',
      features: [
        '30+ themeable UI primitives',
        'Automatic prefers-reduced-motion support',
        'Interactive documentation playground',
      ],
      metrics: [
        { label: 'WCAG Score', value: '100% AA' },
        { label: 'Bundle Size', value: '14 kB' },
      ],
      tech: ['React', 'TypeScript', 'CSS Tokens', 'ARIA', 'Vite'],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/',
    },
    {
      id: 'medisync-portal',
      title: 'MediSync Appointment & Health Hub',
      category: 'Full-Stack',
      year: '2025',
      featured: false,
      accent: 'from-sky-400 to-blue-600',
      tagline: 'Streamlined clinic scheduling, e-prescriptions & patient reminders.',
      description:
        'Web platform connecting patients and specialists with conflict-free slot booking, digital consultation summaries, and automated email/SMS reminders.',
      challenge:
        'Eliminating double-booked appointment slots during concurrent peak-hour requests.',
      solution:
        'Used database transactional locks and idempotent booking tokens with instant slot availability updates.',
      features: [
        'Real-time doctor calendar & timezone handling',
        'Structured digital prescription history',
        'Responsive patient & clinician dashboards',
      ],
      metrics: [
        { label: 'Booking Conflicts', value: '0%' },
        { label: 'Uptime', value: '99.9%' },
      ],
      tech: ['React', 'Express', 'PostgreSQL', 'Docker', 'REST API'],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/',
    },
    {
      id: 'ecotrack-telemetry',
      title: 'EcoTrack Campus Energy Monitor',
      category: 'AI & Data',
      year: '2024',
      featured: false,
      accent: 'from-lime-400 to-emerald-600',
      tagline: 'Interactive telemetry dashboard for tracking campus sustainability.',
      description:
        'Visualizes solar generation, HVAC load, and anomaly alerts across campus buildings with predictive peak-demand notifications.',
      challenge:
        'Rendering high-frequency time-series metrics smoothly without freezing the browser main thread.',
      solution:
        'Applied windowing aggregation on the API layer and lightweight SVG/Canvas sparklines.',
      features: [
        'Live anomaly threshold alerts',
        'Building-by-building comparison matrix',
        'Weekly carbon-savings digest generator',
      ],
      metrics: [
        { label: 'Energy Saved', value: '18%' },
        { label: 'Frame Rate', value: '60 fps' },
      ],
      tech: ['Python', 'React', 'Time-Series', 'REST', 'Tailwind-style CSS'],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/',
    },
  ],

  achievements: [
    {
      title: '1st Place — National Innovation Hackathon',
      issuer: 'Smart India / Inter-University Tech Fest',
      date: '2026',
      category: 'Hackathon',
      badge: 'Winner',
      description:
        'Led a 4-member engineering team to build an accessible emergency-response web platform in 36 hours, winning top honors among 120+ teams.',
    },
    {
      title: 'AWS Certified Cloud Practitioner / Developer Path',
      issuer: 'Amazon Web Services Training',
      date: '2025',
      category: 'Certification',
      badge: 'Certified',
      description:
        'Validated cloud architecture fundamentals, IAM security, serverless compute, and resilient static/edge hosting strategies.',
    },
    {
      title: 'Academic Excellence & Merit Scholarship',
      issuer: 'Department of Computer Science & Engineering',
      date: '2025',
      category: 'Academic',
      badge: 'Top 5%',
      description:
        'Maintained consistent top-tier GPA across core CS coursework including Data Structures, Algorithms, DBMS, OS, and Software Engineering.',
    },
    {
      title: 'Open Source Contributor & Campus Tech Lead',
      issuer: 'Developer Student Community',
      date: '2024 – 2026',
      category: 'Leadership',
      badge: 'Mentor',
      description:
        'Organized 6+ hands-on web development bootcamps, reviewed 80+ student pull requests, and mentored juniors on Git and React.',
    },
    {
      title: 'Meta Front-End Developer Specialization',
      issuer: 'Coursera / Meta',
      date: '2024',
      category: 'Certification',
      badge: 'Honors',
      description:
        'Completed capstone project on responsive UI architecture, accessibility audits, and automated component testing.',
    },
    {
      title: 'Finalist — AI for Social Good Buildathon',
      issuer: 'Regional Developer Summit',
      date: '2024',
      category: 'Hackathon',
      badge: 'Top 5',
      description:
        'Engineered a multilingual voice-assisted literacy web app praised for intuitive typography and offline-first caching.',
    },
  ],

  timeline: [
    {
      period: '2025 – Present',
      title: 'Software Engineering Intern / Full-Stack Builder',
      org: 'Product Engineering & Freelance',
      type: 'Experience',
      points: [
        'Architected responsive React & TypeScript modules, reducing page load times by 35%.',
        'Designed RESTful Node.js & Python APIs with automated validation and clean documentation.',
        'Collaborated across design and QA cycles to deliver accessible, cross-browser UI releases.',
      ],
    },
    {
      period: '2024 – 2025',
      title: 'Web Development Lead',
      org: 'Campus Developer Club',
      type: 'Leadership',
      points: [
        'Built and maintained the community event & hackathon registration portal serving 600+ students.',
        'Conducted workshops on HTML/CSS, JavaScript fundamentals, Git workflows, and cloud hosting.',
      ],
    },
    {
      period: '2022 – 2026',
      title: 'B.Tech in Computer Science & Engineering',
      org: 'Bachelor of Technology',
      type: 'Education',
      points: [
        'Core focus in Algorithms, System Design, Database Management, Computer Networks, and Web Technologies.',
        'Active participant in coding contests, technical symposiums, and capstone research projects.',
      ],
    },
  ],

  contact: {
    // Optional: Add a Formspree or Web3Forms endpoint URL to route messages directly to your inbox.
    // When empty, the form validates and provides an instant interactive confirmation + mailto fallback.
    formEndpoint: '',
    inquiryTypes: [
      'Full-Time / Internship Opportunity',
      'Freelance / Project Collaboration',
      'UI/UX & Frontend Consulting',
      'General Hello / Networking',
    ],
  },
};
