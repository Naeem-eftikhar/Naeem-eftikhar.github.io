import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsShowcase from './components/SkillsShowcase';
import ProjectShowcase from './components/ProjectShowcase';
import ProfitCalculator from './components/ProfitCalculator';
import BlogSection from './components/BlogSection';
import ContactForm from './components/ContactForm';
import ResumePrintable from './components/ResumePrintable';
import { ArrowUp, Heart, ShoppingCart, Mail, Globe, Sparkles } from 'lucide-react';

export default function App() {
  const [showFullResume, setShowFullResume] = useState(false);

  const toggleResumeView = () => {
    setShowFullResume(!showFullResume);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-800 antialiased flex flex-col justify-between selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Universal Sticky Header (no-print handled internally) */}
      <Navbar onOpenResume={toggleResumeView} isResumeViewActive={showFullResume} />

      {showFullResume ? (
        /* Full Dedicated Printable CV view */
        <main className="pt-20 flex-grow">
          <ResumePrintable onClose={toggleResumeView} />
        </main>
      ) : (
        /* Dynamic Multi-Section Portfolio View */
        <main className="flex-grow">
          
          {/* Section 1: Hero Intro Card */}
          <Hero onOpenResume={toggleResumeView} />

          {/* Section 2: Detailed CV Chronological Experience Timeline */}
          <ExperienceTimeline />

          {/* Section 3: Skill Index Matrix (Languages & Certs) */}
          <SkillsShowcase />

          {/* Section 4: Interactive Project Case Studies */}
          <ProjectShowcase />

          {/* Section 5: Interactive Margin Analyzer (Amazon / eBay) */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-3xs font-mono uppercase tracking-widest text-indigo-600 font-bold block mb-2">
                  Interactive Technology Demonstrator
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
                  E-commerce Economics Simulator
                </h2>
                <p className="text-slate-600 mt-4 leading-relaxed font-sans text-sm">
                  Naeem uses this identical analytical model to audit seller accounts, predict marketing break-even thresholds, and protect net profits. Adjust the values below to test his formula.
                </p>
              </div>
              <ProfitCalculator />
            </div>
          </section>

          {/* Section 6: Editorial E-commerce Insights Blog */}
          <BlogSection />

          {/* Section 7: Encrypted Contact Outreach Form */}
          <ContactForm />

        </main>
      )}

      {/* Persistent Footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8 no-print">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800 items-center">
            
            {/* Branding Column */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="bg-indigo-600 text-white font-display font-black h-8 w-8 rounded-lg flex items-center justify-center text-sm shadow-md shadow-indigo-600/10">
                  NI
                </div>
                <span className="text-lg font-display font-bold text-white tracking-tight">Naeem Iftikhar</span>
              </div>
              <p className="text-xs text-slate-400 font-sans">
                Professional portfolio representing certified skills, dropshipping leadership, and complete catalog administration.
              </p>
            </div>

            {/* Quick Navigation Hooks */}
            {!showFullResume ? (
              <div className="flex flex-wrap gap-x-6 gap-y-2 justify-start md:justify-center text-xs font-semibold text-slate-400">
                <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
                <a href="#experience" className="hover:text-indigo-400 transition-colors">Experience</a>
                <a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a>
                <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
                <a href="#profit-calculator" className="hover:text-indigo-400 transition-colors">Economics Tool</a>
                <a href="#blog" className="hover:text-indigo-400 transition-colors">Insights</a>
                <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
              </div>
            ) : (
              <div className="text-xs text-slate-400">
                Currently reviewing: **Naeem_Iftikhar_CV.pdf**
              </div>
            )}

            {/* Top Anchor Button */}
            <div className="flex justify-start md:justify-end">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all cursor-pointer"
                title="Scroll back to top"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Return to Top
              </button>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-3xs font-mono text-slate-500">
            <p>&copy; {new Date().getFullYear()} Naeem Iftikhar. All Rights Reserved.</p>
            <p className="flex items-center gap-1">
              Crafted for peak conversion and operational excellence <Sparkles className="h-3 w-3 text-indigo-400" />
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
