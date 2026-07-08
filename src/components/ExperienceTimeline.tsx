import React from 'react';
import { workHistory, educationHistory } from '../data';
import { Briefcase, GraduationCap, MapPin, Calendar, CheckSquare } from 'lucide-react';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50 scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Background & Work History
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed font-sans">
            A precise record of institutional achievements, dropshipping leadership, and active corporate marketing roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Work History (Col 7) */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-2 mb-6">
              <Briefcase className="h-5 w-5 text-indigo-600" />
              Professional Career History
            </h3>

            <div className="relative border-l border-slate-200 pl-6 ml-3 space-y-10">
              {workHistory.map((job) => (
                <div key={job.id} className="relative group">
                  
                  {/* Circle Indicator on vertical line */}
                  <div className="absolute -left-[31px] top-1 bg-white border border-slate-200 group-hover:border-indigo-500 rounded-full h-4.5 w-4.5 flex items-center justify-center transition-all shadow-xs">
                    <span className="h-2 w-2 bg-slate-300 group-hover:bg-indigo-600 rounded-full transition-colors"></span>
                  </div>

                  {/* Metadata Header */}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-2">
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {job.role}
                    </h4>
                    <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-50/50 border border-slate-100 rounded-md px-2 py-0.5">
                      {job.period}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-3">
                    {job.company}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2">
                    {job.highlights.map((hl, idx) => (
                      <li key={idx} className="flex gap-2 text-xs text-slate-600 leading-relaxed text-justify">
                        <CheckSquare className="h-3.5 w-3.5 text-slate-300 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline (Col 5) */}
          <div className="lg:col-span-5 space-y-8 lg:border-l lg:border-slate-100 lg:pl-10">
            <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-2 mb-6">
              <GraduationCap className="h-5 w-5 text-indigo-600" />
              Educational Background
            </h3>

            <div className="space-y-6">
              {educationHistory.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-2xs transition-shadow relative"
                >
                  <h4 className="text-xs font-bold text-slate-900">
                    {edu.degree}
                  </h4>
                  <p className="text-2xs text-indigo-600 font-semibold mt-1">
                    {edu.institution}
                  </p>

                  <div className="flex items-center justify-between mt-4 text-3xs font-mono text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Summary Note */}
            <div className="bg-amber-50/30 border border-amber-100/50 rounded-2xl p-5 text-xs text-slate-600 space-y-2">
              <span className="font-semibold text-slate-700 block font-display">Academic Synthesis:</span>
              <p className="leading-relaxed">
                Naeem’s academic background in **Bio-Technology** is paired with a **Diploma in Information Technology** and continuous professional freelancing/e-commerce certifications. This multi-disciplinary training yields high analytical dexterity, logical problem-solving, and clean, database-oriented administrative execution.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
