import React, { useState } from 'react';
import { EXECUTIVE_TEAM, COMPANY_STATS } from '../data/companyData';
import {
  Building2,
  ShieldCheck,
  Award,
  Globe2,
  Users,
  Target,
  Eye,
  Heart,
  Linkedin,
  MapPin,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export function AboutPage({ navigate }) {
  const [selectedBio, setSelectedBio] = useState(null);

  const TIMELINE_EVENTS = [
    { year: '2014', title: 'Founded in Silicon Valley', desc: 'NODEXA was launched with a vision to revolutionize enterprise software engineering.' },
    { year: '2017', title: 'Expanded to Europe & UK', desc: 'Opened London innovation hub serving European banking and healthcare clients.' },
    { year: '2020', title: 'AI & Cloud Infrastructure Division', desc: 'Launched dedicated Autonomous AI Agents and Multi-Cloud Kubernetes practice.' },
    { year: '2023', title: '100+ Enterprise Milestone', desc: 'Crossed $100M in delivered project value for Fortune 500 companies and tech unicorns.' },
    { year: '2026', title: 'Global AI Engineering Leader', desc: 'Over 250+ full-time senior engineers across 10 global office hubs.' }
  ];

  return (
    <div className="pt-28 pb-24 space-y-24">
      {/* HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Building2 className="w-4 h-4" /> ABOUT NODEXA ENTERPRISE
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Engineered For Enterprise Scale & <br className="hidden sm:inline" />
          <span className="neon-text">Digital Leadership</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          We are a global software engineering, AI solutions, and digital transformation consultancy. We partner with visionary leaders to architect high-concurrency cloud systems, modern web platforms, and automated intelligence.
        </p>
      </section>

      {/* MISSION, VISION & CORE VALUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#00FF87]/20 border border-[#00FF87]/40 flex items-center justify-center text-[#00FF87]">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Our Mission</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            To accelerate digital evolution by delivering zero-defect, high-aesthetic software products that drive measurable business outcomes for our clients.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#00E5FF]/20 border border-[#00E5FF]/40 flex items-center justify-center text-[#00E5FF]">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Our Vision</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            To set the global benchmark for modern software development, combining AI innovation, institutional security, and world-class UX design.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Core Values</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Engineering excellence, absolute integrity, radical transparency, continuous learning, and client-first partnership.
          </p>
        </div>
      </section>

      {/* EXECUTIVE LEADERSHIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <div className="text-xs font-mono text-[#00FF87] uppercase tracking-widest">
            Executive Board
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Leadership Team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXECUTIVE_TEAM.map((exec, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-[#00FF87]/40 transition-all card-tilt group"
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={exec.image}
                  alt={exec.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">{exec.name}</h3>
                  <a
                    href={exec.linkedIn}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-[#00FF87]/20 text-slate-300 hover:text-[#00FF87]"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
                <div className="text-xs font-mono text-[#00FF87]">{exec.role}</div>
                <p className="text-slate-400 text-xs leading-relaxed">{exec.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPANY TIMELINE */}
      <section className="py-16 bg-[#0B0F17]/60 border-y border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <div className="text-xs font-mono text-[#00E5FF] uppercase tracking-widest">
              Journey of Growth
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Company Milestones (2014 - 2026)
            </h2>
          </div>

          <div className="space-y-6 relative border-l-2 border-[#00FF87]/30 ml-4 sm:ml-32 pl-6 sm:pl-10">
            {TIMELINE_EVENTS.map((event, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] sm:-left-[47px] top-1 w-6 h-6 rounded-full bg-[#05070A] border-2 border-[#00FF87] flex items-center justify-center text-[#00FF87]">
                  <div className="w-2 h-2 rounded-full bg-[#00FF87]" />
                </div>
                <div className="glass-panel p-6 rounded-xl border border-white/10 hover:border-[#00FF87]/40 transition-colors">
                  <span className="text-xs font-mono font-bold text-[#00FF87] bg-[#00FF87]/10 px-2.5 py-1 rounded">
                    {event.year}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-2">{event.title}</h4>
                  <p className="text-slate-400 text-xs mt-1">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY & COMPLIANCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <h2 className="text-3xl font-bold text-white">Security & Corporate Governance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-xl border border-white/10 text-center space-y-2">
            <ShieldCheck className="w-8 h-8 text-[#00FF87] mx-auto" />
            <h4 className="text-white font-bold text-sm">SOC 2 Type II Certified</h4>
            <p className="text-slate-400 text-xs">Annual independent security controls audit.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl border border-white/10 text-center space-y-2">
            <Award className="w-8 h-8 text-[#00E5FF] mx-auto" />
            <h4 className="text-white font-bold text-sm">ISO 27001 Certified</h4>
            <p className="text-slate-400 text-xs">International information security management.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl border border-white/10 text-center space-y-2">
            <Globe2 className="w-8 h-8 text-purple-400 mx-auto" />
            <h4 className="text-white font-bold text-sm">GDPR & HIPAA Compliant</h4>
            <p className="text-slate-400 text-xs">Strict medical and personal data handling protocols.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl border border-white/10 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-yellow-400 mx-auto" />
            <h4 className="text-white font-bold text-sm">100% IP Transfer</h4>
            <p className="text-slate-400 text-xs">Full source code & asset ownership granted to clients.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-panel p-10 rounded-2xl border border-[#00FF87]/30 space-y-6">
          <h2 className="text-3xl font-extrabold text-white">Partner With NODEXA</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Let us help you build your next mission-critical web application, AI platform, or enterprise software system.
          </p>
          <button
            onClick={() => navigate('book-consultation')}
            className="btn-primary px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" /> Book Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
