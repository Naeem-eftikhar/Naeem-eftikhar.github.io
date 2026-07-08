import React, { useState } from 'react';
import { skills, languages, certifications } from '../data';
import { Award, Star, Compass, CheckCircle, GraduationCap, Flame, ThumbsUp } from 'lucide-react';

export default function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'E-commerce' | 'Marketing' | 'Business' | 'Tech'>('all');

  const filteredSkills = activeCategory === 'all'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Professional Competencies
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed font-sans">
            A comprehensive matrix of e-commerce capabilities, marketing tactics, language proficiencies, and professional credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block - Skills & Categorization (Col 7) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-1.5">
                <Flame className="h-5 w-5 text-indigo-600" /> Mastery Matrix
              </h3>
              
              {/* Category buttons */}
              <div className="flex flex-wrap gap-1">
                {['all', 'E-commerce', 'Marketing', 'Business', 'Tech'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as any)}
                    className={`px-3 py-1 rounded-md text-3xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-slate-950 text-white'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-5">
              {filteredSkills.map((skill, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full"></span>
                      {skill.name}
                    </span>
                    <span className="font-mono text-slate-500 text-3xs">{skill.rating}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.rating}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick trust note */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100/80 flex gap-3 text-xs text-slate-500">
              <ThumbsUp className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
              <p>
                Ratings indicate level of operational autonomy. A 90%+ rating signifies capability to design, implement, audit, and coordinate systems and campaigns completely independently.
              </p>
            </div>
          </div>

          {/* Right Block - Certifications & Languages (Col 5) */}
          <div className="lg:col-span-5 space-y-10 lg:border-l lg:border-slate-100 lg:pl-10">
            
            {/* Certifications Card */}
            <div>
              <h3 className="text-lg font-display font-bold text-slate-900 border-b border-slate-100 pb-4 mb-5 flex items-center gap-2">
                <Award className="h-5 w-5 text-indigo-600" /> Certifications & Credentials
              </h3>
              <div className="space-y-4">
                {certifications.slice(0, 3).map((cert) => (
                  <div key={cert.id} className="flex items-start gap-3.5 group">
                    <div className="bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 p-2.5 rounded-xl transition-all shrink-0">
                      <GraduationCap className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-2xs text-slate-500 font-medium mt-0.5">{cert.issuer}</p>
                      <span className="text-3xs font-mono font-medium text-slate-400 block mt-0.5">{cert.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages Block */}
            <div>
              <h3 className="text-lg font-display font-bold text-slate-900 border-b border-slate-100 pb-4 mb-5 flex items-center gap-2">
                <Compass className="h-5 w-5 text-indigo-600" /> Language Proficiency
              </h3>
              <div className="space-y-3.5">
                {languages.map((lang, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="bg-slate-100 text-slate-700 h-6 w-6 rounded-md flex items-center justify-center text-3xs font-bold font-mono">
                        {lang.language[0]}
                      </span>
                      <span className="text-xs font-semibold text-slate-800">{lang.language}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-right">
                      <span className="text-3xs text-slate-400 font-mono italic mr-1">{lang.proficiency}</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isFilled = 
                            lang.proficiency.includes('Native') || 
                            (lang.proficiency.includes('Good') && star <= 4) ||
                            (lang.proficiency.includes('Intermediate') && star <= 3);
                          return (
                            <Star
                              key={star}
                              className={`h-3 w-3 ${
                                isFilled ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
