import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Globe,
  Video,
  Building2,
  CheckCircle2,
  Upload,
  Sparkles,
  ArrowRight,
  User,
  Mail,
  Phone,
  FileCheck
} from 'lucide-react';

export function BookConsultationPage({ navigate }) {
  const [meetingType, setMeetingType] = useState('tech-review');
  const [selectedDate, setSelectedDate] = useState('2026-07-29');
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM EST');
  const [timezone, setTimezone] = useState('EST (UTC-5)');
  const [platform, setPlatform] = useState('Google Meet');
  const [confirmed, setConfirmed] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    industry: 'Finance & Neobanking',
    budget: '$15,000 - $30,000',
    timeline: 'Within 1 Month',
    projectDescription: '',
    documentName: ''
  });

  const availableSlots = [
    '09:00 AM EST',
    '10:00 AM EST',
    '11:30 AM EST',
    '02:00 PM EST',
    '03:30 PM EST',
    '05:00 PM EST'
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="pt-28 pb-24 max-w-3xl mx-auto px-4 text-center">
        <div className="glass-panel p-12 rounded-3xl border border-[#00FF87] space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#00FF87]/20 border border-[#00FF87] flex items-center justify-center text-[#00FF87] mx-auto animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Consultation Meeting Confirmed!</h1>
          <p className="text-slate-300 text-sm max-w-md mx-auto">
            A calendar invitation and calendar invite link have been dispatched to <strong className="text-white">{bookingForm.email || 'your email'}</strong>.
          </p>

          <div className="p-6 rounded-2xl bg-[#0B0F17] border border-white/10 text-left font-mono text-xs space-y-3">
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-slate-400">Meeting Topic</span>
              <span className="text-[#00FF87] font-bold">Technical Architecture Review</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-slate-400">Date & Time</span>
              <span className="text-white">{selectedDate} @ {selectedSlot}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-slate-400">Platform</span>
              <span className="text-[#00E5FF]">{platform}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Host Engineer</span>
              <span className="text-white">Dr. Sarah Lin (CTO)</span>
            </div>
          </div>

          <button
            onClick={() => navigate('home')}
            className="btn-primary px-8 py-3 rounded-xl text-xs uppercase font-bold"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* HEADER */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <CalendarIcon className="w-4 h-4" /> APPOINTMENT BOOKING STUDIO
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Schedule a Free 30-Minute <br className="hidden sm:inline" />
          <span className="neon-text">Engineering Strategy Session</span>
        </h1>
        <p className="text-slate-300 text-sm">
          Select your preferred time slot and discuss technical requirements directly with our Principal Architects.
        </p>
      </div>

      <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: MEETING TYPE & SLOT SELECTOR */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
          <div className="space-y-3">
            <label className="text-xs font-mono text-[#00FF87] uppercase font-bold block">
              1. Select Session Type
            </label>
            <div className="space-y-2 text-xs">
              {[
                { id: 'strategy', label: '30-Min High-Level Strategy Call' },
                { id: 'tech-review', label: 'Technical Architecture & Code Review' },
                { id: 'enterprise-rfp', label: 'Enterprise RFP & Custom ERP Scope' },
                { id: 'ai-readiness', label: 'Enterprise AI & LLM Readiness Audit' }
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setMeetingType(item.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-colors ${
                    meetingType === item.id
                      ? 'bg-[#00FF87]/15 border-[#00FF87] text-white font-semibold'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-mono text-[#00E5FF] uppercase font-bold block">
              2. Meeting Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#00FF87]"
            >
              <option value="Google Meet">Google Meet (Recommended)</option>
              <option value="Zoom">Zoom Video Conference</option>
              <option value="Microsoft Teams">Microsoft Teams</option>
              <option value="In-Person Office">In-Person Office Visit (San Francisco)</option>
              <option value="Phone Call">Direct Phone Call</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-mono text-purple-400 uppercase font-bold block">
              3. Date & Available Time Slot
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#00FF87]"
            />
            <div className="grid grid-cols-2 gap-2 pt-2">
              {availableSlots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2 rounded-xl text-[11px] font-mono transition-colors ${
                    selectedSlot === slot
                      ? 'bg-[#00FF87] text-[#05070A] font-bold shadow-md'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: BUSINESS DETAILS FORM */}
        <div className="lg:col-span-2 glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
          <h2 className="text-xl font-bold text-white border-b border-white/10 pb-3">
            Project & Contact Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-mono">Your Full Name *</label>
              <input
                type="text"
                required
                value={bookingForm.fullName}
                onChange={(e) => setBookingForm({ ...bookingForm, fullName: e.target.value })}
                placeholder="Sarah Jenkins"
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-mono">Work Email Address *</label>
              <input
                type="email"
                required
                value={bookingForm.email}
                onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                placeholder="sarah@company.com"
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-mono">Company / Organization</label>
              <input
                type="text"
                value={bookingForm.company}
                onChange={(e) => setBookingForm({ ...bookingForm, company: e.target.value })}
                placeholder="AeroTech Corp"
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-mono">Estimated Project Budget</label>
              <select
                value={bookingForm.budget}
                onChange={(e) => setBookingForm({ ...bookingForm, budget: e.target.value })}
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
              >
                <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                <option value="$15,000 - $30,000">$15,000 - $30,000</option>
                <option value="$30,000 - $100,000">$30,000 - $100,000+</option>
                <option value="Enterprise AMC">Enterprise Annual Contract (AMC)</option>
              </select>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-slate-300 font-mono">Project Overview & Objectives</label>
              <textarea
                rows={4}
                value={bookingForm.projectDescription}
                onChange={(e) => setBookingForm({ ...bookingForm, projectDescription: e.target.value })}
                placeholder="Briefly describe your software application, stack preferences, or AI automation goals..."
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-mono">
              Selected: <strong className="text-[#00FF87]">{selectedDate} @ {selectedSlot}</strong>
            </span>
            <button
              type="submit"
              className="btn-primary px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-[#00FF87]/30"
            >
              Confirm Appointment <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
