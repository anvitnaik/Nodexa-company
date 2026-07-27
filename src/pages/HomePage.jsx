import React, { useState } from 'react';
import { ThreeCanvas } from '../components/ThreeCanvas';
import {
  SERVICES_DATA,
  PORTFOLIO_DATA,
  COMPANY_STATS,
  CLIENT_LOGOS,
  FREQUENTLY_ASKED_QUESTIONS,
  TECH_CATEGORIES
} from '../data/companyData';
import {
  Calendar,
  ArrowRight,
  Play,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Sparkles,
  Bot,
  Globe,
  Code2,
  Cpu,
  Layers,
  Star,
  Building2,
  Award,
  ChevronRight,
  HelpCircle,
  Clock,
  ChevronDown
} from 'lucide-react';

export function HomePage({ navigate }) {
  const [activeFaq, setActiveFaq] = useState(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <ThreeCanvas />

        {/* Hero Overlay Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 backdrop-blur-md shadow-lg shadow-[#00FF87]/10 animate-pulse-glow">
            <Sparkles className="w-4 h-4 text-[#00FF87]" />
            <span className="text-xs font-mono tracking-wider text-slate-200 uppercase font-semibold">
              Next-Gen Software Engineering & AI Agency
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Transforming Ideas Into <br className="hidden sm:inline" />
            <span className="neon-text-glow">Digital Excellence</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Helping businesses build scalable websites, reactive software platforms, autonomous AI solutions, and enterprise digital products that dominate markets.
          </p>

          {/* Hero Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => navigate('book-consultation')}
              className="btn-primary px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-[#00FF87]/25"
            >
              <Calendar className="w-4 h-4" />
              Book Free Consultation
            </button>
            <button
              onClick={() => navigate('portfolio')}
              className="btn-secondary px-8 py-4 rounded-xl text-sm font-semibold flex items-center gap-2"
            >
              View Portfolio
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDemoModalOpen(true)}
              className="px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-sm font-medium flex items-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 text-[#00E5FF] fill-[#00E5FF]" />
              Watch Demo (2 Min)
            </button>
          </div>

          {/* Trust Badges / Stats Bar */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {COMPANY_STATS.map((stat, idx) => (
              <div
                key={idx}
                className="glass-panel p-4 rounded-xl text-center border border-white/5 hover:border-[#00FF87]/30 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono neon-text">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCROLLING LOGO MARQUEE */}
      <section className="py-10 border-y border-white/10 bg-[#0B0F17]/80 backdrop-blur-md overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
            Trusted By Global Enterprises & High-Growth Startups
          </span>
        </div>
        <div className="flex space-x-12 animate-marquee whitespace-nowrap">
          {CLIENT_LOGOS.concat(CLIENT_LOGOS).map((logo, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2 text-slate-400 font-mono text-sm font-semibold px-4 py-2 rounded-lg bg-white/5 border border-white/5"
            >
              <Building2 className="w-4 h-4 text-[#00FF87]" />
              {logo}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-mono text-[#00FF87] uppercase tracking-widest">
            Core Engineering Services
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            End-to-End Digital Capability Suite
          </h2>
          <p className="text-slate-400 text-base">
            From modern responsive web applications to enterprise AI integration, we deliver production-ready software systems built for scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.slice(0, 8).map((service) => (
            <div
              key={service.id}
              onClick={() => navigate('services')}
              className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#00FF87]/40 transition-all card-tilt cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00FF87]/20 to-[#00E5FF]/20 border border-[#00FF87]/30 flex items-center justify-center text-[#00FF87] group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {service.shortDesc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {service.technologies.slice(0, 3).map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#00E5FF] font-semibold">
                  From {service.startingPrice}
                </span>
                <span className="text-xs text-white font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  Details <ChevronRight className="w-3.5 h-3.5 text-[#00FF87]" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => navigate('services')}
            className="btn-secondary px-8 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
          >
            Explore All Services & Packages <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* FEATURED PORTFOLIO & CASE STUDIES */}
      <section className="py-24 bg-[#0B0F17]/60 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="text-xs font-mono text-[#00E5FF] uppercase tracking-widest">
                Proven Track Record
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                Featured Case Studies
              </h2>
              <p className="text-slate-400 text-base">
                Real engineering outcomes delivered for high-stakes neobanks, healthcare providers, and global logistics networks.
              </p>
            </div>
            <button
              onClick={() => navigate('portfolio')}
              className="btn-secondary px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2"
            >
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PORTFOLIO_DATA.slice(0, 2).map((project) => (
              <div
                key={project.id}
                onClick={() => navigate('portfolio')}
                className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-[#00FF87]/40 transition-all cursor-pointer group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/50 to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#05070A]/80 border border-[#00FF87]/40 text-xs font-mono text-[#00FF87]">
                    {project.industry}
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                    {project.results.map((res, i) => (
                      <div key={i} className="text-center">
                        <div className="text-xs font-mono text-[#00FF87] font-semibold">
                          {res}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-mono text-[#00FF87] uppercase tracking-widest">
            Institutional Standard
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Why Fortune 500s Choose NODEXA
          </h2>
          <p className="text-slate-400 text-base">
            We blend senior engineering caliber with rapid startup speed, transparent reporting, and zero technical compromise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#00FF87]/15 border border-[#00FF87]/30 flex items-center justify-center text-[#00FF87]">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">100% Senior Engineering</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              No junior devs learning on your budget. Your project is led exclusively by Senior Architects with 8+ years of hands-on expertise.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">SOC2 & Enterprise Security</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Every codebase undergoes penetration audits, OWASP vulnerability scans, and strict data encryption protocols out-of-the-box.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Guaranteed SLA Uptime</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We provide continuous 24/7 AMC monitoring, rapid hotfix SLA response guarantees, and automated cloud infrastructure backups.
            </p>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 bg-[#0B0F17]/60 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <div className="text-xs font-mono text-[#00FF87] uppercase tracking-widest">
              Got Questions?
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FREQUENTLY_ASKED_QUESTIONS.map((faq, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-xl border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-white hover:text-[#00FF87]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#00FF87] transition-transform ${
                      activeFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL HIGH CONVERSION CTA */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-12 rounded-3xl border border-[#00FF87]/40 text-center relative overflow-hidden space-y-6 shadow-2xl">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#00FF87]/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#00E5FF]/15 rounded-full blur-3xl" />

          <span className="text-xs font-mono text-[#00FF87] uppercase tracking-widest inline-block font-semibold">
            Ready to Build Your Enterprise Platform?
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight max-w-3xl mx-auto">
            Transform Your Technical Vision Into Production Code Today
          </h2>
          <p className="text-slate-300 text-base max-w-xl mx-auto">
            Book a 30-minute free architectural consultation with our Principal Software Engineers and receive a custom technical roadmap.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('book-consultation')}
              className="btn-primary px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Free Consultation
            </button>
            <button
              onClick={() => navigate('contact')}
              className="btn-secondary px-8 py-4 rounded-xl text-sm font-semibold flex items-center gap-2"
            >
              Contact Engineering Team
            </button>
          </div>
        </div>
      </section>

      {/* DEMO MODAL VIDEO SIMULATOR */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-3xl rounded-2xl border border-[#00FF87]/40 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                <Play className="w-4 h-4 text-[#00FF87]" /> NODEXA Enterprise Capabilities Overview
              </h3>
              <button
                onClick={() => setDemoModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video bg-black/90 rounded-xl flex flex-col items-center justify-center border border-white/10 text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#00FF87]/20 border border-[#00FF87] flex items-center justify-center text-[#00FF87] animate-pulse">
                <Play className="w-8 h-8 fill-[#00FF87] ml-1" />
              </div>
              <div className="space-y-1">
                <div className="text-white font-bold text-lg">Interactive Showcase Reel</div>
                <p className="text-slate-400 text-xs max-w-md">
                  Demonstrating our React/Next.js frontend systems, AI Agent LLM integrations, SOC2 cloud infrastructure, and 99.99% uptime guarantees.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
