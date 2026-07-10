import React, { useState, useEffect } from 'react';
import { Megaphone, Calendar, User, Heart, Plus, X, Sparkles, Filter, CheckCircle2, Search } from 'lucide-react';
import { NewsItem } from '../types';
import { INITIAL_NEWS } from '../data/rockinData';

export default function NewsSection() {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<'Event' | 'Announcement' | 'Meetup' | 'Jam'>('Meetup');
  const [content, setContent] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  // Load news from localStorage or initial constant
  useEffect(() => {
    const saved = localStorage.getItem('rockin_rollers_news');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // If they have fewer news items (e.g. from the previous run), merge or overwrite so they get all 20 news items
        if (parsed.length < INITIAL_NEWS.length) {
          setNewsList(INITIAL_NEWS);
          localStorage.setItem('rockin_rollers_news', JSON.stringify(INITIAL_NEWS));
        } else {
          setNewsList(parsed);
        }
      } catch (e) {
        setNewsList(INITIAL_NEWS);
      }
    } else {
      setNewsList(INITIAL_NEWS);
    }
  }, []);

  const saveNews = (updated: NewsItem[]) => {
    setNewsList(updated);
    localStorage.setItem('rockin_rollers_news', JSON.stringify(updated));
  };

  const handleLike = (id: string) => {
    const updated = newsList.map(item => {
      if (item.id === id) {
        return { ...item, likes: item.likes + 1 };
      }
      return item;
    });
    saveNews(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !author) return;

    const newItem: NewsItem = {
      id: `news-${Date.now()}`,
      title,
      content,
      category,
      author,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      likes: 0
    };

    const updated = [newItem, ...newsList];
    saveNews(updated);
    
    // Reset Form
    setTitle('');
    setAuthor('');
    setCategory('Meetup');
    setContent('');
    setSuccessMsg(true);
    
    setTimeout(() => {
      setSuccessMsg(false);
      setShowAddForm(false);
    }, 2000);
  };

  // Filter & Search Logic
  const filteredNews = newsList.filter(item => {
    const matchesCategory = selectedFilter === 'All' ? true : item.category === selectedFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Reset pagination when search or filter changes
  useEffect(() => {
    setVisibleCount(6);
  }, [selectedFilter, searchQuery]);

  const categories: ('All' | 'Meetup' | 'Jam' | 'Event' | 'Announcement')[] = [
    'All', 'Meetup', 'Jam', 'Event', 'Announcement'
  ];

  const getTagStyle = (cat: string) => {
    switch (cat) {
      case 'Meetup': return 'bg-purple-900/40 border-purple-400 text-purple-200';
      case 'Jam': return 'bg-pink-900/40 border-pink-400 text-pink-200';
      case 'Event': return 'bg-orange-900/40 border-orange-400 text-orange-200';
      case 'Announcement': return 'bg-blue-900/40 border-blue-400 text-blue-200';
      default: return 'bg-zinc-800 border-zinc-600 text-zinc-300';
    }
  };

  return (
    <section id="news" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      {/* Visual Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-wider mb-3">
            <Megaphone className="w-4 h-4 text-purple-400 animate-pulse" />
            Rolling Announcements
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            Skaters <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">News Feed</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mt-2 text-sm md:text-base">
            Showing {filteredNews.length} articles on quad skaters & inline speed rollers. Stay up to date with community rides, rink jam schedules, skate lessons, and rink roll-outs!
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-5 transition-transform active:scale-95 shadow-[0_0_20px_rgba(168,85,247,0.4)] cursor-pointer"
        >
          {showAddForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showAddForm ? 'Close Board' : 'Report Skate News'}
        </button>
      </div>

      {/* Add News Panel (Collapsible) */}
      {showAddForm && (
        <div className="mb-12 rounded-3xl border-2 border-dashed border-purple-500/50 bg-zinc-950/70 p-6 md:p-8 backdrop-blur-xl animate-fade-in relative overflow-hidden">
          {successMsg ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 className="w-16 h-16 text-green-400 mb-4 animate-bounce" />
              <h3 className="text-xl font-bold text-white mb-2">News Broadcasted!</h3>
              <p className="text-zinc-400">Your update has been pinned on the Rockers news board.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-bold text-white uppercase font-mono">Broadcast Roller News</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-purple-300 mb-2">Title of Event / News</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Midnight Speedway Skate Attack"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-purple-300 mb-2">Reporter Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Wheelie Nelson"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-purple-300 mb-2">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                    >
                      <option value="Meetup">Meetup</option>
                      <option value="Jam">Jam Session</option>
                      <option value="Event">Event</option>
                      <option value="Announcement">Announcement</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-purple-300 mb-2">News Details & Meet Details</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your news or skate meetup. Where is it? What time? What gears are needed?"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 text-sm font-bold text-white hover:opacity-90 active:scale-95 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] cursor-pointer"
                >
                  Publish to Feed
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Filter Tabs & Search Bar Container */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
        
        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide shrink-0">
          <Filter className="w-4 h-4 text-purple-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-mono font-bold border transition-all cursor-pointer shrink-0 ${
                selectedFilter === cat
                  ? 'bg-white text-purple-950 border-white font-extrabold shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                  : 'bg-zinc-950/60 text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Live Search Input */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-purple-400" />
          </div>
          <input
            type="text"
            placeholder="Search Roller or Inline news..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-white/10 bg-zinc-900/50 pl-10 pr-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-3 flex items-center text-zinc-500 hover:text-white text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* News Feed Cards Layout */}
      {filteredNews.length === 0 ? (
        <div className="rounded-3xl border border-white/5 bg-zinc-900/20 p-12 text-center text-zinc-500 font-mono text-xs">
          No skate news matches your search or filter "{selectedFilter}".
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.slice(0, visibleCount).map((news) => (
              <div
                key={news.id}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/60 p-6 md:p-8 backdrop-blur-md shadow-xl flex flex-col justify-between hover:border-purple-500/30 transition-all hover:-translate-y-1 duration-300 group"
              >
                {/* Rock edge visual cue */}
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 via-pink-500 to-transparent opacity-40" />

                <div>
                  {/* Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className={`inline-block px-3 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${getTagStyle(news.category)}`}>
                      {news.category}
                    </span>
                    
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      {news.date}
                    </div>
                  </div>

                  {/* News Title */}
                  <h3 className="text-lg md:text-xl font-bold text-white tracking-tight uppercase group-hover:text-purple-300 transition-colors mb-3 line-clamp-2 leading-tight">
                    {news.title}
                  </h3>

                  {/* News Paragraph */}
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-6 whitespace-pre-wrap line-clamp-4">
                    {news.content}
                  </p>
                </div>

                {/* Author & Likes footer row */}
                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                  <div className="flex items-center gap-2 text-[10px] md:text-xs text-zinc-400 font-mono">
                    <div className="h-6 w-6 rounded-full bg-purple-900/60 border border-purple-400 flex items-center justify-center font-bold text-purple-200 uppercase shrink-0">
                      {news.author.charAt(0)}
                    </div>
                    <span className="truncate max-w-[120px]">By: {news.author}</span>
                  </div>

                  {/* Like Buttons */}
                  <button
                    onClick={() => handleLike(news.id)}
                    className="flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-pink-500/10 hover:border-pink-500/50 px-2.5 py-1 text-xs text-zinc-400 hover:text-pink-400 transition-all duration-300 cursor-pointer"
                  >
                    <Heart className="w-3 h-3 fill-current text-pink-500 group-hover:scale-125" />
                    <span className="font-mono font-bold text-white">{news.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Trigger */}
          {filteredNews.length > visibleCount && (
            <div className="text-center mt-12">
              <button
                onClick={() => setVisibleCount(prev => prev + 6)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/40 hover:bg-purple-900/60 text-purple-300 hover:text-white px-8 py-3.5 text-xs font-mono font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                Load More Skate News ({filteredNews.length - visibleCount} more)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
