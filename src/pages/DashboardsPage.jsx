import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  CheckCircle2,
  Clock,
  Download,
  Plus,
  Search,
  MessageSquare,
  Shield,
  Layers,
  Terminal,
  Activity,
  DollarSign
} from 'lucide-react';

export function DashboardsPage() {
  const [activeTab, setActiveTab] = useState('client');

  const CLIENT_PROJECTS = [
    { name: 'FinVault Neobanking Core', status: 'In Sprint 4 of 6', progress: 70, nextMilestone: 'Aug 10 - WebSockets Ledger', lead: 'Dr. Sarah Lin' },
    { name: 'HealthPulse Telemedicine App', status: 'QA Automated Testing', progress: 90, nextMilestone: 'Aug 04 - HIPAA Audit', lead: 'Alexander Thorne' }
  ];

  const APPLICANTS_DB = [
    { name: 'Alex Morgan', role: 'Senior Full Stack Engineer', exp: '5 Yrs', code: 'NDX-APP-918234', status: 'Shortlisted for Interview' },
    { name: 'Elena Rostova', role: 'Lead UI/UX Designer', exp: '7 Yrs', code: 'NDX-APP-482910', status: 'Portfolio Under Review' }
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* HEADER */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <LayoutDashboard className="w-4 h-4" /> INTEGRATED ENTERPRISE PORTALS
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Client Portal, Employee Hub & <span className="neon-text">Admin CRM</span>
        </h1>
        <p className="text-xs text-slate-400">
          Switch between real-time portal views to monitor sprint velocity, candidate ATS pipelines, and project telemetry.
        </p>
      </div>

      {/* PORTAL SWITCHER TABS */}
      <div className="flex justify-center gap-2 font-mono text-xs max-w-xl mx-auto glass-panel p-2 rounded-2xl border border-white/10">
        <button
          onClick={() => setActiveTab('client')}
          className={`flex-1 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'client'
              ? 'bg-[#00FF87] text-[#05070A] shadow-md shadow-[#00FF87]/20'
              : 'text-slate-300 hover:bg-white/5'
          }`}
        >
          <Briefcase className="w-4 h-4" /> Client Portal
        </button>
        <button
          onClick={() => setActiveTab('employee')}
          className={`flex-1 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'employee'
              ? 'bg-[#00E5FF] text-[#05070A] shadow-md shadow-[#00E5FF]/20'
              : 'text-slate-300 hover:bg-white/5'
          }`}
        >
          <Users className="w-4 h-4" /> Employee Portal
        </button>
        <button
          onClick={() => setActiveTab('admin')}
          className={`flex-1 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'admin'
              ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
              : 'text-slate-300 hover:bg-white/5'
          }`}
        >
          <Shield className="w-4 h-4" /> Admin CRM
        </button>
      </div>

      {/* VIEW 1: CLIENT PORTAL */}
      {activeTab === 'client' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-slate-400 text-xs font-mono uppercase">Active Client Project</span>
              <div className="text-2xl font-bold text-white">FinVault Neobanking</div>
              <span className="text-xs text-[#00FF87] font-mono">Sprint 4/6 In Progress</span>
            </div>
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-slate-400 text-xs font-mono uppercase">Unpaid Invoices</span>
              <div className="text-2xl font-bold text-[#00E5FF]">$0.00 USD</div>
              <span className="text-xs text-slate-400 font-mono">All milestone invoices paid</span>
            </div>
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-slate-400 text-xs font-mono uppercase">Next Engineering Review</span>
              <div className="text-xl font-bold text-white">Aug 02, 2026 @ 10:00 AM</div>
              <span className="text-xs text-purple-400 font-mono">Google Meet Sync</span>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-3">
              Sprint Milestone Velocity
            </h3>
            <div className="space-y-6">
              {CLIENT_PROJECTS.map((proj, idx) => (
                <div key={idx} className="space-y-2 bg-[#0B0F17] p-6 rounded-2xl border border-white/10">
                  <div className="flex items-center justify-between text-sm font-bold text-white">
                    <span>{proj.name}</span>
                    <span className="text-[#00FF87] font-mono">{proj.progress}% Complete</span>
                  </div>
                  <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#00FF87] to-[#00E5FF] rounded-full"
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-1">
                    <span>Status: {proj.status}</span>
                    <span>Next Milestone: {proj.nextMilestone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: EMPLOYEE PORTAL */}
      {activeTab === 'employee' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-slate-400 text-xs font-mono uppercase">Assigned Sprint Tasks</span>
              <div className="text-2xl font-bold text-white">5 Open Tickets</div>
              <span className="text-xs text-[#00E5FF] font-mono">2 High Priority</span>
            </div>
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-slate-400 text-xs font-mono uppercase">Monthly PTO Balance</span>
              <div className="text-2xl font-bold text-[#00FF87]">18 Days Remaining</div>
              <span className="text-xs text-slate-400 font-mono">Unlimited Flexible Policy</span>
            </div>
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-slate-400 text-xs font-mono uppercase">Performance Rating</span>
              <div className="text-2xl font-bold text-purple-400">4.9 / 5.0 Exceeds</div>
              <span className="text-xs text-slate-400 font-mono">Senior Engineer Tier</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: ADMIN CRM & APPLICANT DB */}
      {activeTab === 'admin' && (
        <div className="space-y-8">
          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-3 flex items-center justify-between">
              <span>ATS Candidate Application Pipeline</span>
              <span className="text-xs font-mono text-[#00FF87]">Total Candidates: {APPLICANTS_DB.length}</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="border-b border-white/10 font-mono text-slate-400 uppercase">
                  <tr>
                    <th className="py-3 px-4">Tracking Code</th>
                    <th className="py-3 px-4">Candidate Name</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Experience</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {APPLICANTS_DB.map((app, idx) => (
                    <tr key={idx} className="hover:bg-white/5">
                      <td className="py-3.5 px-4 font-mono text-[#00FF87]">{app.code}</td>
                      <td className="py-3.5 px-4 font-bold text-white">{app.name}</td>
                      <td className="py-3.5 px-4">{app.role}</td>
                      <td className="py-3.5 px-4 font-mono">{app.exp}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
