import React, { useState } from 'react';
import { personalInfo } from '../data';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Amazon/eBay Optimization Listing',
    storeUrl: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Amazon/eBay Optimization Listing',
        storeUrl: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50 scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white rounded-3xl border border-slate-100 p-8 lg:p-12 shadow-sm">
          
          {/* Info Card Block (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-3xs font-mono uppercase tracking-widest text-indigo-600 font-bold">
                Let's Collaborate
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
                Hire Naeem
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Whether you need a complete audit of your Amazon and eBay catalogs, an optimized Shopify dropshipping structure, or complete VA administration, get in touch today.
              </p>
            </div>

            {/* Direct Contact Handles */}
            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group"
              >
                <div className="bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 p-3 rounded-xl transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-4xs font-mono text-slate-400 block uppercase font-bold tracking-wider">Email Address</span>
                  <span className="text-sm font-semibold text-slate-800 font-display block mt-0.5">{personalInfo.email}</span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl border border-transparent">
                <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-4xs font-mono text-slate-400 block uppercase font-bold tracking-wider">Direct Calls & WhatsApp</span>
                  <div className="flex flex-col mt-0.5">
                    {personalInfo.phones.map((phone, idx) => (
                      <span key={idx} className="text-sm font-semibold text-slate-800 font-display">{phone}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl border border-transparent">
                <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-4xs font-mono text-slate-400 block uppercase font-bold tracking-wider">Office Base</span>
                  <span className="text-sm font-semibold text-slate-800 font-display block mt-0.5">Swabi, Khyber Pakhtunkhwa, Pakistan</span>
                </div>
              </div>
            </div>

            <div className="text-3xs text-slate-400 font-mono">
              Naeem generally replies to structured inquiries within 12 business hours.
            </div>
          </div>

          {/* Form Block (Col 7) */}
          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-slate-100 pt-8 lg:pt-0 lg:pl-12">
            {isSuccess ? (
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-8 text-center space-y-4 h-full flex flex-col justify-center items-center">
                <div className="bg-emerald-100 text-emerald-700 p-3 rounded-full">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900">Inquiry Received!</h3>
                <p className="text-slate-600 text-sm max-w-md">
                  Thank you for reaching out. Naeem has received your details and will review your requirements. You will receive a response at your email address shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2.5 bg-slate-900 text-white font-medium text-xs rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-2 text-slate-800 font-display font-semibold border-b border-slate-100 pb-3 mb-4">
                  <MessageSquare className="h-5 w-5 text-indigo-500" />
                  Structured Inquiry Form
                </div>

                {error && (
                  <div className="bg-rose-50 border border-rose-100 text-rose-700 rounded-xl p-3 text-xs flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="block w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50/50 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@company.com"
                      className="block w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50/50 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Primary Project Focus
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50/50 focus:bg-white text-slate-700"
                    >
                      <option value="Amazon/eBay Optimization Listing">Amazon & eBay Listing Setup/Optimization</option>
                      <option value="Shopify Dropshipping Build">Shopify / WordPress Brand Launch</option>
                      <option value="Meta Digital Marketing Campaigns">Facebook & Instagram Marketing</option>
                      <option value="VA Administration Services">General Storefront Virtual Administration</option>
                      <option value="General Business Consultation">Consultation & Profit Analysis</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Existing Store URL <span className="text-slate-400 italic">(Optional)</span>
                    </label>
                    <input
                      type="url"
                      name="storeUrl"
                      value={formData.storeUrl}
                      onChange={handleChange}
                      placeholder="e.g. https://ebay.com/usr/yourstore"
                      className="block w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50/50 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Describe Your Requirements <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide a brief summary of your catalog scale, platform challenges, or project goals..."
                    className="block w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50/50 focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/25 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Encrypting & Transmitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Transmit Business Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
