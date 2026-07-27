import React from 'react';
import {
  Search,
  FileCode,
  Layout,
  Code2,
  CheckCircle2,
  Rocket,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Calendar
} from 'lucide-react';

export function ProcessPage({ navigate }) {
  const PROCESS_STEPS = [
    {
      step: '01',
      title: 'Discovery & Business Audit',
      desc: 'We analyze your commercial goals, user personas, key KPIs, and technical constraints.',
      icon: Search,
      deliverables: ['Product Vision Matrix', 'Competitive Benchmark Report', 'Initial Scope Outline']
    },
    {
      step: '02',
      title: 'Requirement Gathering & Architecture',
      desc: 'Defining data models, system schemas, microservices topology, and API specifications.',
      icon: FileCode,
      deliverables: ['System Architecture Blueprint', 'Database Schema Diagram', 'Security Compliance Checklist']
    },
    {
      step: '03',
      title: 'UI/UX Design & Interactive Prototypes',
      desc: 'Crafting high-fidelity dark glassmorphic component systems and clickable prototypes in Figma.',
      icon: Layout,
      deliverables: ['Design System Tokens', 'Figma Clickable Prototype', 'Accessibility Standard Mapping']
    },
    {
      step: '04',
      title: 'Agile Development Sprints',
      desc: 'Senior React/Node/Python engineers execute 2-week bi-weekly sprints with continuous GitHub integration.',
      icon: Code2,
      deliverables: ['Bi-Weekly Demo Builds', 'Clean Source Code Commits', 'API Swagger Documentation']
    },
    {
      step: '05',
      title: 'QA & Automated Testing',
      desc: 'Comprehensive unit testing, integration tests, E2E Cypress/Playwright suites, and security scans.',
      icon: CheckCircle2,
      deliverables: ['Test Execution Report', 'Penetration Scan Certificate', 'Performance Benchmark < 500ms']
    },
    {
      step: '06',
      title: 'Zero-Downtime Cloud Deployment',
      desc: 'Automated CI/CD deployment to AWS/Azure/Vercel with edge caching and SSL configuration.',
      icon: Rocket,
      deliverables: ['Production Release', 'Cloudflare WAF Setup', 'Disaster Recovery Plan']
    },
    {
      step: '07',
      title: 'Continuous Maintenance & AMC',
      desc: '24/7 SLA uptime monitoring, hotfix deployment, weekly backups, and continuous feature iteration.',
      icon: Headphones,
      deliverables: ['24/7 Incident Hotline', 'Monthly Health Reports', 'Ongoing Sprint Development']
    }
  ];

  return (
    <div className="pt-28 pb-24 space-y-20">
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Rocket className="w-4 h-4" /> 7-STAGE SOFTWARE DEVELOPMENT METHODOLOGY
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Battle-Tested Agile Execution From <br className="hidden sm:inline" />
          <span className="neon-text">Concept to Cloud Deployment</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Our delivery lifecycle eliminates project risks through structured bi-weekly sprints, transparent progress reporting, and automated testing pipelines.
        </p>
      </section>

      {/* PROCESS TIMELINE STEPS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {PROCESS_STEPS.map((stepItem, idx) => {
          const Icon = stepItem.icon;
          return (
            <div
              key={idx}
              className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-[#00FF87]/40 transition-all card-tilt flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#00FF87]/20 to-[#00E5FF]/20 border border-[#00FF87]/40 flex items-center justify-center text-[#00FF87] font-mono text-xl font-bold shrink-0">
                  {stepItem.step}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-[#00E5FF]" />
                    <h3 className="text-xl font-bold text-white">{stepItem.title}</h3>
                  </div>
                  <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                    {stepItem.desc}
                  </p>
                </div>
              </div>

              <div className="bg-[#0B0F17] p-4 rounded-xl border border-white/10 space-y-1.5 w-full md:w-72 shrink-0">
                <div className="text-[10px] font-mono text-[#00FF87] uppercase tracking-wider font-bold">
                  Key Deliverables:
                </div>
                {stepItem.deliverables.map((del, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF87]" /> {del}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-panel p-10 rounded-2xl border border-[#00FF87]/30 space-y-6">
          <h2 className="text-3xl font-extrabold text-white">Ready to Start Sprint 1?</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Book a discovery call with our Engineering Delivery Leads to define your project timeline and milestones.
          </p>
          <button
            onClick={() => navigate('book-consultation')}
            className="btn-primary px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" /> Book Sprint Discovery
          </button>
        </div>
      </section>
    </div>
  );
}
