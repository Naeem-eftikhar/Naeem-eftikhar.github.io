import React, { useState, useEffect } from 'react';
import { FileText, Menu, X, Mail, Phone, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data';

interface NavbarProps {
  onOpenResume: () => void;
  isResumeViewActive: boolean;
}

export default function Navbar({ onOpenResume, isResumeViewActive }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#profit-calculator', label: 'Profit Tool' },
    { href: '#blog', label: 'Insights' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 no-print ${
        scrolled || isResumeViewActive
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-2xs py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="bg-indigo-600 group-hover:bg-indigo-700 text-white font-display font-black h-8 w-8 rounded-lg flex items-center justify-center text-sm shadow-md shadow-indigo-600/10 transition-colors">
              NI
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-display font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-none">
                {personalInfo.name}
              </span>
              <span className="text-4xs font-mono font-medium text-slate-400 uppercase tracking-widest mt-0.5 leading-none">
                Portfolio Website
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-6">
            {!isResumeViewActive && navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors py-1.5"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-xs shadow-indigo-600/10 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              {isResumeViewActive ? 'Back to Portfolio' : 'Download CV / Resume'}
            </button>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-3xs font-bold transition-colors"
            >
              <FileText className="h-3 w-3" />
              CV
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-500 hover:text-slate-900 p-1.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile drop menu */}
      {isOpen && !isResumeViewActive && (
        <div className="lg:hidden bg-white border-b border-slate-100 px-4 pt-3 pb-4 space-y-2 shadow-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg hover:text-indigo-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
