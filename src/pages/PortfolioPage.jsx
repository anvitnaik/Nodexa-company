import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/companyData';
import {
  Briefcase,
  ExternalLink,
  Github,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Search
} from 'lucide-react';

export function PortfolioPage({ navigate }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filters = ['All', 'React', 'Next', 'AI', 'Healthcare', 'Enterprise', 'Finance'];

  const filteredProjects = PORTFOLIO_DATA.filter((project) => {
    if (selectedFilter === 'All') return true;
    return (
      project.category.toLowerCase().includes(selectedFilter.toLowerCase()) ||
      project.industry.toLowerCase().includes(selectedFilter.toLowerCase()) ||
      project.techStack.some((t) => t.toLowerCase().includes(selectedFilter.toLowerCase()))
    );
  });

  return (
    <div className="pt-28 pb-24 space-y-16">
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Briefcase className="w-4 h-4" /> CLIENT PORTFOLIO & CASE STUDIES
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Proven Engineering Accomplishments <br className="hidden sm:inline" />
          <span className="neon-text">Across High-Stakes Domains</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Explore real-world software products built for neobanks, hospital networks, global logistics fleets, and commercial real estate portals.
        </p>
      </section>

      {/* FILTER PILLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 flex-wrap glass-panel p-3 rounded-2xl border border-white/10 max-w-2xl mx-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-colors ${
                selectedFilter === filter
                  ? 'bg-[#00FF87] text-[#05070A] font-bold shadow-md shadow-[#00FF87]/20'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* PORTFOLIO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-[#00FF87]/40 transition-all card-tilt cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/40 to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#05070A]/80 border border-[#00FF87]/40 text-xs font-mono text-[#00FF87]">
                    {project.industry}
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-white">
                    {project.duration}
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Results preview */}
                  <div className="space-y-1.5 pt-2">
                    {project.results.map((res, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-mono text-[#00FF87]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {res}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 pt-0 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold text-white group-hover:text-[#00FF87] inline-flex items-center gap-1">
                  Full Case Study <ArrowRight className="w-3.5 h-3.5 text-[#00FF87]" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CASE STUDY MODAL */}
      {activeProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="glass-panel w-full max-w-3xl rounded-2xl border border-[#00FF87]/40 p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono text-[#00FF87] uppercase tracking-wider">
                  {activeProject.industry} Case Study
                </span>
                <h3 className="text-2xl font-bold text-white">{activeProject.title}</h3>
                <span className="text-xs text-slate-400 font-mono">Client: {activeProject.client}</span>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 text-sm text-slate-300">
              <div className="rounded-xl overflow-hidden h-56">
                <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-white text-base">The Challenge</h4>
                <p className="leading-relaxed text-slate-400">{activeProject.challenges}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-[#00FF87] text-base">Engineering Solution</h4>
                <p className="leading-relaxed text-slate-300">{activeProject.solution}</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h4 className="font-mono text-xs text-[#00E5FF] uppercase font-bold">Quantified Business Impact</h4>
                {activeProject.results.map((r, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-mono text-white">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF87]" /> {r}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center space-x-3">
                  {activeProject.liveDemoUrl && (
                    <a
                      href={activeProject.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary px-4 py-2 rounded-lg text-xs flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-white flex items-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5 text-[#00FF87]" /> GitHub Repo
                    </a>
                  )}
                </div>
                <button
                  onClick={() => {
                    setActiveProject(null);
                    navigate('book-consultation');
                  }}
                  className="btn-secondary px-4 py-2 rounded-lg text-xs"
                >
                  Build Similar Solution
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
