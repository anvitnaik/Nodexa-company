import React from 'react';
import { ShieldCheck, FileText, Cookie, Map, AlertTriangle, ArrowLeft } from 'lucide-react';

export function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 text-slate-300 space-y-6">
      <div className="flex items-center gap-2 text-[#00FF87] font-mono text-xs uppercase font-bold">
        <ShieldCheck className="w-5 h-5" /> Legal Governance
      </div>
      <h1 className="text-4xl font-extrabold text-white">Privacy Policy & Data Security</h1>
      <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 text-xs leading-relaxed">
        <p>Last Updated: July 2026</p>
        <h3 className="text-white font-bold text-sm">1. Enterprise Data Privacy Commitments</h3>
        <p>
          At NODEXA Enterprise Systems Inc., protecting our clients' intellectual property and candidate privacy is foundational. We adhere strictly to GDPR (EU General Data Protection Regulation), CCPA (California Consumer Privacy Act), and SOC 2 Type II data governance standards.
        </p>
        <h3 className="text-white font-bold text-sm">2. Information Collection & Usage</h3>
        <p>
          We collect information provided directly through project consultation inquiries, job applications, and client dashboard registrations. Your code repositories, business metrics, and employee data are never sold or shared with third-party advertising brokers.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 text-slate-300 space-y-6">
      <div className="flex items-center gap-2 text-[#00E5FF] font-mono text-xs uppercase font-bold">
        <FileText className="w-5 h-5" /> Contractual Terms
      </div>
      <h1 className="text-4xl font-extrabold text-white">Master Services Terms & SLA</h1>
      <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 text-xs leading-relaxed">
        <h3 className="text-white font-bold text-sm">1. Intellectual Property Ownership</h3>
        <p>
          100% of custom source code, vector design tokens, software architecture documentation, and database schemas developed by NODEXA under a signed Statement of Work (SOW) are automatically assigned to the Client upon final payment.
        </p>
        <h3 className="text-white font-bold text-sm">2. Service Level Agreement (SLA) Guarantees</h3>
        <p>
          Annual Maintenance Contracts (AMC) clients receive a guaranteed 99.99% infrastructure uptime commitment with a 1-hour critical incident response window.
        </p>
      </div>
    </div>
  );
}

export function CookiesPage() {
  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 text-slate-300 space-y-6">
      <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase font-bold">
        <Cookie className="w-5 h-5" /> Cookie Policy
      </div>
      <h1 className="text-4xl font-extrabold text-white">Cookie & Session Preferences</h1>
      <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 text-xs leading-relaxed">
        <p>
          NODEXA utilizes essential session cookies required for Client Portal authentication, ATS application draft saving, and security anti-CSRF token verification.
        </p>
      </div>
    </div>
  );
}

export function SitemapPage({ navigate }) {
  const links = [
    { label: 'Home Page', route: 'home' },
    { label: 'About Us & Leadership', route: 'about' },
    { label: 'Services Catalog', route: 'services' },
    { label: 'Industry Solutions', route: 'solutions' },
    { label: 'Portfolio Case Studies', route: 'portfolio' },
    { label: 'Technology Stack Matrix', route: 'technologies' },
    { label: 'Development Process', route: 'process' },
    { label: 'Pricing & Cost Estimator', route: 'pricing' },
    { label: 'Careers & Open Roles', route: 'careers' },
    { label: 'Book Consultation Studio', route: 'book-consultation' },
    { label: 'Contact Us & Global Offices', route: 'contact' },
    { label: 'Client & Employee Portals', route: 'dashboards' },
    { label: 'Support & Knowledge Base', route: 'support' },
    { label: 'Technical Blog', route: 'blog' },
    { label: 'Privacy Policy', route: 'privacy' },
    { label: 'Terms of Service', route: 'terms' }
  ];

  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 space-y-6">
      <div className="flex items-center gap-2 text-[#00FF87] font-mono text-xs uppercase font-bold">
        <Map className="w-5 h-5" /> Navigation Index
      </div>
      <h1 className="text-4xl font-extrabold text-white">NODEXA Dynamic Sitemap</h1>
      <div className="glass-panel p-8 rounded-3xl border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
        {links.map((link) => (
          <button
            key={link.route}
            onClick={() => navigate(link.route)}
            className="p-3 rounded-xl bg-white/5 hover:bg-[#00FF87]/20 text-slate-200 hover:text-[#00FF87] font-mono text-xs text-left transition-colors flex items-center justify-between"
          >
            <span>{link.label}</span>
            <span>/{link.route}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function NotFoundPage({ navigate }) {
  return (
    <div className="pt-36 pb-24 max-w-xl mx-auto px-4 text-center space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto">
        <AlertTriangle className="w-10 h-10" />
      </div>
      <h1 className="text-6xl font-extrabold font-mono text-white">404</h1>
      <h2 className="text-2xl font-bold text-white">Page Endpoint Not Found</h2>
      <p className="text-slate-400 text-xs leading-relaxed">
        The requested URL path does not exist in our route registry. Return to the main portal or use search navigation.
      </p>
      <button
        onClick={() => navigate('home')}
        className="btn-primary px-8 py-3 rounded-xl text-xs uppercase font-bold inline-flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home Page
      </button>
    </div>
  );
}
