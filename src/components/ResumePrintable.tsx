import React from 'react';
import { personalInfo, workHistory, educationHistory, certifications, languages, skills } from '../data';
import { Mail, Phone, MapPin, Twitter, FileText, Printer, Copy, Check, Download } from 'lucide-react';

interface ResumePrintableProps {
  onClose?: () => void;
}

export default function ResumePrintable({ onClose }: ResumePrintableProps) {
  const [copied, setCopied] = React.useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const mdText = `# ${personalInfo.name}
${personalInfo.title}

**Email**: ${personalInfo.email}
**Phone**: ${personalInfo.phones.join(' | ')}
**Address**: ${personalInfo.address}
**Twitter**: @${personalInfo.twitter}

---

## ABOUT ME
${personalInfo.about}

---

## SKILLS & PROFICIENCIES
${skills.map(s => `* ${s.name}`).join('\n')}

---

## WORK HISTORY
${workHistory.map(w => `
### ${w.role} | ${w.company}
*${w.period}*
${w.highlights.map(h => `- ${h}`).join('\n')}
`).join('\n')}

---

## EDUCATIONAL BACKGROUND
${educationHistory.map(e => `
### ${e.degree}
*${e.institution} | ${e.period}*
Location: ${e.location}
`).join('\n')}

---

## CERTIFICATIONS
${certifications.map(c => `* ${c.title} - ${c.issuer} (${c.year})`).join('\n')}

---

## LANGUAGE PROFICIENCY
${languages.map(l => `* ${l.language}: ${l.proficiency}`).join('\n')}
`;

    navigator.clipboard.writeText(mdText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const txtText = `${personalInfo.name.toUpperCase()}
${personalInfo.title.toUpperCase()}

CONTACT INFORMATION:
Email: ${personalInfo.email}
Phones: ${personalInfo.phones.join(', ')}
Address: ${personalInfo.address}
Twitter: @${personalInfo.twitter}

--------------------------------------------------
ABOUT ME:
${personalInfo.about}

--------------------------------------------------
SKILLS & PROFICIENCIES:
${skills.map(s => `- ${s.name}`).join('\n')}

--------------------------------------------------
WORK HISTORY:
${workHistory.map(w => `
- ${w.role} at ${w.company} (${w.period})
${w.highlights.map(h => `  * ${h}`).join('\n')}
`).join('\n')}

--------------------------------------------------
EDUCATIONAL BACKGROUND:
${educationHistory.map(e => `
- ${e.degree}
  ${e.institution} (${e.period})
  Location: ${e.location}
`).join('\n')}

--------------------------------------------------
CERTIFICATIONS:
${certifications.map(c => `- ${c.title} by ${c.issuer} (${c.year})`).join('\n')}

--------------------------------------------------
LANGUAGES:
${languages.map(l => `- ${l.language}: ${l.proficiency}`).join('\n')}
`;

    const element = document.createElement("a");
    const file = new Blob([txtText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Resume_Naeem_Iftikhar.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8 no-print">
      <div className="max-w-4xl mx-auto">
        
        {/* Controls Header */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-600" />
            <span className="font-display font-medium text-slate-900">Naeem's Official Resume</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-all shadow-xs cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Print / Save to PDF
            </button>
            
            <button
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-medium transition-all cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download TXT
            </button>

            <button
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-medium transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Markdown
                </>
              )}
            </button>
            
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 text-slate-500 hover:text-slate-700 text-sm font-medium cursor-pointer"
              >
                Back to Site
              </button>
            )}
          </div>
        </div>

        {/* Printable Paper A4 Frame */}
        <div id="printable-resume-card" className="bg-white border border-slate-200 p-8 sm:p-12 shadow-sm rounded-2xl print-page">
          
          {/* Resume Header */}
          <div className="border-b-2 border-slate-900 pb-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
            <div>
              <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">{personalInfo.name}</h1>
              <p className="text-lg font-medium text-indigo-600 tracking-wide mt-1 uppercase font-display">{personalInfo.title}</p>
            </div>
            
            <div className="space-y-1.5 text-slate-600 text-xs sm:text-sm font-mono md:text-right">
              <p className="flex items-center md:justify-end gap-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>{personalInfo.email}</span>
              </p>
              <div className="flex flex-col md:items-end">
                {personalInfo.phones.map((phone, idx) => (
                  <p key={idx} className="flex items-center md:justify-end gap-2">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <span>{phone}</span>
                  </p>
                ))}
              </div>
              <p className="flex items-center md:justify-end gap-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span>{personalInfo.address}</span>
              </p>
              <p className="flex items-center md:justify-end gap-2">
                <Twitter className="h-4 w-4 text-slate-400" />
                <span>@{personalInfo.twitter}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8">
            
            {/* Left Column - Summary & History */}
            <div className="md:col-span-8 space-y-8">
              
              {/* About Me */}
              <section>
                <h2 className="text-sm font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-200 pb-2 mb-3">
                  About Me
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed text-justify">
                  {personalInfo.about}
                </p>
              </section>

              {/* Work History */}
              <section>
                <h2 className="text-sm font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-200 pb-2 mb-4">
                  Work History
                </h2>
                <div className="space-y-6">
                  {workHistory.map((item) => (
                    <div key={item.id} className="print-break-inside-avoid">
                      <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1.5">
                        <h3 className="text-sm font-bold text-slate-900">{item.role}</h3>
                        <span className="text-xs font-mono text-slate-500 font-medium">{item.period}</span>
                      </div>
                      <p className="text-xs font-semibold text-indigo-600 mb-2 uppercase tracking-wider">{item.company}</p>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                        {item.highlights.map((highlight, idx) => (
                          <li key={idx} className="leading-relaxed">{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column - Skills, Education, Certs */}
            <div className="md:col-span-4 space-y-8 border-l border-slate-100 md:pl-6">
              
              {/* Skills */}
              <section>
                <h2 className="text-sm font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-200 pb-2 mb-3">
                  Skills & Proficiencies
                </h2>
                <ul className="space-y-1.5">
                  {skills.map((skill, idx) => (
                    <li key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-slate-700 font-medium">{skill.name}</span>
                      <span className="text-slate-400 font-mono text-3xs">{skill.rating}%</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Education */}
              <section>
                <h2 className="text-sm font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-200 pb-2 mb-3">
                  Educational Background
                </h2>
                <div className="space-y-4">
                  {educationHistory.map((item) => (
                    <div key={item.id} className="print-break-inside-avoid">
                      <h3 className="text-xs font-bold text-slate-900 leading-tight">{item.degree}</h3>
                      <p className="text-2xs text-indigo-600 font-medium mt-0.5">{item.institution}</p>
                      <div className="flex justify-between text-3xs text-slate-400 font-mono mt-0.5">
                        <span>{item.period}</span>
                        <span>{item.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section className="print-break-inside-avoid">
                <h2 className="text-sm font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-200 pb-2 mb-3">
                  Certification & Volunteer
                </h2>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div key={cert.id}>
                      <h3 className="text-xs font-bold text-slate-900 leading-tight">{cert.title}</h3>
                      <p className="text-3xs text-indigo-600 font-medium">{cert.issuer}</p>
                      <span className="text-3xs font-mono text-slate-400 font-medium">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Languages */}
              <section className="print-break-inside-avoid">
                <h2 className="text-sm font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-200 pb-2 mb-3">
                  Language Proficiency
                </h2>
                <ul className="space-y-1 text-xs">
                  {languages.map((lang, idx) => (
                    <li key={idx} className="flex justify-between text-slate-700">
                      <span>{lang.language}</span>
                      <span className="text-slate-400 text-3xs font-medium">{lang.proficiency.split(' ')[0]}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
          
          <div className="mt-12 pt-4 border-t border-slate-100 text-center text-3xs text-slate-400">
            Certified Authentic Portfolio Information &bull; Swabi, Pakistan &bull; naeem_iftikhar@outlook.com
          </div>
        </div>
      </div>
    </div>
  );
}
