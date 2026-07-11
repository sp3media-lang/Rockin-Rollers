import React, { useState } from 'react';
import { Flame, Instagram, Youtube, Facebook, Heart, CheckCircle2, Music, ExternalLink } from 'lucide-react';

export default function Footer() {
  const [followedPlatforms, setFollowedPlatforms] = useState<string[]>([]);
  
  const handleFollow = (platform: string) => {
    if (!followedPlatforms.includes(platform)) {
      setFollowedPlatforms(prev => [...prev, platform]);
    }
  };

  const socials = [
    { name: 'Instagram', handle: '@RockersInRollers', icon: Instagram, color: 'hover:text-pink-400 hover:border-pink-500/50' },
    { name: 'TikTok', handle: '@RockersInRollers', icon: Flame, color: 'hover:text-cyan-400 hover:border-cyan-500/50' },
    { name: 'Spotify Playlist', handle: 'Rockin\' Rollers Jam', icon: Music, color: 'hover:text-green-400 hover:border-green-500/50' },
    { name: 'YouTube', handle: 'Rockin Rollers TV', icon: Youtube, color: 'hover:text-red-400 hover:border-red-500/50' },
    { name: 'Facebook', handle: 'RockersInRollersClub', icon: Facebook, color: 'hover:text-blue-400 hover:border-blue-500/50' },
  ];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-zinc-950/70 pt-20 pb-10 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Social Media Stations Board */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-white bg-purple-950 p-8 md:p-12 shadow-[0_0_35px_rgba(168,85,247,0.2)] mb-16">
          {/* Background grill */}
          <div className="absolute inset-0 z-0 bg-[radial-gradient(#3b0764_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Social Left Side Text */}
            <div className="lg:col-span-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/30 bg-pink-950/40 px-3 py-1 text-xs font-mono font-bold text-pink-300 uppercase tracking-wider mb-3">
                <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 animate-pulse" />
                Follow the Roll
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase leading-none">
                Get <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Social</span>
              </h2>
              <p className="text-purple-200 mt-2 text-sm max-w-sm leading-relaxed">
                We broadcast live street skate locations, post video gear reviews, and compile massive classic rock skating playlists. Follow us and tap the follow validation button!
              </p>
            </div>

            {/* Social Grid Channels */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socials.map((social) => {
                const isFollowed = followedPlatforms.includes(social.name);
                return (
                  <div
                    key={social.name}
                    className={`flex items-center justify-between p-4 rounded-2xl border bg-zinc-950/60 transition-all ${
                      isFollowed
                        ? 'border-green-500/40 bg-green-950/10'
                        : 'border-white/5 hover:bg-zinc-900/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Social Icon wrapper */}
                      <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                        <social.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white font-mono uppercase tracking-wider flex items-center gap-1">
                          {social.name}
                        </div>
                        <div className="text-[10px] text-zinc-400 font-mono">
                          {social.handle}
                        </div>
                      </div>
                    </div>

                    {/* Follow Action */}
                    <button
                      onClick={() => handleFollow(social.name)}
                      className={`text-[10px] font-mono font-bold uppercase rounded-lg py-1.5 px-3 border transition-all ${
                        isFollowed
                          ? 'bg-green-500/20 border-green-500/40 text-green-300 flex items-center gap-1'
                          : 'bg-white text-purple-950 border-white hover:bg-purple-100 active:scale-95'
                      }`}
                    >
                      {isFollowed ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                          FAVED
                        </>
                      ) : (
                        'FOLLOW'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Brand Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-8 border-t border-white/5 mt-12">
          
          <div className="md:col-span-6">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-pink-500">
                <Flame className="h-4.5 w-4.5 text-white" />
              </div>
              <span className="font-display text-lg tracking-widest text-white uppercase">
                Rockers <span className="text-purple-400 font-extrabold font-sans">in</span> Rollers
              </span>
            </a>
            
            <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-sm">
              We design retro skater vibes and organize local street roller sessions. Run by a crew of vintage leather junkies, roller skate choreographers, and classic punk enthusiasts. Strap up, dial the sound, and let the wheels spin!
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-white font-bold text-xs font-mono uppercase tracking-widest mb-6">Navigations</h3>
            <ul className="space-y-3 font-mono text-xs font-bold text-zinc-400">
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors uppercase">Home</a>
              </li>
              <li>
                <a href="#news" className="hover:text-purple-400 transition-colors uppercase">News</a>
              </li>
              <li>
                <a href="#articles" className="hover:text-purple-400 transition-colors uppercase">Articles</a>
              </li>
              <li>
                <a href="#events" className="hover:text-purple-400 transition-colors uppercase">Events</a>
              </li>
              <li>
                <a href="#articles" className="hover:text-purple-400 transition-colors uppercase">Tutorials</a>
              </li>
              <li>
                <a href="#rinks" className="hover:text-purple-400 transition-colors uppercase">List of Rinks</a>
              </li>
              <li>
                <a href="#forum" className="hover:text-purple-400 transition-colors uppercase">Forum</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-purple-400 transition-colors uppercase">Gallery</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-400 transition-colors uppercase">Contact</a>
              </li>
            </ul>
          </div>

          <div id="contact" className="md:col-span-3 border-t md:border-t-0 md:border-l border-white/5 md:pl-6 pt-6 md:pt-0">
            <h3 className="text-white font-bold text-xs font-mono uppercase tracking-widest mb-6">Contact & Locations</h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-mono mb-4">
              <span className="text-purple-400 block font-bold mb-1">Email the Crew:</span>
              roll@rockersinrollers.com
            </p>
            <p className="text-zinc-400 text-xs leading-relaxed font-mono">
              <span className="text-pink-400 block font-bold mb-1">The Wood Floor Arena:</span>
              404 Arena Boulevard<br />
              Sunset Coast, CA 90210
            </p>
            <div className="text-[10px] text-purple-400 font-mono font-bold mt-4">
              🚨 Every Wednesday at 6:30 PM: Sunset Boardwalk cruise!
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 mt-8 border-t border-white/5 text-xs text-zinc-500 font-mono">
          <p>© {new Date().getFullYear()} Rockers in Rollers Skating Syndicate. All wheels spinning.</p>
          <div className="flex items-center gap-1.5 mt-4 md:mt-0">
            <span>Powered by</span>
            <span className="text-white font-bold">Rock N' Roll Spirit 🤘</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
