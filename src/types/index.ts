export type Route = 
  | 'home'
  | 'about'
  | 'services'
  | 'solutions'
  | 'industries'
  | 'portfolio'
  | 'case-studies'
  | 'technologies'
  | 'process'
  | 'pricing'
  | 'careers'
  | 'apply'
  | 'blog'
  | 'resources'
  | 'testimonials'
  | 'faq'
  | 'contact'
  | 'book-consultation'
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'sitemap'
  | '404'
  | 'dashboards'
  | 'support';

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  technologies: string[];
  startingPrice: string;
  faqs: { question: string; answer: string }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  techStack: string[];
  duration: string;
  image: string;
  summary: string;
  challenges: string;
  solution: string;
  results: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Part-Time' | 'Contract' | 'Remote' | 'Hybrid';
  experience: string;
  salaryRange: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
  deadline: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  summary: string;
  content: string;
  tags: string[];
  image: string;
}

export interface TechStackCategory {
  category: string;
  description: string;
  items: {
    name: string;
    icon: string;
    level: string;
    description: string;
  }[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  popular?: boolean;
  description: string;
  features: string[];
  cta: string;
  type: 'website' | 'software' | 'app' | 'ai' | 'amc';
}

export interface ConsultationBooking {
  meetingType: string;
  date: string;
  timeSlot: string;
  timezone: string;
  platform: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  documentName?: string;
}

export interface JobApplication {
  jobId: string;
  jobTitle: string;
  fullName: string;
  gender: string;
  dob: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  college: string;
  degree: string;
  cgpa: string;
  gradYear: string;
  yearsExperience: string;
  currentCompany: string;
  currentSalary: string;
  expectedSalary: string;
  noticePeriod: string;
  linkedIn: string;
  gitHub: string;
  portfolio: string;
  skills: string;
  coverLetter: string;
  resumeFileName?: string;
  preferredLocation: string;
  declarationAccepted: boolean;
  trackingCode: string;
  submittedAt: string;
}
