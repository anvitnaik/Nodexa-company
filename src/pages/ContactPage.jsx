import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Globe,
  AlertTriangle
} from 'lucide-react';

export function ContactPage() {
  const [activeOffice, setActiveOffice] = useState('sf');
  const [formSent, setFormSent] = useState(false);

  const OFFICES = [
    { id: 'sf', city: 'San Francisco (USA HQ)', address: '100 Market Street, Suite 2200, San Francisco, CA 94105', phone: '+1 (800) 555-6639', email: 'sf@nodexa.com', hours: '08:00 AM - 06:00 PM PST' },
    { id: 'london', city: 'London (UK Hub)', address: '25 Bank Street, Canary Wharf, London E14 5JP', phone: '+44 20 7946 0912', email: 'london@nodexa.com', hours: '08:00 AM - 06:00 PM GMT' },
    { id: 'dubai', city: 'Dubai (UAE Hub)', address: 'DIFC Gate Precinct Building 4, Dubai', phone: '+971 4 312 9000', email: 'dubai@nodexa.com', hours: '09:00 AM - 06:00 PM GST' },
    { id: 'singapore', city: 'Singapore (Asia HQ)', address: '1 Marina Boulevard, #28-00, Singapore', phone: '+65 6789 0123', email: 'singapore@nodexa.com', hours: '09:00 AM - 06:00 PM SGT' },
    { id: 'bengaluru', city: 'Bengaluru (R&D Center)', address: 'Outer Ring Road, Devarabeesanahalli, Bengaluru, Karnataka', phone: '+91 80 4567 8900', email: 'india@nodexa.com', hours: '09:00 AM - 07:00 PM IST' }
  ];

  const currentOffice = OFFICES.find((o) => o.id === activeOffice) || OFFICES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="pt-28 pb-24 space-y-20">
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <MessageSquare className="w-4 h-4" /> 24/7 GLOBAL CONTACT & SUPPORT
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Connect With Our Global <br className="hidden sm:inline" />
          <span className="neon-text">Engineering Directors</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Whether you need urgent emergency technical assistance or wish to initiate an enterprise software inquiry, our team responds within 2 hours.
        </p>
      </section>

      {/* CONTACT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* FORM */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 space-y-6">
          <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">
            Send an Executive Message
          </h2>

          {formSent ? (
            <div className="p-8 rounded-2xl bg-[#0B0F17] border border-[#00FF87] text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#00FF87] mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-white">Message Dispatched!</h3>
              <p className="text-slate-300 text-xs max-w-sm mx-auto">
                Thank you. An engineering account executive has been assigned to your ticket and will respond to your inbox shortly.
              </p>
              <button
                onClick={() => setFormSent(false)}
                className="btn-secondary px-6 py-2 rounded-xl text-xs"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 font-mono">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Marcus Vance"
                    className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-300 font-mono">Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="marcus@enterprise.com"
                    className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 font-mono">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-300 font-mono">Subject / Topic</label>
                  <input
                    type="text"
                    placeholder="New Custom Software Development Project"
                    className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-mono">Message Details *</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Outline your project scope, deadlines, or support requirements..."
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Request
              </button>
            </form>
          )}
        </div>

        {/* OFFICE HUB SELECTOR */}
        <div className="space-y-6">
          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
            <h2 className="text-xl font-bold text-white border-b border-white/10 pb-3">
              Global Office Directory
            </h2>

            {/* Office Tabs */}
            <div className="flex flex-wrap gap-2">
              {OFFICES.map((off) => (
                <button
                  key={off.id}
                  onClick={() => setActiveOffice(off.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                    activeOffice === off.id
                      ? 'bg-[#00FF87] text-[#05070A] font-bold'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {off.city.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Selected Office Details */}
            <div className="p-6 rounded-2xl bg-[#0B0F17] border border-white/10 space-y-4 text-xs">
              <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#00FF87]" /> {currentOffice.city}
              </h3>
              <div className="space-y-2 text-slate-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#00FF87] shrink-0 mt-0.5" />
                  <span>{currentOffice.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#00E5FF] shrink-0" />
                  <span>{currentOffice.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                  <a href={`mailto:${currentOffice.email}`} className="hover:underline">{currentOffice.email}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Working Hours: {currentOffice.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* EMERGENCY SUPPORT BANNER */}
          <div className="glass-panel p-6 rounded-2xl border border-red-500/40 bg-red-950/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-bold uppercase">
              <AlertTriangle className="w-4 h-4" /> 24/7 Critical System Emergency Hotline
            </div>
            <p className="text-slate-300 text-xs">
              For active AMC clients facing SLA Sev-1 production outages: Call <strong className="text-white font-mono">+1 (800) 911-NODEXA</strong> immediately.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
