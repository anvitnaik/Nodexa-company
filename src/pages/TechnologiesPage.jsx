import React, { useState } from 'react';
import { TECH_CATEGORIES } from '../data/companyData';
import { Code2, Cpu, Database, Cloud, Sparkles, CheckCircle2, Terminal } from 'lucide-react';

export function TechnologiesPage({ navigate }) {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="pt-28 pb-24 space-y-20">
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Code2 className="w-4 h-4" /> ENTERPRISE TECH STACK MATRIX
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Modern Frameworks & High-Performance <br className="hidden sm:inline" />
          <span className="neon-text">Engineering Tools</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          We maintain zero-legacy standards, utilizing reactive frontend libraries, async backend microservices, vector AI databases, and automated multi-cloud orchestration.
        </p>
      </section>

      {/* INTERACTIVE TECH EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Category Switcher Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap glass-panel p-3 rounded-2xl border border-white/10 max-w-3xl mx-auto">
          {TECH_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                activeCategory === idx
                  ? 'bg-gradient-to-r from-[#00FF87] to-[#00E5FF] text-[#05070A] font-bold shadow-lg shadow-[#00FF87]/20'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Selected Category Content */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00FF87]/30 space-y-8 shadow-2xl">
          <div className="space-y-2 border-b border-white/10 pb-6">
            <h2 className="text-3xl font-bold text-white">
              {TECH_CATEGORIES[activeCategory].category}
            </h2>
            <p className="text-slate-400 text-sm">
              {TECH_CATEGORIES[activeCategory].description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECH_CATEGORIES[activeCategory].items.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-[#00FF87]/40 transition-colors space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#00FF87] group-hover:scale-110 transition-transform">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/30">
                    {item.level}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#00FF87] transition-colors">
                  {item.name}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH COMPLIANCE CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-panel p-10 rounded-2xl border border-white/10 space-y-6">
          <h2 className="text-2xl font-bold text-white">Have a Specific Custom Stack Requirement?</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Our Senior Architects adapt to your organization’s existing tech stack and infrastructure policies seamlessly.
          </p>
          <button
            onClick={() => navigate('book-consultation')}
            className="btn-primary px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            Consult Infrastructure Engineer
          </button>
        </div>
      </section>
    </div>
  );
}
