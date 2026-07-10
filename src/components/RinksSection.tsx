import React, { useState, useEffect } from 'react';
import { MapPin, Star, Award, Compass, Ticket, Disc, Filter, ArrowUpRight, Flame } from 'lucide-react';

interface SkateRink {
  id: string;
  name: string;
  type: 'Indoor Rink' | 'Outdoor Trail' | 'Skatepark';
  location: string;
  floorType: string;
  rentals: string;
  musicVibe: string;
  rating: number; // default avg
  voteCount: number;
  entryPrice: string;
  mapsUrl: string;
}

const INITIAL_RINKS: SkateRink[] = [
  {
    id: "rink-1",
    name: "Classic Arena Roller Rink",
    type: "Indoor Rink",
    location: "404 Arena Boulevard, Downtown",
    floorType: "Solid Canadian Rock Maple Wood (Freshly Sanded!)",
    rentals: "Vibe Quad Skates & High-performance Inline Blades",
    musicVibe: "80s Rock, Glam Punk & Disco Beats",
    rating: 4.8,
    voteCount: 142,
    entryPrice: "$12 Entry / $5 Rentals",
    mapsUrl: "https://www.google.com/maps/search/roller+skating+rink"
  },
  {
    id: "rink-2",
    name: "Pacific Coastline Boardwalk Trail",
    type: "Outdoor Trail",
    location: "Seaside Boulevard, Sunny Coastline",
    floorType: "Smooth Sealed Asphalt & Concrete Pathways",
    rentals: "No rentals available (Mobile tune-up van nearby)",
    musicVibe: "Local Buskers, Mobile DJ Rigs & Sea Waves",
    rating: 4.9,
    voteCount: 218,
    entryPrice: "Free Public Access",
    mapsUrl: "https://www.google.com/maps/search/beach+boardwalk"
  },
  {
    id: "rink-3",
    name: "Central Ramp & Skate Bowl Plaza",
    type: "Skatepark",
    location: "128 Skate Park Ave, West Hills",
    floorType: "Sanded Polished Concrete & Coping Steel Ramps",
    rentals: "No rentals (Helmet and safety gear required)",
    musicVibe: "Heavy Metal, Skate Punk & Live DJ Sets",
    rating: 4.6,
    voteCount: 89,
    entryPrice: "Free Public Access",
    mapsUrl: "https://www.google.com/maps/search/skate+park"
  },
  {
    id: "rink-4",
    name: "Cosmic Glow Disco Dome",
    type: "Indoor Rink",
    location: "786 Galaxy Parkway, East District",
    floorType: "High-Grip Polyurethane Neon Sealed Floor",
    rentals: "Retro Quad Skates (LED glowing wheels available)",
    musicVibe: "70s Funk, Cosmic Synthwave & Electronic Rock",
    rating: 4.7,
    voteCount: 105,
    entryPrice: "$15 Entry (Rentals Included)",
    mapsUrl: "https://www.google.com/maps/search/roller+disco+rink"
  },
  {
    id: "rink-5",
    name: "The Asphalt speed loop",
    type: "Outdoor Trail",
    location: "Centennial Park Loop Road, Northside",
    floorType: "Coarse Flat Asphalt Lane (Perfect for Inline Speed!)",
    rentals: "Speed Inline Skate rental trailer on Saturdays",
    musicVibe: "Skaters individual playlist beats",
    rating: 4.5,
    voteCount: 64,
    entryPrice: "Free Public Access",
    mapsUrl: "https://www.google.com/maps/search/scenic+bike+and+skate+path"
  }
];

