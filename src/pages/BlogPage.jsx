import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/companyData';
import { BookOpen, Clock, Tag, ArrowRight, User, Search, Sparkles } from 'lucide-react';

export function BlogPage() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* HEADER */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#00FF87]/30 text-xs font-mono text-[#00FF87]">
          <BookOpen className="w-4 h-4" /> ENGINEERING RADAR & INSIGHTS
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Technical Articles & <span className="neon-text">AI Architecture Guides</span>
        </h1>
        <p className="text-xs text-slate-400">
          In-depth technical writeups authored by Principal Software Architects and Machine Learning Leads.
        </p>
      </div>

      {/* ARTICLES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BLOG_POSTS.map((post) => (
          <div
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-[#00FF87]/40 cursor-pointer transition-all card-tilt group space-y-4"
          >
            <div className="h-64 overflow-hidden relative">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#05070A]/80 border border-[#00FF87]/40 text-xs font-mono text-[#00FF87]">
                {post.category}
              </div>
            </div>

            <div className="p-8 space-y-4">
              <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                <span>{post.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#00FF87]" /> {post.readTime}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
                {post.title}
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {post.summary}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-7 h-7 rounded-full object-cover border border-[#00FF87]"
                  />
                  <div className="text-xs">
                    <span className="text-white font-medium block">{post.author.name}</span>
                    <span className="text-slate-400 text-[10px]">{post.author.role}</span>
                  </div>
                </div>
                <span className="text-xs text-[#00E5FF] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  Read Guide <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ARTICLE READER MODAL */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="glass-panel w-full max-w-3xl rounded-2xl border border-[#00FF87]/40 p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono text-[#00FF87]">{selectedPost.category}</span>
                <h3 className="text-2xl font-bold text-white">{selectedPost.title}</h3>
              </div>
              <button onClick={() => setSelectedPost(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="rounded-xl overflow-hidden h-64">
                <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
              </div>
              <p>{selectedPost.content}</p>              <div className="flex flex-wrap gap-2 pt-4">
                {selectedPost.tags.map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-[#00FF87]">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
