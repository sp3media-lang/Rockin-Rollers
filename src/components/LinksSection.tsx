import React, { useState, useEffect } from 'react';
import { ExternalLink, Check, Shield, Wrench, MapPin, Award, Compass, Sparkles, Flame } from 'lucide-react';
import { ImportantLink } from '../types';
import { IMPORTANT_LINKS } from '../data/rockinData';

export default function LinksSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  
  // Simulated progress percentage
  const progressPercent = Math.round((checkedIds.length / IMPORTANT_LINKS.length) * 100);

  // Load state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rockin_rollers_challenges');
    if (saved) {
      try {
        setCheckedIds(JSON.parse(saved));
      } catch (e) {
        // Safe fallback
      }
    }
  }, []);

  const handleToggle = (id: string) => {
    const updated = checkedIds.includes(id)
      ? checkedIds.filter(item => item !== id)
      : [...checkedIds, id];
    
    setCheckedIds(updated);
    localStorage.setItem('rockin_rollers_challenges', JSON.stringify(updated));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className="w-6 h-6 text-emerald-400" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-amber-400" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-pink-400" />;
      case 'Award': return <Award className="w-6 h-6 text-yellow-400" />;
      case 'Compass': return <Compass className="w-6 h-6 text-sky-400" />;
      default: return <Compass className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <section id="links" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: List of Links (Bento cards) */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-wider mb-3">
              <Compass className="w-4 h-4 text-purple-400" />
              Skaters Handbook
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
              Important <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Resources</span>
            </h2>
            <p className="text-zinc-400 mt-2 text-sm md:text-base">
              The essential link tree to keep you safe, rolling, and skating to your fullest rock potential. Click on any link to view tutorial playlists or maps!
            </p>
          </div>

          <div className="space-y-4 pt-4">
            {IMPORTANT_LINKS.map((link) => {
              const isChecked = checkedIds.includes(link.id);
              return (
                <div
                  key={link.id}
                  className={`group relative overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    isChecked
                      ? 'bg-purple-900/10 border-purple-500/30 shadow-md'
                      : 'bg-zinc-950/60 border-white/5 hover:border-white/10 hover:bg-zinc-900/50'
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    {/* Floating Icon Wrapper */}
                    <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      {getIcon(link.iconName)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white uppercase tracking-tight flex items-center gap-2 group-hover:text-purple-300 transition-colors">
                        {link.title}
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-purple-400 transition-colors" />
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed mt-1">
                        {link.description}
                      </p>
                    </div>
                  </div>

                  {/* Complete Button (Checkmark) */}
                  <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-between sm:justify-start pt-3 sm:pt-0 border-t sm:border-t-0 border-white/5">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-white/5 border border-white/10 text-white font-mono font-bold text-[10px] uppercase py-1.5 px-3 hover:bg-white/15 transition-all text-center flex-1 sm:flex-initial"
                    >
                      Visit Guide
                    </a>

                    <button
                      onClick={() => handleToggle(link.id)}
                      className={`h-8 w-8 rounded-full border transition-all flex items-center justify-center ${
                        isChecked
                          ? 'bg-purple-600 border-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                          : 'bg-transparent border-zinc-700 text-transparent hover:border-zinc-500 hover:text-zinc-600'
                      }`}
                    >
                      <Check className="w-4 h-4 text-white font-bold" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Skaters Progress/Interactive Challenge Card */}
        <div className="lg:col-span-5 lg:mt-12">
          <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-purple-950 p-6 md:p-8 shadow-[0_0_40px_rgba(168,85,247,0.25)] text-white">
            {/* Grill grid texture */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(#3b0764_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              <div className="flex items-center gap-2">
                <Flame className="w-6 h-6 text-pink-400 animate-bounce" />
                <h3 className="font-display text-lg tracking-wider text-purple-200">Rookie-to-Rockstar</h3>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono font-bold uppercase tracking-wide">
                  <span>Skate Milestones Completed</span>
                  <span className="text-purple-300 font-extrabold">{checkedIds.length} / {IMPORTANT_LINKS.length}</span>
                </div>
                
                {/* Progress Bar */}
                <div className="h-3 w-full rounded-full bg-zinc-950 overflow-hidden border border-white/10">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-white transition-all duration-500" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                
                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 pt-1">
                  <span>Start Rolling</span>
                  <span className="text-purple-400 font-bold">{progressPercent}% Mastery</span>
                  <span>Rock Royalty</span>
                </div>
              </div>

              <div className="h-px w-full bg-white/10" />

              {/* Skill level badges */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-purple-200">Earned Skater Titles</h4>
                
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-zinc-950/50 border border-white/5">
                    <span className="font-bold flex items-center gap-1.5 text-zinc-300">
                      🛹 Wobbly Walker <span className="text-[10px] font-mono text-zinc-500 font-normal">(0-1 Steps)</span>
                    </span>
                    <span className={`text-[10px] font-mono font-bold rounded px-1.5 py-0.5 ${checkedIds.length >= 0 ? 'bg-zinc-800 text-zinc-400' : 'text-zinc-600'}`}>
                      {checkedIds.length >= 0 ? 'ACTIVE' : 'LOCKED'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-zinc-950/50 border border-white/5">
                    <span className="font-bold flex items-center gap-1.5 text-zinc-200">
                      ⚡ Asphalt Cruiser <span className="text-[10px] font-mono text-zinc-500 font-normal">(2-3 Steps)</span>
                    </span>
                    <span className={`text-[10px] font-mono font-bold rounded px-1.5 py-0.5 ${checkedIds.length >= 2 ? 'bg-purple-900/60 text-purple-300 border border-purple-500/30' : 'text-zinc-600'}`}>
                      {checkedIds.length >= 2 ? 'ACTIVE' : 'LOCKED'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-zinc-950/50 border border-white/5">
                    <span className="font-bold flex items-center gap-1.5 text-white">
                      🔥 Urethane Overlord <span className="text-[10px] font-mono text-zinc-500 font-normal">(4-5 Steps)</span>
                    </span>
                    <span className={`text-[10px] font-mono font-bold rounded px-1.5 py-0.5 ${checkedIds.length >= 4 ? 'bg-pink-900/60 text-pink-300 border border-pink-500/30 animate-pulse' : 'text-zinc-600'}`}>
                      {checkedIds.length >= 4 ? 'ACTIVE' : 'LOCKED'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] font-mono leading-relaxed text-purple-300 text-center bg-zinc-950/40 p-3 rounded-xl border border-white/5 mt-4">
                🔥 Checklist items persist on your browser! Tick off each milestone once you click and complete the resource or video guide!
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
