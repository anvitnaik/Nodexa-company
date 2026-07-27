import React, { useState } from 'react';
import { JOB_OPENINGS } from '../data/companyData';
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Heart,
  Globe,
  Award,
  Users
} from 'lucide-react';

export function CareersPage({ navigate, onApplyJob }) {
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [activeJobModal, setActiveJobModal] = useState(null);

  const departments = ['All', 'Engineering', 'AI & Data', 'UI UX Design', 'Cloud & DevOps'];

  const filteredJobs = JOB_OPENINGS.filter((job) =>
    selectedDepartment === 'All' || job.department === selectedDepartment
  );

  return (
    <div className="pt-28 pb-24 space-y-24">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Briefcase className="w-4 h-4" /> WE ARE HIRING WORLD-CLASS TALENT
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Build Mission-Critical Software With <br className="hidden sm:inline" />
          <span className="neon-text">Global Industry Leaders</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Join a team of senior engineers, AI architects, and UI design pioneers. We offer competitive USD compensation, 100% remote flexibility, equity options, and continuous learning stipends.
        </p>
      </section>

      {/* LIFE AT COMPANY & BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
          <Globe className="w-8 h-8 text-[#00FF87]" />
          <h3 className="text-lg font-bold text-white">100% Remote First</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            Work from anywhere globally with hardware setup stipends and flexible hours.
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
          <DollarSign className="w-8 h-8 text-[#00E5FF]" />
          <h3 className="text-lg font-bold text-white">Top 5% USD Pay</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            Market-leading salaries, annual performance bonuses, and equity stock options.
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
          <Award className="w-8 h-8 text-purple-400" />
          <h3 className="text-lg font-bold text-white">$3,000 Learning Budget</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            Annual stipend for AWS/AI certifications, tech conferences, and books.
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
          <Heart className="w-8 h-8 text-pink-400" />
          <h3 className="text-lg font-bold text-white">Health & PTO</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            Full family medical coverage, mental health days, and unlimited paid leave.
          </p>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-white">Open Engineering Positions</h2>
            <p className="text-xs text-slate-400 mt-1">Select a role to inspect detailed requirements and apply.</p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-2">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap font-mono transition-colors ${
                  selectedDepartment === dept
                    ? 'bg-[#00FF87] text-[#05070A] font-bold shadow-md shadow-[#00FF87]/20'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#00FF87]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
                    {job.title}
                  </h3>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/30">
                    {job.type}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#00FF87]" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#00E5FF]" /> {job.experience}
                  </span>
                  <span className="text-[#00FF87] font-semibold">{job.salaryRange}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <button
                  onClick={() => setActiveJobModal(job)}
                  className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold"
                >
                  View Requirements
                </button>
                <button
                  onClick={() => onApplyJob(job)}
                  className="btn-primary px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                >
                  Apply Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* JOB DETAIL MODAL */}
      {activeJobModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="glass-panel w-full max-w-3xl rounded-2xl border border-[#00FF87]/40 p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono text-[#00FF87] uppercase tracking-wider">
                  {activeJobModal.department} Role
                </span>
                <h3 className="text-2xl font-bold text-white">{activeJobModal.title}</h3>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  {activeJobModal.location} • {activeJobModal.salaryRange}
                </div>
              </div>
              <button
                onClick={() => setActiveJobModal(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 text-sm text-slate-300">
              <p className="leading-relaxed">{activeJobModal.description}</p>

              <div className="space-y-2">
                <h4 className="font-bold text-white text-base">Key Responsibilities</h4>
                <ul className="space-y-1.5">
                  {activeJobModal.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF87] mt-0.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-[#00E5FF] text-base">Requirements & Skills</h4>
                <ul className="space-y-1.5">
                  {activeJobModal.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF] mt-0.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs font-mono text-slate-400">
                  Deadline: {activeJobModal.deadline}
                </span>
                <button
                  onClick={() => {
                    const jobToApply = activeJobModal;
                    setActiveJobModal(null);
                    onApplyJob(jobToApply);
                  }}
                  className="btn-primary px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  Proceed to Application Form <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
