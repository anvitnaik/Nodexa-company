import React, { useState } from 'react';
import {
  Terminal,
  Mail,
  Phone,
  MapPin,
  Send,
  ShieldCheck,
  Award,
  Globe2,
  CheckCircle2,
  Github,
  Linkedin,
  Twitter,
  ArrowUpRight
} from 'lucide-react';

export function Footer({ navigate }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#05070A] border-t border-white/10 text-slate-400 text-sm relative overflow-hidden">
      {/* Glow ambient background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00FF87]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Company Profile & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <div
              onClick={() => navigate('home')}
              className="flex items-center gap-3 cursor-pointer group inline-flex"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#00FF87] to-[#00E5FF] p-[1px]">
                <div className="w-full h-full bg-[#05070A] rounded-[7px] flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-[#00FF87]" />
                </div>
              </div>
              <span className="text-2xl font-extrabold text-white font-mono tracking-wider">
                NODE<span className="text-[#00FF87]">XA</span>
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              NODEXA is a global enterprise software engineering, AI solutions, and digital transformation consultancy building resilient cloud web platforms for Fortune 500 companies and high-growth startups.
            </p>

            {/* Newsletter Form */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-white uppercase tracking-wider block font-semibold">
                Subscribe to Tech & AI Radar
              </span>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter work email address..."
                  className="bg-[#0B0F17] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87] w-full"
                  required
                />
                <button
                  type="submit"
                  className="btn-primary px-3.5 py-2 rounded-lg text-xs flex items-center gap-1 font-semibold"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-xs text-[#00FF87] font-mono mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully!
                </div>
              )}
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-[#00FF87]/10 hover:text-[#00FF87] transition-colors text-slate-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-[#00FF87]/10 hover:text-[#00FF87] transition-colors text-slate-300"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-[#00FF87]/10 hover:text-[#00FF87] transition-colors text-slate-300"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Index */}
          <div className="space-y-4">
            <h4 className="text-white font-mono text-xs uppercase tracking-wider font-bold">
              Engineering Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => navigate('services')} className="hover:text-[#00FF87] transition-colors">
                  Custom Web Development
                </button>
              </li>
              <li>
                <button onClick={() => navigate('services')} className="hover:text-[#00FF87] transition-colors">
                  React & Next.js Systems
                </button>
              </li>
              <li>
                <button onClick={() => navigate('services')} className="hover:text-[#00FF87] transition-colors">
                  Autonomous AI Agents & RAG
                </button>
              </li>
              <li>
                <button onClick={() => navigate('services')} className="hover:text-[#00FF87] transition-colors">
                  Cloud Infrastructure & DevOps
                </button>
              </li>
              <li>
                <button onClick={() => navigate('services')} className="hover:text-[#00FF87] transition-colors">
                  Mobile App Engineering
                </button>
              </li>
              <li>
                <button onClick={() => navigate('services')} className="hover:text-[#00FF87] transition-colors">
                  Custom ERP & CRM Suites
                </button>
              </li>
              <li>
                <button onClick={() => navigate('services')} className="hover:text-[#00FF87] transition-colors">
                  Annual Maintenance (AMC)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Industry Solutions */}
          <div className="space-y-4">
            <h4 className="text-white font-mono text-xs uppercase tracking-wider font-bold">
              Industry Solutions
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#00E5FF] transition-colors">
                  Banking & FinTech
                </button>
              </li>
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#00E5FF] transition-colors">
                  Healthcare & Life Sciences
                </button>
              </li>
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#00E5FF] transition-colors">
                  Logistics & Fleet Telematics
                </button>
              </li>
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#00E5FF] transition-colors">
                  Real Estate & PropTech
                </button>
              </li>
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#00E5FF] transition-colors">
                  Retail & E-commerce
                </button>
              </li>
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#00E5FF] transition-colors">
                  Automotive & Manufacturing
                </button>
              </li>
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#00E5FF] transition-colors">
                  Public Sector & Government
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate & Global Hubs */}
          <div className="space-y-4">
            <h4 className="text-white font-mono text-xs uppercase tracking-wider font-bold">
              Global HQ & Hubs
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#00FF87] mt-0.5 shrink-0" />
                <div>
                  <span className="text-white font-medium block">Silicon Valley (USA)</span>
                  <span className="text-slate-400">100 Market St, San Francisco, CA</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#00E5FF] mt-0.5 shrink-0" />
                <div>
                  <span className="text-white font-medium block">London Hub (UK)</span>
                  <span className="text-slate-400">25 Bank Street, Canary Wharf, London</span>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1 text-slate-300">
                <Mail className="w-3.5 h-3.5 text-[#00FF87]" />
                <a href="mailto:contact@nodexa.com" className="hover:underline">contact@nodexa.com</a>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>+1 (800) 555-NODEXA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Compliance Badges */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00FF87]" /> SOC2 Type II Certified
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Award className="w-3.5 h-3.5 text-[#00E5FF]" /> ISO 27001 & GDPR Compliant
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Globe2 className="w-3.5 h-3.5 text-yellow-400" /> AWS Premier Consulting Partner
            </div>
          </div>

          {/* Quick Legal Links */}
          <div className="flex items-center space-x-4 text-xs">
            <button onClick={() => navigate('privacy')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => navigate('terms')} className="hover:text-white transition-colors">
              Terms of Service
            </button>
            <span>•</span>
            <button onClick={() => navigate('cookies')} className="hover:text-white transition-colors">
              Cookies Policy
            </button>
            <span>•</span>
            <button onClick={() => navigate('sitemap')} className="hover:text-white transition-colors">
              Sitemap
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs text-slate-500 font-mono">
          © {new Date().getFullYear()} NODEXA Enterprise Systems Inc. All rights reserved. Built with modern high-tech standards.
        </div>
      </div>
    </footer>
  );
}
