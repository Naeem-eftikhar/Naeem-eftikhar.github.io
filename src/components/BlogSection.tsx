import React, { useState } from 'react';
import { blogPosts } from '../data';
import { BlogPostItem } from '../types';
import { Calendar, Clock, BookOpen, ChevronRight, X, Search, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BlogSection() {
  const [activeTab, setActiveTab] = useState<'all' | 'eBay/Amazon' | 'Marketing' | 'Business'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPostItem | null>(null);

  // Filter posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeTab === 'all' || post.category === activeTab;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Insights & E-commerce Blog
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed font-sans">
            Strategic essays, platform compliance updates, and marketing playbooks authored to assist brands in navigating global e-commerce.
          </p>
        </div>

        {/* Search and Category Filter Rail */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-12 border-b border-slate-100 pb-6">
          {/* Tabs */}
          <div className="flex flex-wrap gap-1.5 order-2 md:order-1">
            {[
              { id: 'all', label: 'All Articles' },
              { id: 'eBay/Amazon', label: 'eBay & Amazon' },
              { id: 'Marketing', label: 'Digital Marketing' },
              { id: 'Business', label: 'Business Management' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72 order-1 md:order-2">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search guides, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600">
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-xs transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Article Metadata */}
                  <div className="flex items-center gap-3 text-3xs font-mono text-slate-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <span className="bg-indigo-50 text-indigo-600 text-4xs font-mono font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider mb-3 inline-block">
                    {post.category}
                  </span>

                  <h3 className="text-base font-display font-semibold text-slate-900 mb-2 hover:text-indigo-600 transition-colors cursor-pointer" onClick={() => setSelectedPost(post)}>
                    {post.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-6">
                    {post.summary}
                  </p>
                </div>

                <div>
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1 text-xs text-slate-900 hover:text-indigo-600 font-semibold transition-colors cursor-pointer"
                  >
                    Read Strategy Guide <ChevronRight className="h-3 w-3" />
                  </button>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mt-4 pt-4 border-t border-slate-50">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-4xs text-slate-400 font-mono">
                        #{tag.replace(/\s+/g, '')}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <BookOpen className="h-8 w-8 text-slate-300 mx-auto mb-3" />
            <span className="text-slate-500 font-medium block">No matching articles found</span>
            <p className="text-slate-400 text-xs mt-1">Try resetting your search query or choosing another tab.</p>
          </div>
        )}

        {/* Modal Full Article Reader */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPost(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Sticky Reader Header */}
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-2xs font-mono text-slate-500">
                    <span>{selectedPost.category}</span>
                    <span>&bull;</span>
                    <span>{selectedPost.date}</span>
                    <span>&bull;</span>
                    <span>{selectedPost.readTime}</span>
                  </div>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Article Content - Scrollable */}
                <div className="p-8 overflow-y-auto space-y-6">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight mb-2">
                      {selectedPost.title}
                    </h3>
                    <p className="text-slate-500 text-sm italic font-sans">
                      Authored by {selectedPost.author} &bull; Verified Portfolio Publication
                    </p>
                  </div>

                  {/* Render content segments */}
                  <div className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-4">
                    {selectedPost.content.split('\n\n').map((paragraph, idx) => {
                      if (paragraph.startsWith('###')) {
                        return (
                          <h4 key={idx} className="text-base font-display font-bold text-slate-900 pt-3">
                            {paragraph.replace('###', '').trim()}
                          </h4>
                        );
                      }
                      if (paragraph.startsWith('*')) {
                        return (
                          <ul key={idx} className="list-disc pl-5 space-y-1.5">
                            {paragraph.split('\n').map((li, lIdx) => (
                              <li key={lIdx} className="text-slate-600">
                                {li.replace('*', '').trim()}
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p key={idx} className="text-justify whitespace-pre-wrap">
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>

                  {/* Tag footer */}
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-100">
                    {selectedPost.tags.map((tag, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-600 text-3xs font-mono px-2.5 py-1 rounded-md flex items-center gap-1">
                        <Tag className="h-3 w-3 text-slate-400" /> {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Reader Footer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center shrink-0">
                  <span className="text-3xs text-slate-400 font-mono">
                    Naeem Iftikhar &bull; E-commerce, Virtual Assistant & Digital Marketing Insights
                  </span>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="px-5 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close Reader
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
