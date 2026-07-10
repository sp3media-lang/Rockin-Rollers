import React, { useState } from 'react';
import { Camera, Heart, Eye, X, ZoomIn, Award, Sparkles } from 'lucide-react';
import { GalleryItem } from '../types';
import { GALLERY_ITEMS } from '../data/rockinData';

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedIds.includes(id)) {
      setLikedIds(prev => prev.filter(item => item !== id));
    } else {
      setLikedIds(prev => [...prev, id]);
    }
  };

  const filteredItems = activeTab === 'All'
    ? items
    : items.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-wider mb-3">
            <Camera className="w-4 h-4 text-purple-400" />
            Visual Rockers Showcase
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            Skating <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Photo Gallery</span>
          </h2>
          <p className="text-zinc-400 max-w-lg mt-2 text-sm md:text-base">
            Take a look at our roller gear, midnight jam roll-outs, and smiling punk-rock skater community!
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['All', 'Skates', 'Sessions', 'Vibe'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-mono font-bold border transition-all shrink-0 ${
                activeTab === tab
                  ? 'bg-purple-600 text-white border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                  : 'bg-zinc-900/60 text-zinc-400 border-white/5 hover:border-white/10 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Polaroid/Vinyl Sleeve Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => {
          const isLiked = likedIds.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group cursor-pointer relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/40 shadow-xl"
            >
              {/* Image Frame with vinyl record sliding out slightly on hover! */}
              <div className="relative overflow-hidden aspect-4/3 rounded-2xl bg-zinc-900 mb-4 flex items-center justify-center">
                
                {/* Real custom-generated image */}
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />

                {/* Glass Hover Overlay */}
                <div className="absolute inset-0 bg-purple-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                  <div className="p-3 rounded-full bg-white text-purple-950 scale-75 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">Full Screen Play</span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur-md px-3 py-1 text-[9px] font-mono font-bold text-purple-300 uppercase tracking-wide">
                  {item.category}
                </div>
              </div>

              {/* Text Description */}
              <div className="px-1 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight truncate max-w-[200px]">
                    {item.alt}
                  </h3>
                  <p className="text-xs text-zinc-500 line-clamp-1 mt-1">
                    {item.caption}
                  </p>
                </div>

                {/* Love button */}
                <button
                  onClick={(e) => toggleLike(item.id, e)}
                  className={`p-2 rounded-xl border transition-all ${
                    isLiked
                      ? 'bg-pink-500/10 border-pink-500/30 text-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.2)]'
                      : 'bg-white/5 border-white/5 hover:border-white/10 text-zinc-500 hover:text-zinc-300'
                  }`}
                  title={isLiked ? "Unlike photo" : "Love photo"}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div 
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-zinc-950/95 backdrop-blur-md"
          onClick={() => setLightboxItem(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxItem(null)}
            className="absolute top-6 right-6 p-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Core Content Box */}
          <div 
            className="relative w-full max-w-4xl bg-purple-950 border-2 border-white rounded-3xl overflow-hidden p-3 md:p-4 shadow-[0_0_50px_rgba(168,85,247,0.3)] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Grill pattern */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(#3b0764_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

            <div className="relative z-10 aspect-video rounded-2xl overflow-hidden bg-zinc-950 border border-white/10">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="relative z-10 p-4 md:p-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-2">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-900/60 px-2.5 py-0.5 text-[10px] font-mono font-bold text-purple-200 uppercase mb-2">
                  <Sparkles className="w-3 h-3 text-purple-300" />
                  {lightboxItem.category}
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">{lightboxItem.alt}</h3>
                <p className="text-sm text-purple-200/80 mt-1 max-w-2xl">{lightboxItem.caption}</p>
              </div>

              {/* Heart count inside zoom */}
              <button
                onClick={(e) => toggleLike(lightboxItem.id, e)}
                className={`flex items-center gap-2 rounded-full py-2.5 px-5 font-bold border transition-all ${
                  likedIds.includes(lightboxItem.id)
                    ? 'bg-pink-500 border-pink-400 text-white shadow-[0_0_20px_rgba(236,72,153,0.3)] animate-pulse'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <Heart className={`w-4 h-4 ${likedIds.includes(lightboxItem.id) ? 'fill-current' : ''}`} />
                {likedIds.includes(lightboxItem.id) ? 'Faved!' : 'Like Photo'}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