export default function RinksSection() {
  const [rinks, setRinks] = useState<SkateRink[]>([]);
  const [selectedType, setSelectedType] = useState<string>('All');
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});

  useEffect(() => {
    // Load state
    const savedRatings = localStorage.getItem('rockin_rollers_user_rink_ratings');
    if (savedRatings) {
      try {
        setUserRatings(JSON.parse(savedRatings));
      } catch (e) {}
    }

    const savedRinks = localStorage.getItem('rockin_rollers_rinks');
    if (savedRinks) {
      try {
        setRinks(JSON.parse(savedRinks));
      } catch (e) {
        setRinks(INITIAL_RINKS);
      }
    } else {
      setRinks(INITIAL_RINKS);
      localStorage.setItem('rockin_rollers_rinks', JSON.stringify(INITIAL_RINKS));
    }
  }, []);

  const handleRateRink = (rinkId: string, starRating: number) => {
    // Record rating to prevent multiple votes if they want, but update average
    const currentRating = userRatings[rinkId];
    
    // Only update if they haven't rated, or if they change rating
    const updatedUserRatings = { ...userRatings, [rinkId]: starRating };
    setUserRatings(updatedUserRatings);
    localStorage.setItem('rockin_rollers_user_rink_ratings', JSON.stringify(updatedUserRatings));

    const updatedRinks = rinks.map(rink => {
      if (rink.id === rinkId) {
        const hasVotedBefore = !!currentRating;
        const newVoteCount = hasVotedBefore ? rink.voteCount : rink.voteCount + 1;
        // Simple recalculation of fake moving average for playful state
        const originalSum = rink.rating * rink.voteCount;
        const newSum = hasVotedBefore 
          ? originalSum - currentRating + starRating
          : originalSum + starRating;
        const newAvg = parseFloat((newSum / newVoteCount).toFixed(1));

        return {
          ...rink,
          voteCount: newVoteCount,
          rating: newAvg
        };
      }
      return rink;
    });

    setRinks(updatedRinks);
    localStorage.setItem('rockin_rollers_rinks', JSON.stringify(updatedRinks));
  };

  const filteredRinks = rinks.filter(rink => {
    if (selectedType === 'All') return true;
    if (selectedType === 'Indoor') return rink.type === 'Indoor Rink';
    if (selectedType === 'Outdoor') return rink.type === 'Outdoor Trail';
    if (selectedType === 'Parks') return rink.type === 'Skatepark';
    return true;
  });

  return (
    <section id="rinks" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-wider mb-3">
            <Compass className="w-4 h-4 text-purple-400" />
            Asphalt & Timber Directory
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            Roller Rinks & <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Hotspots</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mt-2 text-sm md:text-base">
            Looking for smooth wood, fresh lacquer, or scenic boardwalks? Explore the ultimate local spots vetted by the Rockers in Rollers crew.
          </p>
        </div>

        {/* Filter Navigation buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide w-full lg:w-auto shrink-0">
          <Filter className="w-4 h-4 text-purple-400 shrink-0 mr-1" />
          {['All', 'Indoor', 'Outdoor', 'Parks'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`rounded-full px-4 py-1.5 text-xs font-mono font-bold border transition-all cursor-pointer shrink-0 ${
                selectedType === type
                  ? 'bg-white text-purple-950 border-white font-extrabold shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                  : 'bg-zinc-950/60 text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {type === 'Parks' ? 'Skateparks' : type + ' Spots'}
            </button>
          ))}
        </div>
      </div>

      {/* Rinks Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredRinks.map((rink) => {
          const userStars = userRatings[rink.id] || 0;

          return (
            <div
              key={rink.id}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/60 p-6 md:p-8 backdrop-blur-md shadow-xl hover:border-purple-500/30 transition-all hover:-translate-y-1 duration-300 flex flex-col justify-between group"
            >
              {/* Top border decoration */}
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 via-pink-500 to-transparent opacity-40" />

              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-block px-3 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${
                    rink.type === 'Indoor Rink'
                      ? 'bg-purple-900/40 text-purple-200 border-purple-500/30'
                      : rink.type === 'Outdoor Trail'
                      ? 'bg-pink-900/40 text-pink-200 border-pink-500/30'
                      : 'bg-orange-900/40 text-orange-200 border-orange-500/30'
                  }`}>
                    {rink.type}
                  </span>
                  
                  <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full text-xs font-mono">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="text-white font-bold">{rink.rating}</span>
                    <span className="text-zinc-500 text-[10px]">({rink.voteCount} votes)</span>
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight uppercase group-hover:text-purple-300 transition-colors mb-2 leading-none">
                  {rink.name}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono mb-6">
                  <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>{rink.location}</span>
                </div>

                {/* Specific features list */}
                <div className="space-y-3 mb-8 border-t border-white/5 pt-4 text-xs font-mono text-zinc-300">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <span className="text-purple-400 font-bold block text-[10px] uppercase">Timber / Surface</span>
                      <p className="text-zinc-300 text-xs mt-0.5">{rink.floorType}</p>
                    </div>
                    <div>
                      <span className="text-pink-400 font-bold block text-[10px] uppercase">Music Vibe</span>
                      <p className="text-zinc-300 text-xs mt-0.5">{rink.musicVibe}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/5">
                    <div>
                      <span className="text-cyan-400 font-bold block text-[10px] uppercase">Skate Rentals</span>
                      <p className="text-zinc-300 text-xs mt-0.5">{rink.rentals}</p>
                    </div>
                    <div>
                      <span className="text-orange-400 font-bold block text-[10px] uppercase">Access Cost</span>
                      <p className="text-zinc-300 text-xs mt-0.5">{rink.entryPrice}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bottom row */}
              <div className="border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-4">
                {/* Rate interactive component */}
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-500">Your Rating Vibe</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRateRink(rink.id, star)}
                        className="transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                        title={`Rate ${star} Stars`}
                      >
                        <Star className={`w-4 h-4 ${
                          star <= (userStars || 0)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-zinc-600 hover:text-yellow-400/50'
                        }`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Google Maps link button */}
                <a
                  href={rink.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-white transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  Get Directions
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
