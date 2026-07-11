import React, { useState } from 'react';
import { BookOpen, Clock, User, ArrowUpRight, X, Heart, Star, Sparkles, CheckCircle } from 'lucide-react';
import { Article } from '../types';
import { INITIAL_ARTICLES } from '../data/rockinData';

export default function ArticlesSection() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [readArticles, setReadArticles] = useState<string[]>([]);
  const [filter, setFilter] = useState<string>('All');

  const toggleReadStatus = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid opening the article modal
    if (readArticles.includes(id)) {
      setReadArticles(prev => prev.filter(item => item !== id));
    } else {
      setReadArticles(prev => [...prev, id]);
    }
  };

  const filteredArticles = filter === 'All' 
    ? INITIAL_ARTICLES 
    : INITIAL_ARTICLES.filter(a => a.category === filter);

  return (
    <section id="articles" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-wider mb-4">
          <BookOpen className="w-4 h-4 text-purple-400" />
          The skate scroll
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
          Skating <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Manuals & History</span>
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto mt-3 text-sm md:text-base">
          Level up your skating with our deep-dive tutorials, gear guides, and historic chronicles. Written by local rockin' skate veterans.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center gap-3 mt-8">
          {['All', 'Tutorial', 'Gear', 'History'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-mono font-bold border transition-all ${
                filter === cat
                  ? 'bg-purple-600 text-white border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                  : 'bg-zinc-900/60 text-zinc-400 border-white/5 hover:border-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredArticles.map((art) => {
          const isRead = readArticles.includes(art.id);
          return (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="group cursor-pointer relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 backdrop-blur-xl transition-all hover:-translate-y-2 hover:border-purple-500/40 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)]"
            >
              {/* Card Image */}
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-60" />
                <span className="absolute top-4 left-4 rounded-lg bg-purple-900/80 border border-purple-500/30 px-2.5 py-1 text-[10px] font-mono font-bold text-purple-200 uppercase backdrop-blur-md">
                  {art.category}
                </span>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                <div>
                  {/* Upper Meta */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
                      <User className="w-3 h-3 text-purple-400" />
                      <span>{art.author}</span>
                    </div>
                    
                    <button
                      onClick={(e) => toggleReadStatus(art.id, e)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-mono font-bold border transition-all ${
                        isRead 
                          ? 'bg-green-500/20 text-green-300 border-green-500/40' 
                          : 'bg-white/5 text-zinc-500 border-white/5 hover:border-white/10 hover:text-zinc-300'
                      }`}
                      title={isRead ? "Mark as unread" : "Mark as read"}
                    >
                      <CheckCircle className={`w-3.5 h-3.5 ${isRead ? 'fill-current text-green-400' : ''}`} />
                      {isRead ? 'Completed' : 'Mark Read'}
                    </button>
                  </div>

                  {/* Article Header */}
                  <h3 className="text-xl font-bold text-white uppercase group-hover:text-purple-300 transition-colors line-clamp-2 leading-snug mb-3">
                    {art.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 mb-6">
                    {art.excerpt}
                  </p>
                </div>

                {/* Lower Author Row */}
                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                  <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                    <span>{art.readTime}</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-purple-400 font-bold group-hover:translate-x-1 transition-transform">
                    Read Article
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Article Detail Overlay Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md">
          <div 
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl border-2 border-white bg-purple-950 text-white p-6 md:p-10 shadow-[0_0_50px_rgba(168,85,247,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Grill pattern decoration */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(#3b0764_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

            <div className="relative z-10">
              {/* Close Button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-0 right-0 p-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Tag */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-900/60 px-3 py-1 text-xs font-mono font-bold text-purple-200 uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                {selectedArticle.category}
              </div>

              {/* Heading */}
              <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase leading-tight mb-4">
                {selectedArticle.title}
              </h3>

              {/* Author & Read Time */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-purple-300 font-mono border-b border-white/10 pb-6 mb-8">
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  <span>By: {selectedArticle.author}</span>
                </div>
                <div>•</div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>{selectedArticle.readTime}</span>
                </div>
                <div>•</div>
                <div>{selectedArticle.date}</div>
              </div>

              {/* Article Hero Image */}
              <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-8 border border-white/10">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Article Content */}
              <div className="text-zinc-200 text-base md:text-lg leading-relaxed whitespace-pre-wrap font-sans space-y-4">
                {selectedArticle.content}
              </div>

              {/* Footer CTA inside Modal */}
              <div className="mt-12 pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => {
                    const id = selectedArticle.id;
                    if (readArticles.includes(id)) {
                      setReadArticles(prev => prev.filter(item => item !== id));
                    } else {
                      setReadArticles(prev => [...prev, id]);
                    }
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold border transition-all ${
                    readArticles.includes(selectedArticle.id)
                      ? 'bg-green-600 border-green-500 text-white'
                      : 'bg-white text-purple-950 border-white'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 fill-current" />
                  {readArticles.includes(selectedArticle.id) ? 'Article Read!' : 'Mark Article as Finished'}
                </button>

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="rounded-xl border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 px-5 py-3 text-sm font-bold"
                >
                  Close Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
