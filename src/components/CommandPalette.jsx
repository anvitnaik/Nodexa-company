import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, Sparkles, Briefcase, Code, FileText, Globe } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_DATA, JOB_OPENINGS } from '../data/companyData';

export function CommandPalette({ isOpen, onClose, navigate }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredServices = SERVICES_DATA.filter((s) =>
    s.title.toLowerCase().includes(query.toLowerCase()) ||
    s.shortDesc.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPortfolio = PORTFOLIO_DATA.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.industry.toLowerCase().includes(query.toLowerCase())
  );

  const filteredJobs = JOB_OPENINGS.filter((j) =>
    j.title.toLowerCase().includes(query.toLowerCase()) ||
    j.department.toLowerCase().includes(query.toLowerCase())
  );

  const pages = [
    { label: 'Home Page', route: 'home' },
    { label: 'About Us & Leadership', route: 'about' },
    { label: 'All Services Catalog', route: 'services' },
    { label: 'Industry Solutions', route: 'solutions' },
    { label: 'Portfolio & Case Studies', route: 'portfolio' },
    { label: 'Technology Matrix', route: 'technologies' },
    { label: 'Development Process', route: 'process' },
    { label: 'Pricing & Packages', route: 'pricing' },
    { label: 'Careers & Hiring Portal', route: 'careers' },
    { label: 'Book Free Consultation', route: 'book-consultation' },
    { label: 'Contact Us & Offices', route: 'contact' },
    { label: 'Client & Employee Portals', route: 'dashboards' },
    { label: 'Support & Knowledge Base', route: 'support' }
  ].filter((p) => p.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-[#05070A]/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-2xl border border-[#00FF87]/30 shadow-2xl overflow-hidden">
        {/* Search Header */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-[#0B0F17]">
          <Search className="w-5 h-5 text-[#00FF87]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, page, service, or job title..."
            className="w-full bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4 font-sans text-sm">
          {/* Quick Pages */}
          {pages.length > 0 && (
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                Main Pages
              </div>
              <div className="grid grid-cols-2 gap-2">
                {pages.map((p) => (
                  <button
                    key={p.route}
                    onClick={() => {
                      navigate(p.route);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 hover:bg-[#00FF87]/15 hover:text-[#00FF87] text-slate-200 transition-colors text-left"
                  >
                    <span>{p.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Services Matches */}
          {filteredServices.length > 0 && (
            <div>
              <div className="text-[11px] font-mono text-[#00FF87] uppercase tracking-wider mb-2">
                Services & Capabilities ({filteredServices.length})
              </div>
              <div className="space-y-1.5">
                {filteredServices.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => {
                      navigate('services');
                      onClose();
                    }}
                    className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#00FF87]" />
                      <span className="text-white font-medium group-hover:text-[#00FF87]">
                        {s.title}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-[#00E5FF]">From {s.startingPrice}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Careers Matches */}
          {filteredJobs.length > 0 && (
            <div>
              <div className="text-[11px] font-mono text-[#00E5FF] uppercase tracking-wider mb-2">
                Open Career Roles ({filteredJobs.length})
              </div>
              <div className="space-y-1.5">
                {filteredJobs.map((j) => (
                  <div
                    key={j.id}
                    onClick={() => {
                      navigate('careers');
                      onClose();
                    }}
                    className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-[#00E5FF]" />
                      <span className="text-white font-medium group-hover:text-[#00E5FF]">
                        {j.title}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">{j.location}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-white/10 bg-[#0B0F17] flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Press ESC to exit</span>
          <span className="text-[#00FF87]">NODEXA Quick Navigator</span>
        </div>
      </div>
    </div>
  );
}
