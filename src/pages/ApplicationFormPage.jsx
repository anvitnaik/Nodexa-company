import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  User,
  GraduationCap,
  Link as LinkIcon,
  Upload,
  CheckCircle2,
  Save,
  ArrowRight,
  ArrowLeft,
  FileCheck,
  Sparkles
} from 'lucide-react';

export function ApplicationFormPage({ selectedJob, navigate }) {
  const [step, setStep] = useState(1);
  const [submittedCode, setSubmittedCode] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    gender: 'Male',
    dob: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'United States',
    pincode: '',
    college: '',
    degree: 'B.S. Computer Science',
    cgpa: '',
    gradYear: '2024',
    yearsExperience: '4-6 Years',
    currentCompany: '',
    currentSalary: '',
    expectedSalary: '',
    noticePeriod: '30 Days',
    linkedIn: '',
    gitHub: '',
    portfolio: '',
    skills: 'React, Next.js, Node.js, TypeScript, PostgreSQL',
    coverLetter: '',
    preferredLocation: 'Remote',
    resumeFileName: '',
    declarationAccepted: false
  });

  useEffect(() => {
    // Load draft if available
    const savedDraft = localStorage.getItem('nodexa_job_draft');
    if (savedDraft) {
      try {
        setFormData(JSON.parse(savedDraft));
      } catch (e) {}
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveDraft = () => {
    localStorage.setItem('nodexa_job_draft', JSON.stringify(formData));
    alert('Application draft saved successfully to browser storage!');
  };

  const handleResumeSimulate = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, resumeFileName: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.declarationAccepted) {
      alert('Please check the declaration checkbox to confirm accuracy.');
      return;
    }
    const code = 'NDX-APP-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedCode(code);
    localStorage.removeItem('nodexa_job_draft');
  };

  if (submittedCode) {
    return (
      <div className="pt-28 pb-24 max-w-3xl mx-auto px-4 text-center">
        <div className="glass-panel p-12 rounded-3xl border border-[#00FF87] space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#00FF87]/20 border border-[#00FF87] flex items-center justify-center text-[#00FF87] mx-auto animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Application Received!</h1>
          <p className="text-slate-300 text-sm max-w-md mx-auto">
            Your ATS candidate profile for <strong className="text-white">{selectedJob?.title || 'Engineering Role'}</strong> has been submitted to the NODEXA Talent Acquisition Team.
          </p>

          <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 font-mono text-center space-y-1">
            <span className="text-xs text-slate-400 block uppercase">Application Tracking Reference</span>
            <span className="text-2xl font-bold text-[#00FF87]">{submittedCode}</span>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => navigate('careers')}
              className="btn-primary px-8 py-3 rounded-xl text-xs uppercase font-bold"
            >
              Back to Careers
            </button>
            <button
              onClick={() => navigate('dashboards')}
              className="btn-secondary px-8 py-3 rounded-xl text-xs font-semibold"
            >
              Track Status in Applicant DB
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* HEADER */}
      <div className="text-center space-y-2">
        <div className="text-xs font-mono text-[#00FF87] uppercase tracking-widest">
          ATS Candidate Portal
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Application for {selectedJob ? selectedJob.title : 'Software Developer'}
        </h1>
        <p className="text-xs text-slate-400">Complete all 4 steps to submit your profile directly to engineering leads.</p>
      </div>

      {/* STEPPER PROGRESS */}
      <div className="grid grid-cols-4 gap-2 glass-panel p-2 rounded-xl border border-white/10 text-center font-mono text-xs">
        <div className={`py-2 rounded-lg ${step === 1 ? 'bg-[#00FF87] text-[#05070A] font-bold' : 'text-slate-400'}`}>
          1. Personal
        </div>
        <div className={`py-2 rounded-lg ${step === 2 ? 'bg-[#00FF87] text-[#05070A] font-bold' : 'text-slate-400'}`}>
          2. Education & Exp
        </div>
        <div className={`py-2 rounded-lg ${step === 3 ? 'bg-[#00FF87] text-[#05070A] font-bold' : 'text-slate-400'}`}>
          3. Skills & Links
        </div>
        <div className={`py-2 rounded-lg ${step === 4 ? 'bg-[#00FF87] text-[#05070A] font-bold' : 'text-slate-400'}`}>
          4. Documents
        </div>
      </div>

      {/* FORM BODY */}
      <form onSubmit={handleSubmit} className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 space-y-8">
        {/* STEP 1: PERSONAL DETAILS */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <User className="w-5 h-5 text-[#00FF87]" />
              <h2 className="text-lg font-bold text-white">Personal Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Full Legal Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Alex Morgan"
                  required
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex.morgan@domain.com"
                  required
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 019-2834"
                  required
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-Binary">Non-Binary / Prefer not to say</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="San Francisco"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="United States"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: EDUCATION & EXPERIENCE */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <GraduationCap className="w-5 h-5 text-[#00E5FF]" />
              <h2 className="text-lg font-bold text-white">Education & Professional Background</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">College / University</label>
                <input
                  type="text"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  placeholder="Stanford University / MIT"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Degree Program</label>
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  placeholder="B.S. Computer Science"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Years of Relevant Experience</label>
                <select
                  name="yearsExperience"
                  value={formData.yearsExperience}
                  onChange={handleChange}
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                >
                  <option value="1-3 Years">1-3 Years</option>
                  <option value="4-6 Years">4-6 Years (Senior)</option>
                  <option value="7+ Years">7+ Years (Principal / Lead)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Current / Recent Company</label>
                <input
                  type="text"
                  name="currentCompany"
                  value={formData.currentCompany}
                  onChange={handleChange}
                  placeholder="e.g. Acme Software Inc."
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Expected Salary (USD / Year)</label>
                <input
                  type="text"
                  name="expectedSalary"
                  value={formData.expectedSalary}
                  onChange={handleChange}
                  placeholder="$130,000"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Notice Period</label>
                <select
                  name="noticePeriod"
                  value={formData.noticePeriod}
                  onChange={handleChange}
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                >
                  <option value="Immediate">Immediate Availability</option>
                  <option value="15 Days">15 Days</option>
                  <option value="30 Days">30 Days</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: SKILLS & LINKS */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <LinkIcon className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-bold text-white">Online Profiles & Engineering Stack</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">LinkedIn Profile URL</label>
                <input
                  type="url"
                  name="linkedIn"
                  value={formData.linkedIn}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">GitHub Profile URL</label>
                <input
                  type="url"
                  name="gitHub"
                  value={formData.gitHub}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="text-slate-300 font-mono">Primary Technical Stack & Frameworks</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="React, Next.js, Node.js, TypeScript, PostgreSQL, Tailwind"
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: DOCUMENTS & CONFIRMATION */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Upload className="w-5 h-5 text-yellow-400" />
              <h2 className="text-lg font-bold text-white">Resume & Declaration</h2>
            </div>

            <div className="space-y-4 text-xs">
              {/* Resume Upload Box */}
              <div className="p-6 rounded-2xl border-2 border-dashed border-white/20 hover:border-[#00FF87] bg-white/5 text-center space-y-2 cursor-pointer relative">
                <input
                  type="file"
                  onChange={handleResumeSimulate}
                  accept=".pdf,.doc,.docx"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <FileCheck className="w-8 h-8 text-[#00FF87] mx-auto" />
                <div className="text-white font-medium">
                  {formData.resumeFileName ? (
                    <span className="text-[#00FF87] font-mono">Selected: {formData.resumeFileName}</span>
                  ) : (
                    'Click to upload your Resume (PDF or DOCX)'
                  )}
                </div>
                <span className="text-slate-400 text-[10px]">Maximum size 10MB</span>
              </div>

              {/* Cover Letter */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-mono">Cover Letter / Note to Engineering Lead</label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your architectural experience and key accomplishments..."
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              {/* Declaration Checkbox */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <input
                  type="checkbox"
                  name="declarationAccepted"
                  checked={formData.declarationAccepted}
                  onChange={handleChange}
                  id="decl"
                  className="mt-1 rounded border-white/20 bg-[#0B0F17] text-[#00FF87] focus:ring-0"
                />
                <label htmlFor="decl" className="text-slate-300 text-xs cursor-pointer">
                  I hereby declare that all information submitted above is accurate and truthful. I authorize NODEXA Enterprise Systems to process my candidate data for hiring considerations.
                </label>
              </div>
            </div>
          </div>
        )}

        {/* STEP CONTROLS */}
        <div className="flex items-center justify-between pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-300 flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>

          <div className="flex items-center gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="btn-secondary px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="btn-primary px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1"
              >
                Next Step <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                className="btn-primary px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-[#00FF87]/30"
              >
                Submit Application <Sparkles className="w-4 h-4 ml-1" />
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
