import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/companyData';
import { CheckCircle2, Calendar, Calculator, Sparkles, HelpCircle } from 'lucide-react';

export function PricingPage({ navigate }) {
  // Calculator state
  const [calcScope, setCalcScope] = useState('web-app');
  const [calcComplexity, setCalcComplexity] = useState('medium');
  const [calcAi, setCalcAi] = useState(false);
  const [calcAmc, setCalcAmc] = useState(true);

  const calculateEstimate = () => {
    let base = calcScope === 'website' ? 4999 : calcScope === 'web-app' ? 14999 : 24999;
    if (calcComplexity === 'high') base *= 1.4;
    if (calcComplexity === 'enterprise') base *= 2.0;
    if (calcAi) base += 8000;
    if (calcAmc) base += 1999 * 3; // 3 months AMC
    return Math.round(base);
  };

  return (
    <div className="pt-28 pb-24 space-y-24">
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <Sparkles className="w-4 h-4" /> TRANSPARENT INVESTMENT TIERS
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Predictable Pricing For Enterprise <br className="hidden sm:inline" />
          <span className="neon-text">Software & AMC Support</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          No hidden fees. 100% intellectual property transfer, guaranteed SLA response times, and dedicated Senior Engineering teams.
        </p>
      </section>

      {/* PRICING CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`glass-panel p-8 rounded-3xl border flex flex-col justify-between space-y-6 transition-all card-tilt relative ${
                plan.popular
                  ? 'border-[#00FF87] bg-white/[0.04] shadow-2xl shadow-[#00FF87]/15'
                  : 'border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#00FF87] text-[#05070A] font-mono text-[10px] font-bold uppercase tracking-wider">
                  Most Popular Choice
                </div>
              )}

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-slate-400 text-xs leading-relaxed min-h-[40px]">
                  {plan.description}
                </p>

                <div className="pt-2">
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
                    {plan.price}
                  </div>
                  <span className="text-xs font-mono text-slate-400">{plan.period}</span>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10">
                  <div className="text-xs font-mono text-[#00FF87] uppercase font-bold">
                    What's Included:
                  </div>
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF87] mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate('book-consultation')}
                className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${
                  plan.popular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE COST ESTIMATOR CALCULATOR */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00E5FF]/40 space-y-8 shadow-2xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Calculator className="w-6 h-6 text-[#00E5FF]" />
            <div>
              <h2 className="text-2xl font-bold text-white">Interactive Project Cost Estimator</h2>
              <p className="text-xs text-slate-400">Configure your parameters to get an instant estimation.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            {/* Scope */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white uppercase font-bold block">
                Project Type
              </label>
              <select
                value={calcScope}
                onChange={(e) => setCalcScope(e.target.value)}
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-[#00FF87]"
              >
                <option value="website">Custom Marketing Website / Landing</option>
                <option value="web-app">Full Stack Web Application / SaaS</option>
                <option value="enterprise">Enterprise ERP / Telematics Platform</option>
              </select>
            </div>

            {/* Complexity */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white uppercase font-bold block">
                Architecture Complexity
              </label>
              <select
                value={calcComplexity}
                onChange={(e) => setCalcComplexity(e.target.value)}
                className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-[#00FF87]"
              >
                <option value="standard">Standard Architecture (Single DB)</option>
                <option value="medium">Advanced Reactive State & APIs</option>
                <option value="enterprise">High-Throughput Microservices (SOC2)</option>
              </select>
            </div>

            {/* Add-ons */}
            <div className="space-y-3 md:col-span-2">
              <label className="text-xs font-mono text-white uppercase font-bold block">
                Optional Modules
              </label>
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={calcAi}
                    onChange={(e) => setCalcAi(e.target.checked)}
                    className="rounded border-white/20 bg-white/5 text-[#00FF87] focus:ring-0"
                  />
                  Custom AI Agent / LLM RAG Pipeline (+$8,000)
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={calcAmc}
                    onChange={(e) => setCalcAmc(e.target.checked)}
                    className="rounded border-white/20 bg-white/5 text-[#00FF87] focus:ring-0"
                  />
                  Include 3 Months 24/7 AMC Maintenance (+$5,997)
                </label>
              </div>
            </div>
          </div>

          {/* Result Banner */}
          <div className="p-6 rounded-2xl bg-[#0B0F17] border border-[#00FF87]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase block">Estimated Investment Range</span>
              <span className="text-3xl font-extrabold font-mono text-[#00FF87]">
                ${calculateEstimate().toLocaleString()} USD
              </span>
            </div>
            <button
              onClick={() => navigate('book-consultation')}
              className="btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Lock In Estimate
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
