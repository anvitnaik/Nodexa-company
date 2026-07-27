import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/companyData';
import {
  Sparkles,
  Search,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Bot,
  Cloud,
  Smartphone,
  Palette,
  Building2,
  Calendar,
  DollarSign
} from 'lucide-react';

export function ServicesPage({ navigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  const categories = ['All', 'Web & Core', 'AI & Data', 'Infrastructure', 'Mobile', 'Design', 'Enterprise', 'Growth & Support'];

  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-28 pb-24 space-y-16">
      {/* HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Sparkles className="w-4 h-4" /> ENTERPRISE SERVICES CATALOG
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Comprehensive Software Engineering & <br className="hidden sm:inline" />
          <span className="neon-text">Digital Transformation Services</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          From custom website development to autonomous AI agents, enterprise ERPs, cloud DevOps, and 24/7 Annual Maintenance Contracts (AMC).
        </p>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-white/10">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#00FF87] text-[#05070A] shadow-md shadow-[#00FF87]/20 font-bold'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="w-full bg-[#0B0F17] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87]"
            />
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-[#00FF87]/40 transition-all card-tilt flex flex-col justify-between group space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#00FF87]/20 to-[#00E5FF]/20 border border-[#00FF87]/30 flex items-center justify-center text-[#00FF87]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {service.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.fullDesc}
                </p>

                {/* Key Benefits */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono text-[#00FF87] uppercase tracking-wider font-semibold">
                    Key Outcomes:
                  </div>
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF87] mt-0.5 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {service.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-slate-500 font-mono block">Starting From</span>
                  <span className="text-lg font-bold font-mono text-[#00E5FF]">{service.startingPrice}</span>
                </div>
                <button
                  onClick={() => setSelectedService(service)}
                  className="btn-primary px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                >
                  Inquire Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE DETAIL MODAL */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-2xl rounded-2xl border border-[#00FF87]/40 p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono text-[#00FF87] uppercase tracking-wider">
                  {selectedService.category}
                </span>
                <h3 className="text-2xl font-bold text-white">{selectedService.title}</h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-300">
              <p className="leading-relaxed">{selectedService.fullDesc}</p>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="font-mono text-xs text-[#00FF87] uppercase font-bold">
                  Included Capabilities & SLA:
                </div>
                {selectedService.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF87]" /> {b}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-mono text-slate-400">
                  Starting Investment: <strong className="text-white text-base">{selectedService.startingPrice}</strong>
                </span>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    navigate('book-consultation');
                  }}
                  className="btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" /> Book Strategy Call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
