import React, { useState } from 'react';
import Header from './Header';
import SkateRadio from './SkateRadio';
import NewsSection from './NewsSection';
import EventsSection from './EventsSection';
import RinksSection from './RinksSection';
import ForumSection from './ForumSection';
import ArticlesSection from './ArticlesSection';
import GallerySection from './GallerySection';
import LinksSection from './LinksSection';
import Footer from './Footer';
import { HERO_ASSETS } from '../data/rockinData';
import { Flame, ArrowRight, Disc, Star, HelpCircle } from 'lucide-react';

export default function HeroDemo() {
  const [showWelcomeAlert, setShowWelcomeAlert] = useState(true);

  return (
    <div className="w-full min-h-screen bg-zinc-950 font-sans relative text-white overflow-x-hidden selection:bg-purple-600 selection:text-white">
      
      {/* Background static glow stars */}
      <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-purple-900/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-[40%] right-[5%] w-80 h-80 rounded-full bg-pink-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[80%] left-[10%] w-96 h-96 rounded-full bg-purple-950/20 blur-[150px] pointer-events-none" />

      {/* Floating Welcome Toast */}
      {showWelcomeAlert && (
        <div className="fixed bottom-6 left-6 z-50 max-w-sm rounded-2xl border-2 border-white bg-purple-950 p-4 shadow-2xl animate-bounce backdrop-blur-md">
          <div className="flex gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-pink-500 flex items-center justify-center font-bold text-white text-base">
              🤘
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-purple-300 uppercase">Radio FM Online</span>
                <button 
                  onClick={() => setShowWelcomeAlert(false)}
                  className="text-zinc-400 hover:text-white text-xs font-bold px-1"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs text-zinc-200 mt-1">
                Welcome to <strong className="text-white">Rockers in Rollers</strong>! Scroll down to play retro synth guitar riffs on our live Skate Radio FM!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <Header />

      {/* --- HERO BANNER SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Parallax Hero Image Backdrop with customized blend and mask */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_ASSETS.bgImage}
            alt="Rockers in Rollers Skate Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          {/* Edge gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-zinc-950/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-zinc-950" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 px-2">
          
          {/* Dynamic Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-white/95 bg-purple-950/80 px-4 py-1.5 backdrop-blur-md shadow-lg animate-float">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-[10px] md:text-xs font-mono font-extrabold uppercase tracking-widest text-white flex items-center gap-2">
              Wednesday Night Beach Jams Are Live
              <Flame className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" />
            </span>
          </div>

          {/* Super Sized Rock Display Heading */}
          <div className="space-y-4">
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight leading-none uppercase text-white drop-shadow-[0_5px_15px_rgba(168,85,247,0.4)]">
              Rockers <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-white bg-clip-text text-transparent">
                In Rollers
              </span>
            </h1>
            <p className="font-mono text-xs sm:text-sm md:text-base tracking-widest text-purple-300 uppercase font-bold">
              {HERO_ASSETS.tagline}
            </p>
          </div>

          {/* Description Block */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-300 leading-relaxed font-sans">
            {HERO_ASSETS.description}
          </p>

          {/* Call-to-Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#skate-radio"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-purple-100 px-8 py-4 text-sm font-bold text-purple-950 transition-all shadow-[0_5px_25px_rgba(255,255,255,0.25)] hover:scale-105 active:scale-95"
            >
              Tune Jam Radio FM
              <Disc className="w-4 h-4 text-purple-600 animate-spin" />
            </a>

            <a
              href="#news"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              See News Feed
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Quick Telemetry Bar */}
          <div className="pt-12 grid grid-cols-3 gap-4 max-w-lg mx-auto text-center border-t border-white/5">
            <div>
              <div className="text-xl md:text-2xl font-black text-white font-mono">150+</div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 mt-1">Skaters</div>
            </div>
            <div className="border-x border-white/5">
              <div className="text-xl md:text-2xl font-black text-white font-mono">60+</div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 mt-1">Riffs Synced</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-black text-white font-mono">100%</div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 mt-1">Playful Vibe</div>
            </div>
          </div>

        </div>
      </section>

      {/* --- INTEGRATED NEWS SECTION --- */}
      <div className="relative">
        <NewsSection />
      </div>

      {/* --- AMPlIFIED RADIO STATION SECTION --- */}
      <section id="radio-station" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-purple-950/60 border border-purple-500/30 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-widest mb-3">
            🛹 Interactive Synth Rigs
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            Skaters <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Amplifier Pad</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-md mx-auto mt-2">
            Click PLAY on our custom digital cassette deck to hear live rock rhythms, and use the knobs to alter the synthesizer frequencies!
          </p>
        </div>

        <SkateRadio />
      </section>

      {/* --- EVENTS SECTION --- */}
      <div className="relative">
        <EventsSection />
      </div>

      {/* --- RINKS SECTION --- */}
      <div className="relative">
        <RinksSection />
      </div>

      {/* --- FORUM SECTION --- */}
      <div className="relative">
        <ForumSection />
      </div>

      {/* --- MANUALS & ARTICLES SECTION --- */}
      <div className="relative">
        <ArticlesSection />
      </div>

      {/* --- PICTURE GRID SHOWCASE --- */}
      <div className="relative">
        <GallerySection />
      </div>

      {/* --- HANDBOOK & IMPORTANT LINKS SECTION --- */}
      <div className="relative">
        <LinksSection />
      </div>

      {/* --- SOCIAL MEDIA FOOTER --- */}
      <Footer />

    </div>
  );
}
