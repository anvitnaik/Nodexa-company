import { ServiceItem, PortfolioItem, JobOpening, BlogPost, TechStackCategory, PricingPlan } from '../types';

export const COMPANY_STATS = [
  { label: 'Enterprise Projects', value: '100+' },
  { label: 'Client Satisfaction', value: '98%' },
  { label: 'Industries Served', value: '15+' },
  { label: 'Global Offices & Countries', value: '10+' },
  { label: 'Client Rating', value: '5.0★' }
];

export const CLIENT_LOGOS = [
  'AeroTech Global',
  'FinVault Capital',
  'HealthPulse AI',
  'OmniLogistics',
  'Nexus Real Estate',
  'Veritas EduTech',
  'Hyperion Motors',
  'Quantum Cloud',
  'Vanguard Insurance',
  'Apex Commerce'
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Website Development',
    category: 'Web & Core',
    iconName: 'Globe',
    shortDesc: 'High-performance, SEO-optimized, ultra-responsive corporate and brand websites.',
    fullDesc: 'We architect ultra-fast, visually captivating, and accessible web experiences engineered to convert high-intent prospects into enterprise clients. Built with modular web standards, micro-animations, and server-side performance optimization.',
    benefits: [
      'Lighthouse 95+ Performance & Accessibility scores',
      'Integrated SEO & Schema Markup out-of-the-box',
      'Seamless CMS integrations (Headless, Strapi, Sanity)',
      'Sub-second page load times worldwide'
    ],
    technologies: ['React', 'Next.js', 'HTML5/CSS3', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    startingPrice: '$4,999',
    faqs: [
      { question: 'How long does a web development project take?', answer: 'Typical custom web developments take 4 to 8 weeks depending on scope, custom interactions, and CMS integration.' },
      { question: 'Will my website be mobile responsive?', answer: 'Yes, every pixel is tested across iOS, Android, Tablet, and Desktop screen sizes.' }
    ]
  },
  {
    id: 'web-applications',
    title: 'Web Applications & SaaS',
    category: 'Web & Core',
    iconName: 'AppWindow',
    shortDesc: 'Scalable, reactive web platforms and multi-tenant SaaS products.',
    fullDesc: 'Custom full-stack web applications designed for complex workflows, high concurrency, security compliance, and frictionless user experiences.',
    benefits: [
      'Multi-tenant cloud architecture',
      'Real-time WebSocket data synchronization',
      'Role-Based Access Control (RBAC)',
      'Automated CI/CD deployment pipelines'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
    startingPrice: '$14,999',
    faqs: [
      { question: 'Can you handle enterprise security compliance?', answer: 'Yes, we follow OWASP guidelines, SOC2 type II compliance standards, and HIPAA/GDPR data security rules.' }
    ]
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions & Automation',
    category: 'AI & Data',
    iconName: 'Bot',
    shortDesc: 'Custom AI agents, LLM integrations, RAG systems, and process automation.',
    fullDesc: 'Empower your enterprise with autonomous AI agents, fine-tuned Large Language Models, Vector Database RAG search systems, and automated robotic workflows.',
    benefits: [
      'Custom LLM orchestration with LangChain & LlamaIndex',
      '99.9% accuracy in automated document processing',
      'Enterprise data privacy with self-hosted AI models',
      'Drastic reductions in operational overhead'
    ],
    technologies: ['Python', 'OpenAI API', 'Claude AI', 'PyTorch', 'Pinecone', 'LangChain', 'FastAPI'],
    startingPrice: '$19,999',
    faqs: [
      { question: 'Is our proprietary enterprise data kept private?', answer: 'Absolutely. We deploy isolated instance LLMs and self-hosted vector databases so your training data never leaves your infrastructure.' }
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Solutions',
    category: 'Infrastructure',
    iconName: 'Cloud',
    shortDesc: 'AWS, Azure, GCP cloud architecture, Kubernetes, and automated CI/CD pipelines.',
    fullDesc: 'Infrastructure as Code (IaC), zero-downtime deployments, Kubernetes cluster management, auto-scaling environments, and proactive 24/7 cloud monitoring.',
    benefits: [
      'Up to 40% cloud infrastructure cost reduction',
      'Zero-downtime deployment workflows',
      'Automated disaster recovery & daily snapshots',
      '24/7 uptime monitoring with SLA guarantees'
    ],
    technologies: ['AWS', 'Google Cloud', 'Microsoft Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    startingPrice: '$7,999',
    faqs: [
      { question: 'Can you migrate legacy servers to AWS/Azure?', answer: 'Yes, we specialize in lift-and-shift as well as cloud-native re-architecting.' }
    ]
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    category: 'Mobile',
    iconName: 'Smartphone',
    shortDesc: 'Native iOS & Android apps and cross-platform React Native / Flutter solutions.',
    fullDesc: 'Engaging, responsive, and secure mobile apps engineered for fluid 120Hz frame rates, offline access, biometrics, and seamless App Store / Play Store publishing.',
    benefits: [
      'Cross-platform codebase efficiency',
      'Offline-first synchronization engine',
      'Biometric authentication & hardware sensor integrations',
      'App Store Optimization (ASO) included'
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    startingPrice: '$12,999',
    faqs: [
      { question: 'Do you manage Apple Store and Google Play submissions?', answer: 'Yes, we manage the full release management process through publishing approval.' }
    ]
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design & Prototyping',
    category: 'Design',
    iconName: 'Palette',
    shortDesc: 'High-fidelity design systems, user research, wireframing, and interactive prototypes.',
    fullDesc: 'We craft human-centric UI/UX design systems that blend visual brilliance with effortless micro-interactions, accessibility compliance, and conversion ergonomics.',
    benefits: [
      'Complete Figma Design Tokens & Component Libraries',
      'User journey mapping & high-fidelity interactive prototypes',
      'A/B testing user testing framework',
      'WCAG 2.1 AAA Accessibility Compliance'
    ],
    technologies: ['Figma', 'Framer', 'Adobe CC', 'Principle', 'Design Tokens'],
    startingPrice: '$5,999',
    faqs: [
      { question: 'Will we receive full design source files?', answer: 'Yes, all Figma source files, vector assets, design tokens, and components are transferred to your organization.' }
    ]
  },
  {
    id: 'erp-crm-development',
    title: 'Custom ERP & CRM Systems',
    category: 'Enterprise',
    iconName: 'Building2',
    shortDesc: 'Tailored enterprise resource planning & customer relationship management software.',
    fullDesc: 'Centralize inventory, financial tracking, HR workflows, customer pipelines, and supply chain analytics into a single unified cloud system.',
    benefits: [
      'Custom workflows mapped to exact business operations',
      'Real-time executive dashboards & automated report generation',
      'Integration with SAP, Salesforce, QuickBooks, and Payment Gateways',
      'Unlimited scalability without per-user licensing fees'
    ],
    technologies: ['Next.js', 'Python/Django', 'PostgreSQL', 'Redis', 'Docker'],
    startingPrice: '$24,999',
    faqs: [
      { question: 'Can custom ERP replace expensive off-the-shelf subscriptions?', answer: 'Yes, owning your custom ERP eliminates recurring seat costs while matching your operational steps exactly.' }
    ]
  },
  {
    id: 'seo-performance-security',
    title: 'SEO, Performance & Security Optimization',
    category: 'Growth & Support',
    iconName: 'ShieldCheck',
    shortDesc: 'Comprehensive Core Web Vitals optimization, technical SEO, and security hardening.',
    fullDesc: 'Protect your brand assets while maximizing search ranking authority and accelerating response speeds across global edge nodes.',
    benefits: [
      'Page speed load under 800ms globally',
      'Penetration testing & vulnerability remediation',
      'Technical SEO audit & structured JSON-LD schema',
      'DDoS mitigation & Web Application Firewall (WAF)'
    ],
    technologies: ['Cloudflare', 'Lighthouse', 'Ahrefs', 'Snyk', 'OWASP ZAP'],
    startingPrice: '$3,499',
    faqs: [
      { question: 'Do you offer Annual Maintenance Contracts (AMC)?', answer: 'Yes, we provide 24/7 SLA maintenance contracts covering security patches, backups, and feature iterations.' }
    ]
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'finvault-banking',
    title: 'FinVault - Next-Gen NeoBanking & Wealth Platform',
    client: 'FinVault Capital Corp (USA)',
    industry: 'Finance & Banking',
    category: 'React / Enterprise',
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'AWS'],
    duration: '6 Months',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    summary: 'Built a high-throughput, SOC2-compliant institutional neobanking dashboard processing over $120M monthly transactions with sub-50ms latency.',
    challenges: 'The client needed zero-downtime state handling for live ticker trades and multi-currency ledger reconciliations under strict federal audit requirements.',
    solution: 'Designed an event-driven microservices architecture paired with a reactive Next.js client featuring real-time WebSocket data feeds and end-to-end payload encryption.',
    results: [
      '+340% increase in daily active traders',
      '$120M+ monthly transactional volume',
      '99.999% platform uptime maintained'
    ],
    liveDemoUrl: 'https://example.com/demo/finvault',
    githubUrl: 'https://github.com/nodexa/finvault-core'
  },
  {
    id: 'healthpulse-ai',
    title: 'HealthPulse AI - Diagnostic Telemedicine & EHR Suite',
    client: 'HealthPulse Systems (UK)',
    industry: 'Healthcare & Life Sciences',
    category: 'AI / Healthcare',
    techStack: ['Next.js', 'Python', 'FastAPI', 'PyTorch', 'OpenAI', 'Pinecone', 'HIPAA Cloud'],
    duration: '8 Months',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    summary: 'Created a HIPAA-certified AI diagnostic assistant for hospital networks that automates patient intake summarization and clinical triage.',
    challenges: 'Processing unstructured clinical notes while maintaining 100% patient privacy compliance and ensuring 99.8% medical term accuracy.',
    solution: 'Integrated fine-tuned LLM models with RAG document retrievers over encrypted vector stores, paired with an intuitive doctor dashboard.',
    results: [
      '-65% reduction in physician administrative intake time',
      '140,000+ patient records processed securely',
      'Awarded Best Digital Health Innovation 2025'
    ],
    liveDemoUrl: 'https://example.com/demo/healthpulse'
  },
  {
    id: 'omnilogistics-supply-chain',
    title: 'OmniLogistics - Fleet Telematics & Automated ERP',
    client: 'Omni Global Freight (Singapore)',
    industry: 'Logistics & Supply Chain',
    category: 'Enterprise / Web Apps',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Kubernetes', 'Mapbox API'],
    duration: '5 Months',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    summary: 'Engineered a real-time IoT fleet telematics platform managing 4,500+ commercial cargo vehicles across 12 countries.',
    challenges: 'High latency and packet loss when streaming GPS sensor data from remote container ships and mountain highway corridors.',
    solution: 'Implemented offline-first MQTT queueing with automatic edge node sync and an interactive Mapbox WebGL command center.',
    results: [
      '-22% fuel consumption via optimized AI routing',
      '4,500+ vehicles tracked in real-time',
      '$4.2M annual operational savings'
    ]
  },
  {
    id: 'nexus-proptech',
    title: 'Nexus - AI-Driven Commercial Real Estate Portal',
    client: 'Nexus Realty International (Dubai)',
    industry: 'Real Estate & PropTech',
    category: 'React / Next',
    techStack: ['Next.js', 'ThreeJS', 'Tailwind CSS', 'GraphQL', 'PostgreSQL', 'AWS CloudFront'],
    duration: '4 Months',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    summary: 'Developed a high-end luxury real estate portal featuring 3D virtual walkthroughs, automated tenant background checks, and digital lease signing.',
    challenges: 'Delivering heavy 3D building models on mobile devices without dropping frame rates.',
    solution: 'Engineered a WebGL progressive mesh loader in ThreeJS with automated texture compression and edge caching.',
    results: [
      '2.4x higher user session duration',
      '45% faster lease closing cycle',
      '$85M in online property transactions'
    ]
  }
];

export const TECH_CATEGORIES: TechStackCategory[] = [
  {
    category: 'Frontend Engineering',
    description: 'Modern, reactive, and fluid user interface frameworks engineered for maximum performance.',
    items: [
      { name: 'React.js', icon: 'Atom', level: 'Expert (10+ Yrs)', description: 'Component-driven state architecture & custom hooks.' },
      { name: 'Next.js', icon: 'Zap', level: 'Mastery', description: 'Server-Side Rendering (SSR), Static Generation (SSG), and App Router.' },
      { name: 'TypeScript', icon: 'Code', level: 'Core Standard', description: 'Strict typing, interface safety, and maintainable enterprise codebases.' },
      { name: 'Tailwind CSS', icon: 'Palette', level: 'Design System', description: 'Utility-first rapid UI styling with zero runtime CSS overhead.' },
      { name: 'Three.js / WebGL', icon: 'Box', level: 'Advanced 3D', description: 'Interactive 3D graphics, particle systems, and shader pipelines.' }
    ]
  },
  {
    category: 'Backend & API Infrastructure',
    description: 'High-concurrency microservices, resilient APIs, and event-driven backends.',
    items: [
      { name: 'Node.js', icon: 'Server', level: 'Core Backend', description: 'Asynchronous event loop for streaming & real-time APIs.' },
      { name: 'Express.js', icon: 'Layers', level: 'API Framework', description: 'Lightweight, robust RESTful middleware architectures.' },
      { name: 'Python / FastAPI', icon: 'Terminal', level: 'AI & Data', description: 'High-speed async Python backends for machine learning workflows.' },
      { name: 'Spring Boot (Java)', icon: 'Cpu', level: 'Enterprise', description: 'Robust, transaction-safe institutional backend services.' },
      { name: '.NET Core (C#)', icon: 'Shield', level: 'Enterprise', description: 'High-performance cross-platform services for corporate ecosystems.' }
    ]
  },
  {
    category: 'Databases & Storage',
    description: 'ACID-compliant relational engines, distributed NoSQL, and vector search stores.',
    items: [
      { name: 'PostgreSQL', icon: 'Database', level: 'Primary RDBMS', description: 'Relational data integrity, JSONB support, and high availability.' },
      { name: 'MongoDB', icon: 'FileCode', level: 'NoSQL Standard', description: 'Flexible document schemas for rapidly evolving software models.' },
      { name: 'Redis', icon: 'Flame', level: 'In-Memory Cache', description: 'Sub-millisecond session caching and real-time pub/sub queues.' },
      { name: 'Pinecone / Qdrant', icon: 'Sparkles', level: 'Vector AI', description: 'High-dimensional vector indexes for LLM retrieval systems.' }
    ]
  },
  {
    category: 'Cloud, DevOps & Security',
    description: 'Automated CI/CD, cloud orchestration, containerization, and zero-trust security.',
    items: [
      { name: 'AWS Cloud', icon: 'Cloud', level: 'Certified Partner', description: 'EC2, EKS, Lambda, S3, RDS, CloudFront global edge network.' },
      { name: 'Docker & Kubernetes', icon: 'Container', level: 'Containerization', description: 'Container deployment, cluster scaling, and self-healing pods.' },
      { name: 'GitHub Actions', icon: 'GitBranch', level: 'CI/CD Automation', description: 'Automated linting, unit testing, security scanning, and deployment.' },
      { name: 'Cloudflare WAF', icon: 'ShieldCheck', level: 'Security Edge', description: 'DDoS mitigation, SSL/TLS, and edge worker routing.' }
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'startup-web',
    name: 'Startup Web Launchpad',
    price: '$4,999',
    period: 'One-Time Project',
    type: 'website',
    description: 'Perfect for fast-growing tech startups needing a high-conversion modern web presence.',
    features: [
      'Custom React / Next.js Architecture',
      'Up to 7 Custom Glassmorphic Pages',
      'Lighthouse 95+ Core Web Vitals Guaranteed',
      'SEO Schema & OpenGraph Meta Setup',
      'Contact Form & Lead Capture Integration',
      'Mobile & Tablet Fluid Responsiveness',
      '2 Weeks Post-Launch SLA Support'
    ],
    cta: 'Select Launchpad'
  },
  {
    id: 'business-growth',
    name: 'Enterprise Software & App',
    price: '$14,999',
    period: 'Project Base',
    popular: true,
    type: 'software',
    description: 'Comprehensive full-stack web application, custom CRM, or reactive SaaS platform.',
    features: [
      'Everything in Launchpad',
      'Full-Stack Node / Python / PostgreSQL Backend',
      'Authentication, RBAC & Security Audit',
      'Interactive Admin Dashboard',
      'Stripe / Payment Gateway Integration',
      'Automated CI/CD Cloud Deployment',
      '30 Days Dedicated Engineering Warranty'
    ],
    cta: 'Book Tech Assessment'
  },
  {
    id: 'ai-enterprise',
    name: 'AI Agent & Custom System',
    price: '$24,999',
    period: 'Custom Scope',
    type: 'ai',
    description: 'Custom LLM agents, internal knowledge RAG search, and automated enterprise pipelines.',
    features: [
      'Private Dedicated LLM / OpenAI Integration',
      'Vector Database Setup (Pinecone / Qdrant)',
      'Custom Enterprise API Integration',
      'Data Ingestion & Automated Parser Pipelines',
      'SOC2 / HIPAA Data Privacy Architecture',
      'Staff Training & Technical Documentation',
      'Quarterly Model Tuning & Maintenance'
    ],
    cta: 'Inquire AI Suite'
  },
  {
    id: 'amc-support',
    name: 'Annual Maintenance (AMC)',
    price: '$1,999',
    period: 'per month',
    type: 'amc',
    description: '24/7 SLA monitoring, emergency fixes, weekly backups, and dedicated monthly dev hours.',
    features: [
      '24/7 Cloud Uptime Monitoring & SLA',
      '40 Hours Dedicated Monthly Iteration Dev',
      'Weekly Security Patching & Dependabot Audit',
      'Daily Automated Encrypted Database Backups',
      'Guaranteed 1-Hour Response SLA for Critical Incidents',
      'Dedicated Technical Account Manager'
    ],
    cta: 'Subscribe AMC'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'sr-fullstack-engineer',
    title: 'Senior Full Stack Engineer (React + Node.js)',
    department: 'Engineering',
    location: 'Remote / San Francisco / London / Bengaluru',
    type: 'Full-Time',
    experience: '5+ Years',
    salaryRange: '$120,000 - $160,000 USD / Year',
    description: 'We are seeking an exceptional Senior Full Stack Engineer to build high-throughput microservices and reactive glassmorphic web applications for enterprise clients globally.',
    responsibilities: [
      'Architect and build scalable web applications using React, Next.js, Node.js, and TypeScript',
      'Design clean RESTful and GraphQL APIs backed by PostgreSQL and Redis',
      'Collaborate with UI/UX designers to implement pixel-perfect micro-animations',
      'Write clean, well-tested code with comprehensive unit and integration coverage'
    ],
    requirements: [
      '5+ years professional experience with modern JavaScript/TypeScript ecosystems',
      'Deep mastery of React (Hooks, Context, State Management) and Next.js (App Router)',
      'Proficiency with relational databases (PostgreSQL/MySQL) and ORMs (Prisma, TypeORM)',
      'Demonstrated experience building responsive, accessible visual UIs'
    ],
    niceToHave: [
      'Experience with WebGL / Three.js particle rendering',
      'Familiarity with AWS, Docker, and Kubernetes'
    ],
    benefits: [
      'Competitive Global USD Compensation + Performance Bonus',
      '100% Remote Flexibility with Stipend for Home Office Equipment',
      'Unlimited Paid Time Off (PTO) & Annual Team Retreats',
      'Comprehensive Health, Dental, and Wellness Coverage'
    ],
    deadline: '2026-08-30'
  },
  {
    id: 'ai-ml-solutions-architect',
    title: 'AI / ML Solutions Architect',
    department: 'AI & Data',
    location: 'Remote / San Francisco',
    type: 'Full-Time',
    experience: '4+ Years',
    salaryRange: '$140,000 - $180,000 USD / Year',
    description: 'Lead the design and implementation of production AI solutions, LLM agent frameworks, RAG pipelines, and automated machine learning services for enterprise clients.',
    responsibilities: [
      'Design end-to-end RAG architectures using LangChain, LlamaIndex, and Vector DBs',
      'Fine-tune open source LLMs (Llama 3, Mistral) for domain-specific enterprise tasks',
      'Deploy async Python backends using FastAPI, Celery, and Docker on AWS/GCP',
      'Conduct AI readiness workshops with enterprise CTOs and VPs of Engineering'
    ],
    requirements: [
      'Strong background in Python, PyTorch/TensorFlow, and ML engineering fundamentals',
      'Hands-on experience deploying LLM applications to production environments',
      'Understanding of vector embeddings, semantic search, and prompt engineering',
      'B.S. or M.S. in Computer Science, Data Science, or related engineering discipline'
    ],
    niceToHave: [
      'Published research papers or open-source AI project contributions'
    ],
    benefits: [
      'Top-tier salary + Equity stock options',
      'Annual $3,000 AI Learning & Conference Stipend',
      'Latest M3 Max MacBook Pro hardware provided'
    ],
    deadline: '2026-09-15'
  },
  {
    id: 'lead-ui-ux-designer',
    title: 'Lead Product / UI-UX Designer',
    department: 'UI UX Design',
    location: 'Remote / London / Dubai',
    type: 'Full-Time',
    experience: '6+ Years',
    salaryRange: '$110,000 - $145,000 USD / Year',
    description: 'Transform complex software ideas into breathtaking, intuitive, and high-converting visual interfaces following our signature dark high-tech design system.',
    responsibilities: [
      'Design high-fidelity component systems in Figma with tokens and autolayouts',
      'Create interactive prototypes demonstrating micro-interactions and transitions',
      'Conduct user research, wireframing, and usability testing sessions',
      'Partner directly with frontend engineers to ensure zero-fidelity drop in code'
    ],
    requirements: [
      'World-class portfolio demonstrating mastery of dark mode UI, glassmorphism, and micro-interactions',
      '6+ years experience designing complex SaaS, Web Apps, or Fintech platforms',
      'Expertise in Figma design systems, motion graphics, and typography hierarchy'
    ],
    niceToHave: [
      'Basic knowledge of HTML/CSS/Tailwind to speak the developer language'
    ],
    benefits: [
      'Flexible working schedule',
      'Full Health & Medical Insurance',
      'Annual Design & Hardware Stipend'
    ],
    deadline: '2026-08-25'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'future-of-llm-agents-2026',
    title: 'Architecting Enterprise-Grade Autonomous AI Agents in 2026',
    slug: 'future-of-llm-agents-2026',
    category: 'AI & Machine Learning',
    author: {
      name: 'Dr. Marcus Vance',
      role: 'Chief AI Officer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    date: 'July 20, 2026',
    readTime: '6 min read',
    summary: 'A deep dive into multi-agent orchestration, self-correcting RAG loops, and low-latency vector retrieval for Fortune 500 workflows.',
    content: 'As artificial intelligence transitions from conversational chat interfaces to autonomous goal-seeking agents, software architects face new challenges around state persistence, tool invocation safety, and hallucination reduction...',
    tags: ['AI Agents', 'LangChain', 'RAG', 'Vector Search', 'Enterprise Tech'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'nextjs-15-performance-guide',
    title: 'Sub-300ms Global Load Times: Advanced Next.js App Router Strategies',
    slug: 'nextjs-15-performance-guide',
    category: 'Web Engineering',
    author: {
      name: 'Elena Rostova',
      role: 'Principal Frontend Architect',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
    },
    date: 'July 14, 2026',
    readTime: '8 min read',
    summary: 'How we achieved sub-second global page loads using Partial Prerendering (PPR), Edge Caching, and WebGL asset streaming.',
    content: 'Web application latency directly impacts conversion rate. In this technical breakdown, we examine how our engineering team optimized asset delivery, reduced JavaScript bundle sizes by 64%, and leveraged edge workers...',
    tags: ['Next.js', 'React', 'Performance', 'Web Vitals', 'Frontend'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  }
];

export const EXECUTIVE_TEAM = [
  {
    name: 'Alexander Thorne',
    role: 'Founder & Chief Executive Officer',
    bio: 'Former VP of Software Engineering at Global Tech Corp. 18+ years leading enterprise digital transformation.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    linkedIn: 'https://linkedin.com'
  },
  {
    name: 'Dr. Sarah Lin',
    role: 'Chief Technology Officer',
    bio: 'Ph.D. in Computer Science from MIT. Pioneer in distributed cloud architectures and microservice security.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    linkedIn: 'https://linkedin.com'
  },
  {
    name: 'Vikram Mehta',
    role: 'Chief Operating Officer',
    bio: 'Scale-up strategist who expanded operations across 10 global offices serving 100+ enterprise clients.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    linkedIn: 'https://linkedin.com'
  }
];

export const FREQUENTLY_ASKED_QUESTIONS = [
  {
    question: 'What sets NODEXA apart from traditional IT consulting companies?',
    answer: 'Unlike legacy IT providers, NODEXA operates with a high-performance modern startup cadence while delivering Fortune 500 enterprise engineering standards. We build with zero technical debt, high visual aesthetics, automated CI/CD pipelines, and dedicated Senior Engineers.'
  },
  {
    question: 'What engagement models do you offer for software development?',
    answer: 'We offer flexible collaboration options tailored to your project goals: Dedicated Engineering Pods, Fixed-Price Project Contracts, Time & Materials (T&M), and Monthly Advisory / Annual Maintenance Contracts (AMC).'
  },
  {
    question: 'Do you provide full IP ownership and source code transfer?',
    answer: 'Yes, 100% of all intellectual property, source code repositories, design assets, and cloud environment credentials are transferred to your organization upon project completion.'
  },
  {
    question: 'How quickly can NODEXA deploy a developer team to our project?',
    answer: 'We can deploy fully equipped, vetted engineering pods within 5 to 7 business days following requirement alignment.'
  }
];
