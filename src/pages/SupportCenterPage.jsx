import React, { useState } from 'react';
import {
  LifeBuoy,
  MessageSquare,
  Search,
  CheckCircle2,
  Send,
  AlertCircle,
  BookOpen,
  Headphones,
  Sparkles
} from 'lucide-react';

export function SupportCenterPage() {
  const [activeFaqCategory, setActiveFaqCategory] = useState('All');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const KB_ARTICLES = [
    { title: 'How to configured GitHub Actions SSH Keys for Deployment', category: 'DevOps' },
    { title: 'Understanding SOC2 Type II Audit Artifact Requirements', category: 'Security' },
    { title: 'Integrating WebSocket Live Feeds into Next.js App Router', category: 'Engineering' },
    { title: 'SLA Escalation Matrix & Emergency Phone Hotlines', category: 'Support' }
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* HEADER */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <LifeBuoy className="w-4 h-4" /> 24/7 TECHNICAL SUPPORT & KNOWLEDGE BASE
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Client Support Hub & <span className="neon-text">Knowledge Center</span>
        </h1>
        <p className="text-xs text-slate-400">
          Submit technical tickets, search developer guides, or speak directly to a live engineer.
        </p>
      </div>

      {/* KNOWLEDGE BASE SEARCH */}
      <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#00FF87]" /> Search Knowledge Base Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {KB_ARTICLES.map((art, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 hover:border-[#00FF87]/40 cursor-pointer transition-colors space-y-1"
            >
              <span className="text-[10px] font-mono text-[#00FF87]">{art.category}</span>
              <h4 className="text-sm font-bold text-white hover:underline">{art.title}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* SUBMIT TICKET FORM */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 space-y-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-3">
          Open Support Ticket
        </h2>

        {ticketSubmitted ? (
          <div className="p-8 rounded-2xl bg-[#0B0F17] border border-[#00FF87] text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#00FF87] mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-white">Ticket Submitted</h3>
            <p className="text-slate-300 text-xs">
              Ticket reference <strong className="text-[#00FF87]">NDX-TCK-9921</strong> created. Our SLA team will respond within 30 minutes.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setTicketSubmitted(true);
            }}
            className="space-y-4 text-xs"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-300 font-mono">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Elena Rostova"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-slate-300 font-mono">Work Email *</label>
                <input
                  type="email"
                  required
                  placeholder="elena@company.com"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-mono">Priority Severity Level</label>
              <select className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]">
                <option value="Sev-3">Sev-3: Low / Feature Inquiry</option>
                <option value="Sev-2">Sev-2: Medium / Minor Bug</option>
                <option value="Sev-1">Sev-1: High / Production Degradation</option>
                <option value="Sev-0">Sev-0: Critical Outage (15-Min SLA)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-mono">Issue Description *</label>
              <textarea
                rows={4}
                required
                placeholder="Describe error trace or issue..."
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Submit Support Ticket
            </button>
          </form>
        )}
      </div>

      {/* FLOATING LIVE CHAT SIMULATOR */}
      <div className="fixed bottom-6 right-6 z-50">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="btn-primary px-4 py-3 rounded-full text-xs flex items-center gap-2 shadow-2xl shadow-[#00FF87]/40 animate-pulse"
          >
            <Headphones className="w-4 h-4" /> Live Support Chat
          </button>
        ) : (
          <div className="glass-panel w-80 rounded-2xl border border-[#00FF87]/40 shadow-2xl overflow-hidden p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-white font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#00FF87]" /> NODEXA AI Assistant
              </span>
              <button onClick={() => setChatOpen(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>
            <div className="h-48 bg-[#0B0F17] rounded-xl p-3 text-xs space-y-2 overflow-y-auto font-sans">
              <div className="p-2 rounded-lg bg-white/10 text-slate-200">
                Hello! Welcome to NODEXA Technical Support. How can our engineering team assist you today?
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type message..."
                className="w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
              <button className="btn-primary px-3 py-1.5 rounded-lg text-xs">
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
