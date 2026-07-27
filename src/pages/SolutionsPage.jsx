import React from 'react';
import {
  Building2,
  Rocket,
  ShieldCheck,
  HeartPulse,
  Truck,
  Building,
  ShoppingBag,
  Cpu,
  Car,
  CheckCircle2,
  ArrowRight,
  Calendar
} from 'lucide-react';

export function SolutionsPage({ navigate }) {
  const ENTERPRISE_TIERS = [
    {
      title: 'Startup Launchpad',
      desc: 'Rapid MVP engineering, high-converting landing architecture, and cloud deployment in under 30 days.',
      icon: Rocket,
      benefits: ['Fast turnarounds (3-4 weeks)', 'Investor-ready pitch demos', 'Scalable React/Next setup']
    },
    {
      title: 'SME Digitalization',
      desc: 'Modernizing legacy workflows into cloud-native web portals, automated CRMs, and customer apps.',
      icon: Building,
      benefits: ['Process automation', 'Legacy database migration', 'Custom API integration']
    },
    {
      title: 'Enterprise Transformation',
      desc: 'High-throughput microservices, multi-region cloud security, SOC2 compliance, and dedicated engineering pods.',
      icon: Building2,
      benefits: ['99.99% uptime SLA', 'Dedicated Senior Pods', 'Enterprise Security & Audit']
    },
    {
      title: 'Public Sector & Government',
      desc: 'Accessible, WCAG AAA compliant, zero-trust secure platforms built for civic scale.',
      icon: ShieldCheck,
      benefits: ['GDPR & FedRAMP compliance', 'High accessibility', 'Multi-layer encryption']
    }
  ];

  const INDUSTRY_SUITES = [
    { name: 'FinTech & Neobanking', desc: 'PCI-DSS, SOC2 neobanking dashboards, algorithmic trading widgets, and real-time ledger engines.', icon: Cpu },
    { name: 'Healthcare & Telemedicine', desc: 'HIPAA-certified electronic health record (EHR) systems, AI diagnostic triage, and doctor video portals.', icon: HeartPulse },
    { name: 'Logistics & Fleet Telematics', desc: 'Real-time GPS IoT tracking, automated dispatch routing, and warehouse inventory ERPs.', icon: Truck },
    { name: 'Real Estate & PropTech', desc: 'WebGL 3D property walkthroughs, automated tenant screening, and digital lease workflows.', icon: Building },
    { name: 'Retail & Global E-Commerce', desc: 'Headless Shopify/Next.js storefronts, multi-currency checkout, and AI recommendation engines.', icon: ShoppingBag },
    { name: 'Automotive & Manufacturing', desc: 'IoT assembly telematics, supply chain analytics, and predictive equipment maintenance.', icon: Car }
  ];

  return (
    <div className="pt-28 pb-24 space-y-24">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Building2 className="w-4 h-4" /> TAILORED INDUSTRY SOLUTIONS
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Domain-Specific Software Architectures <br className="hidden sm:inline" />
          <span className="neon-text">Engineered For Growth</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Whether you are a Series-A startup launching an MVP or a Fortune 500 enterprise modernizing core systems, NODEXA delivers battle-tested software suites.
        </p>
      </section>

      {/* BY ORGANIZATION TIER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <h2 className="text-3xl font-extrabold text-white text-center">Solutions By Organization Size</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENTERPRISE_TIERS.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#00FF87]/40 transition-all card-tilt space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/30 flex items-center justify-center text-[#00FF87]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{tier.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{tier.desc}</p>
                  <div className="space-y-1.5 pt-2">
                    {tier.benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF87]" /> {b}
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate('book-consultation')}
                  className="w-full btn-secondary py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 mt-4"
                >
                  Explore Solution <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* INDUSTRY VERTICAL SUITES */}
      <section className="py-16 bg-[#0B0F17]/60 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <div className="text-xs font-mono text-[#00E5FF] uppercase tracking-widest">
              Industry Verticals
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Specialized Industry Platforms
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRY_SUITES.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-[#00E5FF]/40 transition-all card-tilt space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{ind.name}</h3>
                  <p className="text-slate-300 text-xs leading-relaxed">{ind.desc}</p>
                  <button
                    onClick={() => navigate('portfolio')}
                    className="text-xs font-mono text-[#00E5FF] hover:underline inline-flex items-center gap-1 pt-2"
                  >
                    View Related Case Studies <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-panel p-10 rounded-2xl border border-[#00FF87]/30 space-y-6">
          <h2 className="text-3xl font-extrabold text-white">Need a Custom Enterprise Solution?</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Our principal solutions architects will evaluate your technical requirements and construct a tailored project blueprint.
          </p>
          <button
            onClick={() => navigate('book-consultation')}
            className="btn-primary px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" /> Book Solution Discovery Session
          </button>
        </div>
      </section>
    </div>
  );
}
