import React from 'react';
import { personalInfo } from '../data';
import { FileText, ArrowRight, ShieldCheck, Mail, Globe, ShoppingCart, Award } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="about" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Information Grid (Col 7) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100/50 rounded-full text-indigo-700 font-mono text-3xs font-bold uppercase tracking-wider">
                <ShieldCheck className="h-3.5 w-3.5" /> Certified E-commerce Expert
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
                Naeem Iftikhar
              </h1>
              
              <p className="text-lg sm:text-xl font-display font-medium text-slate-600 max-w-2xl mt-2">
                Business Administrator &bull; eBay & Amazon Virtual Assistant &bull; Digital Marketing Strategist
              </p>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-justify max-w-3xl">
              {personalInfo.about}
            </p>

            {/* Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition-all">
                <ShoppingCart className="h-5 w-5 text-indigo-600 mb-2" />
                <h4 className="text-xs font-bold text-slate-800 font-display">Virtual Assistant</h4>
                <p className="text-3xs text-slate-500 mt-1 leading-relaxed">
                  eBay & Amazon Listing Optimization, inventory control, and policy-compliant administration.
                </p>
              </div>

              <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition-all">
                <Globe className="h-5 w-5 text-indigo-600 mb-2" />
                <h4 className="text-xs font-bold text-slate-800 font-display">Shopify Setup</h4>
                <p className="text-3xs text-slate-500 mt-1 leading-relaxed">
                  Custom liquid layouts, Alibaba sourcing pipeline, and CJdropshipping automation.
                </p>
              </div>

              <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition-all">
                <Award className="h-5 w-5 text-indigo-600 mb-2" />
                <h4 className="text-xs font-bold text-slate-800 font-display">Digital Marketing</h4>
                <p className="text-3xs text-slate-500 mt-1 leading-relaxed">
                  High-yield paid Facebook & Instagram campaigns, organic funnel planning, and local SEO.
                </p>
              </div>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-md transition-all cursor-pointer"
              >
                Hire Naeem <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="#profit-calculator"
                className="inline-flex items-center gap-2 px-5 py-3 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 rounded-xl text-xs font-semibold transition-all"
              >
                Launch Profit Tool
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 text-indigo-600 hover:text-indigo-700 font-semibold text-xs rounded-xl transition-all cursor-pointer"
              >
                <FileText className="h-4 w-4" /> View Full CV
              </button>
            </div>
          </div>

          {/* Graphical Premium Visual Card (Col 5) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              {/* Abstract Background Blobs */}
              <div className="absolute -inset-4 bg-indigo-100 rounded-3xl blur-2xl opacity-40 -z-10 animate-pulse"></div>
              
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 text-white shadow-xl flex flex-col justify-between h-[420px] relative overflow-hidden">
                {/* Visual Accent Lines */}
                <div className="absolute top-0 right-0 h-48 w-48 bg-radial from-indigo-500/10 via-transparent to-transparent pointer-events-none"></div>
                
                <div className="space-y-6">
                  {/* Avatar Frame */}
                  <div className="flex items-center gap-4 border-b border-slate-800 pb-5">
                    <div className="h-16 w-16 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-2xl flex items-center justify-center font-display font-black text-white text-xl shadow-lg shadow-indigo-600/20">
                      NI
                    </div>
                    <div>
                      <h3 className="text-base font-display font-bold text-white leading-none">Naeem Iftikhar</h3>
                      <p className="text-3xs font-mono text-slate-400 mt-1 uppercase tracking-wider">E-commerce Consultant</p>
                      <div className="flex items-center gap-1.5 mt-1.5 text-4xs text-indigo-400 font-mono">
                        <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                        <span>Available for Hire</span>
                      </div>
                    </div>
                  </div>

                  {/* Fact Sheets / Stats */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Primary Residence</span>
                      <span className="font-mono text-slate-200">Swabi, Pakistan</span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Total Industry Scope</span>
                      <span className="font-mono text-slate-200">5+ Years (Admin & Sales)</span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">English Proficiency</span>
                      <span className="font-mono text-slate-200">Good / Fluent</span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Pashto Fluency</span>
                      <span className="font-mono text-slate-200">Native Speaker</span>
                    </div>
                  </div>
                </div>

                {/* Micro CV download prompt block */}
                <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4 mt-4">
                  <div>
                    <span className="text-4xs font-mono uppercase text-slate-400 block tracking-wider font-semibold">Formal Dossier</span>
                    <span className="text-2xs font-bold font-display text-white mt-0.5 block">Naeem_Iftikhar_CV.pdf</span>
                  </div>
                  <button
                    onClick={onOpenResume}
                    className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-sm transition-colors cursor-pointer"
                    title="Open print panel for CV"
                  >
                    <FileText className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
