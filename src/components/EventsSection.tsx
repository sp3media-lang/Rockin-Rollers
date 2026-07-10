import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Heart, Share2, Sparkles, Check, Clock, Plus, Flame } from 'lucide-react';

interface SkateEvent {
  id: string;
  title: string;
  dateStr: string;
  time: string;
  location: string;
  description: string;
  attendees: number;
  skateType: 'Quads' | 'Inlines' | 'Mixed';
  category: string;
}

const INITIAL_EVENTS: SkateEvent[] = [
  {
    id: "evt-1",
    title: "Wednesday Night Neon Boardwalk Cruise",
    dateStr: "2026-07-15",
    time: "6:30 PM - 9:00 PM",
    location: "Pacific Boulevard Boardwalk",
    description: "Our signature mid-week roll! Wear glow gear, neon laces, and bring your heavy rock attitude. DJ Jax is spinning via mobile rigs.",
    attendees: 48,
    skateType: "Mixed",
    category: "Street Roll"
  },
  {
    id: "evt-2",
    title: "Friday Night Retro Glam Disco Bash",
    dateStr: "2026-07-17",
    time: "8:00 PM - 11:30 PM",
    location: "Arena Skate Rink",
    description: "A 70s & 80s glam rock night. Get free purple fluorescent laces if you wear leather jackets, fringe, or dynamic retro facepaint.",
    attendees: 112,
    skateType: "Quads",
    category: "Disco Party"
  },
  {
    id: "evt-3",
    title: "Sunset 5km Inline Speed Duel",
    dateStr: "2026-07-19",
    time: "5:30 PM - 7:30 PM",
    location: "Sunset Coastal Track",
    description: "High speed race for speed skates, aggressive, or tri-blades. Smooth newly sealed asphalt. Full protective pads required.",
    attendees: 34,
    skateType: "Inlines",
    category: "Race"
  },
  {
    id: "evt-4",
    title: "DIY Punk Patches & Bearing Wash Workshop",
    dateStr: "2026-07-22",
    time: "7:00 PM - 9:30 PM",
    location: "The Skate Lab Garage",
    description: "Learn how to wash, grease, and tune bearings. We also supply silver pyramid studs, denim rock patches, and custom leather paints.",
    attendees: 21,
    skateType: "Mixed",
    category: "Workshop"
  },
  {
    id: "evt-5",
    title: "Midnight Moonlit Expressway Glide",
    dateStr: "2026-07-25",
    time: "11:00 PM - 1:00 AM",
    location: "Coastal Highway Scenic Overlook",
    description: "A silent, starry cruise on a completely closed coastal path. Mandatory front headlights and bright back reflectors.",
    attendees: 57,
    skateType: "Mixed",
    category: "Night Cruise"
  }
];

export default function EventsSection() {
  const [events, setEvents] = useState<SkateEvent[]>([]);
  const [rsvps, setRsvps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Load RSVPs and events from local storage
    const savedRSVPs = localStorage.getItem('rockin_rollers_rsvps');
    if (savedRSVPs) {
      try {
        setRsvps(JSON.parse(savedRSVPs));
      } catch (e) {}
    }

    const savedEvents = localStorage.getItem('rockin_rollers_events');
    if (savedEvents) {
      try {
        setEvents(JSON.parse(savedEvents));
      } catch (e) {
        setEvents(INITIAL_EVENTS);
      }
    } else {
      setEvents(INITIAL_EVENTS);
      localStorage.setItem('rockin_rollers_events', JSON.stringify(INITIAL_EVENTS));
    }
  }, []);

  const toggleRSVP = (eventId: string) => {
    const isRSVPed = rsvps[eventId];
    const updatedRSVPs = { ...rsvps, [eventId]: !isRSVPed };
    setRsvps(updatedRSVPs);
    localStorage.setItem('rockin_rollers_rsvps', JSON.stringify(updatedRSVPs));

    // Update attendee counts
    const updatedEvents = events.map(evt => {
      if (evt.id === eventId) {
        return {
          ...evt,
          attendees: isRSVPed ? evt.attendees - 1 : evt.attendees + 1
        };
      }
      return evt;
    });
    setEvents(updatedEvents);
    localStorage.setItem('rockin_rollers_events', JSON.stringify(updatedEvents));
  };

  const getSkateBadgeStyle = (type: string) => {
    switch (type) {
      case 'Quads': return 'bg-purple-900/40 text-purple-300 border-purple-500/30';
      case 'Inlines': return 'bg-pink-900/40 text-pink-300 border-pink-500/30';
      default: return 'bg-cyan-900/40 text-cyan-300 border-cyan-500/30';
    }
  };

  return (
    <section id="events" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      {/* Visual Header */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-wider mb-3">
          <Calendar className="w-4 h-4 text-purple-400" />
          Rally Timeline
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
          Upcoming <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Skate Events</span>
        </h2>
        <p className="text-zinc-400 text-sm md:text-base max-w-lg mx-auto mt-2">
          Strap on your gear, sync up with the collective, and RSVP to lock in your slot on the next heavy roll!
        </p>
      </div>

      {/* Events Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((evt) => {
          const isGoing = rsvps[evt.id] || false;
          
          // Format date beautifully
          const formattedDate = new Date(evt.dateStr).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });

          return (
            <div
              key={evt.id}
              className={`relative overflow-hidden rounded-3xl border-2 transition-all duration-300 flex flex-col justify-between ${
                isGoing
                  ? 'border-purple-500 bg-purple-950/40 shadow-[0_0_25px_rgba(168,85,247,0.2)]'
                  : 'border-white/10 bg-zinc-950/60 hover:border-white/25'
              }`}
            >
              {/* Glowing decorative indicator */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${
                isGoing ? 'from-purple-500 to-pink-500' : 'from-purple-900 to-zinc-900'
              }`} />

              <div className="p-6 md:p-8">
                {/* Meta Row Badges */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-400 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/20">
                    {evt.category}
                  </span>
                  <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border ${getSkateBadgeStyle(evt.skateType)}`}>
                    🛹 {evt.skateType}
                  </span>
                </div>

                {/* Event Title */}
                <h3 className="text-xl font-bold text-white tracking-tight leading-tight uppercase mb-4 hover:text-purple-300 transition-colors">
                  {evt.title}
                </h3>

                {/* Event Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono">
                    <Clock className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>{formattedDate} • {evt.time}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono">
                    <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                    <span className="truncate">{evt.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono">
                    <Users className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{evt.attendees} Skaters Signed Up</span>
                  </div>
                </div>

                {/* Event Description */}
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed whitespace-pre-wrap">
                  {evt.description}
                </p>
              </div>

              {/* Action Bar Footer */}
              <div className="px-6 pb-6 pt-2 mt-auto border-t border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <Flame className={`w-4 h-4 ${isGoing ? 'text-pink-500 animate-bounce' : 'text-zinc-600'}`} />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">
                    {isGoing ? "You're Going" : "Ready to rock?"}
                  </span>
                </div>

                <button
                  onClick={() => toggleRSVP(evt.id)}
                  className={`relative overflow-hidden rounded-xl px-5 py-2.5 text-xs font-mono font-extrabold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer hover:scale-[1.03] active:scale-95 ${
                    isGoing
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.4)]'
                      : 'bg-white text-purple-950 hover:bg-purple-100'
                  }`}
                >
                  {isGoing ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Going! 🤘
                    </>
                  ) : (
                    'RSVP Slot'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
