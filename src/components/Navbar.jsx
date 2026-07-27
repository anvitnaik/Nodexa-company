import React, { useState, useEffect } from 'react';
import {
  Globe,
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Briefcase,
  Layers,
  Code2,
  Calendar,
  LayoutDashboard,
  ShieldAlert,
  Terminal,
  HelpCircle,
  FileText
} from 'lucide-react';
import { SERVICES_DATA } from '../data/companyData';

export function Navbar({ activeRoute, navigate, onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', route: 'home' },
    { label: 'About Us', route: 'about' },
    { label: 'Services', route: 'services', hasDropdown: true },
    { label: 'Solutions', route: 'solutions' },
    { label: 'Portfolio', route: 'portfolio' },
    { label: 'Tech Stack', route: 'technologies' },
    { label: 'Process', route: 'process' },
    { label: 'Pricing', route: 'pricing' },
    { label: 'Careers', route: 'careers' },
    { label: 'Blog', route: 'blog' },
    { label: 'Contact', route: 'contact' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070A]/85 backdrop-blur-xl border-b border-[#00FF87]/20 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => navigate('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#00FF87] to-[#00E5FF] p-[1px] shadow-lg shadow-[#00FF87]/20 group-hover:shadow-[#00FF87]/40 transition-all">
              <div className="w-full h-full bg-[#05070A] rounded-[7px] flex items-center justify-center">
                <Terminal className="w-5 h-5 text-[#00FF87] group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-wider text-white font-mono flex items-center gap-1">
                NODE<span className="text-[#00FF87]">XA</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-slate-400 font-mono">
                ENTERPRISE TECH
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 font-medium text-sm">
            {navLinks.map((link) => {
              const isActive = activeRoute === link.route;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.route}
                    className="relative"
                    onMouseEnter={() => setServicesDropdown(true)}
                    onMouseLeave={() => setServicesDropdown(false)}
                  >
                    <button
                      onClick={() => navigate(link.route)}
                      className={`px-3 py-2 rounded-md transition-colors flex items-center gap-1 ${
                        isActive
                          ? 'text-[#00FF87] bg-[#00FF87]/10 font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </button>

                    {/* Mega Dropdown */}
                    {servicesDropdown && (
                      <div className="absolute top-full left-0 w-80 pt-2 z-50">
                        <div className="glass-panel rounded-xl p-3 border border-[#00FF87]/30 shadow-2xl space-y-1">
                          <div className="px-3 py-1.5 text-[11px] font-mono font-semibold text-[#00FF87] uppercase tracking-wider">
                            Engineering Capabilities
                          </div>
                          {SERVICES_DATA.slice(0, 5).map((service) => (
                            <div
                              key={service.id}
                              onClick={() => {
                                setServicesDropdown(false);
                                navigate('services');
                              }}
                              className="px-3 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group flex items-start gap-2.5"
                            >
                              <Sparkles className="w-4 h-4 text-[#00FF87] mt-0.5 group-hover:scale-110 transition-transform" />
                              <div>
                                <div className="text-xs font-semibold text-white group-hover:text-[#00FF87]">
                                  {service.title}
                                </div>
                                <div className="text-[11px] text-slate-400 line-clamp-1">
                                  {service.shortDesc}
                                </div>
                              </div>
                            </div>
                          ))}
                          <div className="pt-2 border-t border-white/10 text-center">
                            <button
                              onClick={() => {
                                setServicesDropdown(false);
                                navigate('services');
                              }}
                              className="text-xs text-[#00E5FF] hover:underline inline-flex items-center gap-1 font-semibold"
                            >
                              View All 30+ Services <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.route}
                  onClick={() => navigate(link.route)}
                  className={`px-3 py-2 rounded-md transition-all ${
                    isActive
                      ? 'text-[#00FF87] bg-[#00FF87]/10 font-semibold border-b-2 border-[#00FF87]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Quick Actions & Portals */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Command Palette Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors flex items-center gap-2 text-xs font-mono"
              title="Search Site (Ctrl+K)"
            >
              <Search className="w-4 h-4 text-[#00FF87]" />
              <span className="text-[11px] bg-white/10 px-1.5 py-0.5 rounded text-slate-300">
                Ctrl+K
              </span>
            </button>

            {/* Portal Link */}
            <button
              onClick={() => navigate('dashboards')}
              className="px-3 py-2 rounded-lg bg-[#0B0F17] hover:bg-white/5 border border-white/10 text-slate-300 text-xs font-medium transition-all flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#00E5FF]" />
              Portals
            </button>

            {/* Consultation CTA */}
            <button
              onClick={() => navigate('book-consultation')}
              className="btn-primary px-4 py-2 rounded-lg text-xs tracking-wide uppercase flex items-center gap-1.5 shadow-lg shadow-[#00FF87]/20"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-lg bg-white/5 text-slate-300"
            >
              <Search className="w-5 h-5 text-[#00FF87]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 text-slate-200 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#05070A]/95 backdrop-blur-2xl border-b border-[#00FF87]/20 p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.route}
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(link.route);
                }}
                className={`px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-colors ${
                  activeRoute === link.route
                    ? 'bg-[#00FF87]/15 text-[#00FF87] border border-[#00FF87]/30'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('dashboards');
              }}
              className="w-full py-2.5 rounded-lg bg-white/5 text-slate-200 hover:bg-white/10 text-sm font-medium flex items-center justify-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4 text-[#00E5FF]" />
              Client & Employee Portals
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('book-consultation');
              }}
              className="w-full btn-primary py-3 rounded-lg text-sm uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
