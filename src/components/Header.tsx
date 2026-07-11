import React, { useState } from 'react';
import { Flame, Menu, X, Sparkles, Star, Trophy, Heart, CheckCircle2, ChevronDown } from 'lucide-react';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileNewsOpen, setMobileNewsOpen] = useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joined, setJoined] = useState(false);
  const [email, setEmail] = useState('');
  const [skateStyle, setSkateStyle] = useState('Jam Skating');

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setJoined(true);
    setTimeout(() => {
      setJoined(false);
      setShowJoinModal(false);
      setEmail('');
    }, 2000);
  };

  const navItems: NavItem[] = [
    { label: 'Home', href: '#' },
    { 
      label: 'News', 
      href: '#news',
      children: [
        { label: 'Articles', href: '#articles' },
        { label: 'Gallery', href: '#gallery' },
      ]
    },
    { 
      label: 'Events', 
      href: '#events',
      children: [
        { label: 'List Of Rinks', href: '#rinks' },
      ]
    },
    { label: 'Tutorials', href: '#articles' },
    { label: 'Forum', href: '#forum' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex w-[95%] max-w-6xl items-center justify-between rounded-full border border-white/10 bg-zinc-950/60 px-6 py-3.5 backdrop-blur-xl shadow-2xl transition-all duration-300">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <Flame className="h-5 w-5 text-white transition-transform group-hover:scale-110 group-hover:rotate-12" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm md:text-base leading-none tracking-widest text-white uppercase">
              Rockers <span className="text-purple-400 font-extrabold font-sans">in</span> Rollers
            </span>
            <span className="text-[8px] font-mono font-bold tracking-widest text-zinc-500 uppercase leading-none mt-0.5">
              Est. 2026 / Skate Hard
            </span>
          </div>
        </a>

        {/* Links - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            if (item.children) {
              return (
                <div key={item.label} className="relative group py-1">
                  <a
                    href={item.href}
                    className="flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors relative"
                  >
                    {item.label}
                    <ChevronDown className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180 text-zinc-500 group-hover:text-white" />
                  </a>
                  {/* Dropdown Menu Bridge & Container */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 hidden group-hover:block z-50">
                    <div className="bg-zinc-950/95 border border-white/10 rounded-2xl py-2 px-1 w-44 backdrop-blur-xl shadow-2xl">
                      {item.children.map((subItem) => (
                        <a
                          key={subItem.label}
                          href={subItem.href}
                          className="block px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-purple-400 after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button 
            onClick={() => setShowJoinModal(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-purple-50 text-xs font-mono font-bold uppercase tracking-wider text-purple-950 py-2.5 px-5 transition-transform active:scale-95 shadow-[0_4px_15px_rgba(255,255,255,0.15)] hover:scale-105 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            Join Club
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-zinc-400 hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-24 z-40 mx-auto w-[92%] rounded-3xl border border-white/10 bg-zinc-950/95 p-6 backdrop-blur-2xl md:hidden animate-fade-in shadow-2xl">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => {
              const hasChildren = !!item.children;
              const isNews = item.label === 'News';
              const isEvents = item.label === 'Events';
              const isOpen = isNews ? mobileNewsOpen : isEvents ? mobileEventsOpen : false;
              const setIsOpen = isNews ? setMobileNewsOpen : isEvents ? setMobileEventsOpen : () => {};

              if (hasChildren) {
                return (
                  <div key={item.label} className="border-b border-white/5 py-1">
                    <div className="flex items-center justify-between w-full">
                      <a
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-300 hover:text-white py-2"
                      >
                        {item.label}
                      </a>
                      <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 text-zinc-400 hover:text-white focus:outline-none"
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-purple-400' : ''}`} />
                      </button>
                    </div>
                    {isOpen && (
                      <div className="pl-4 mt-1 mb-2 space-y-2 border-l border-purple-500/30 animate-fadeIn">
                        {item.children?.map((subItem) => (
                          <a
                            key={subItem.label}
                            href={subItem.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 hover:text-white py-1.5"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-300 hover:text-white py-2 border-b border-white/5"
                >
                  {item.label}
                </a>
              );
            })}
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setShowJoinModal(true);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-sm font-bold text-white py-3 mt-2 shadow-lg"
            >
              <Sparkles className="h-4 w-4" />
              Join the Crew
            </button>
          </div>
        </div>
      )}

      {/* Join Club Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md animate-fade-in">
          <div 
            className="relative w-full max-w-md rounded-3xl border-2 border-white bg-purple-950 p-6 md:p-8 shadow-[0_0_50px_rgba(168,85,247,0.35)] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 z-0 bg-[radial-gradient(#3b0764_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />

            <div className="relative z-10">
              {/* Close Button */}
              <button
                onClick={() => setShowJoinModal(false)}
                className="absolute top-0 right-0 p-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {joined ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-4 animate-bounce" />
                  <h3 className="text-2xl font-extrabold uppercase tracking-tight mb-2">Welcome to the Crew!</h3>
                  <p className="text-purple-200 text-sm">We've locked your spot. Prepare for the next roll-out broadcast!</p>
                </div>
              ) : (
                <form onSubmit={handleJoinSubmit} className="space-y-6">
                  <div className="text-center">
                    <Trophy className="w-10 h-10 text-yellow-400 mx-auto mb-3 animate-pulse" />
                    <h3 className="text-2xl font-extrabold uppercase tracking-tight">Skate with the Rockers</h3>
                    <p className="text-purple-200 text-xs mt-1">Get exclusive invitations to outdoor jams, gear deals, and underground rink nights.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase text-purple-300 mb-1.5">Skater Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. jimi@rollerskating.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase text-purple-300 mb-1.5">Your Skating Style</label>
                      <select
                        value={skateStyle}
                        onChange={(e) => setSkateStyle(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                      >
                        <option value="Jam Skating">Jam Skating / Disco Dancing</option>
                        <option value="Outdoor cruising">Outdoor cruising / Trail Rides</option>
                        <option value="Ramps & Stalls">Ramps & Stalls / Aggressive</option>
                        <option value="Just beginning">Just beginning / Beginner walker</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-white text-purple-950 font-bold py-3 text-sm hover:bg-purple-100 active:scale-95 transition-all shadow-[0_4px_20px_rgba(255,255,255,0.25)] uppercase tracking-wider"
                  >
                    Lock in Membership
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
