import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, PlusCircle, ThumbsUp, Search, ArrowLeft, 
  User, Calendar, ChevronRight, Image as ImageIcon, MessageCircle, 
  Wrench, ShoppingBag, Sparkles, Users, HelpCircle, ArrowRight,
  Filter, Shield, Check
} from 'lucide-react';

// Import the generated images
import skateFixImg from '../assets/images/skate_forum_fix_1783728284008.jpg';
import skateShopImg from '../assets/images/skate_forum_shop_1783728295447.jpg';
import skateTipsImg from '../assets/images/skate_forum_tips_1783728306043.jpg';
import skateMeetsImg from '../assets/images/skate_forum_meets_1783728316807.jpg';
import skateGeneralImg from '../assets/images/skate_forum_general_1783728327620.jpg';

interface Reply {
  id: string;
  author: string;
  badge: string;
  content: string;
  date: string;
}

interface Thread {
  id: string;
  category: string;
  title: string;
  author: string;
  badge: string;
  excerpt: string;
  content: string;
  date: string;
  upvotes: number;
  replies: Reply[];
  image: string;
}

const FORUM_CATEGORIES = [
  {
    id: 'how-to-fix',
    name: 'How to fix',
    description: 'Broke a lace? Squeaky bearings? Ask our local mechanics for tech tips.',
    icon: Wrench,
    image: skateFixImg,
    color: 'from-blue-600 to-purple-600',
    borderColor: 'border-blue-500/30'
  },
  {
    id: 'where-to-buy',
    name: 'Where To Buy',
    description: 'Find the best local roller skate shops, trusted online sellers, and vintage gear.',
    icon: ShoppingBag,
    image: skateShopImg,
    color: 'from-pink-600 to-purple-600',
    borderColor: 'border-pink-500/30'
  },
  {
    id: 'tips-and-tricks',
    name: 'Tips and Tricks',
    description: 'Tutorials, transitions, three-turns, grapevine dancing, and speed tips.',
    icon: Sparkles,
    image: skateTipsImg,
    color: 'from-purple-600 to-pink-600',
    borderColor: 'border-purple-500/30'
  },
  {
    id: 'meet-ups',
    name: 'Meet Ups',
    description: 'Find local skate crews, weekly street rollers, and beach jam sessions near you.',
    icon: Users,
    image: skateMeetsImg,
    color: 'from-amber-500 to-pink-500',
    borderColor: 'border-amber-500/30'
  },
  {
    id: 'general-chat',
    name: 'General Chat',
    description: 'Talk anything roller skates, skateboards, inline blades, music playlists, and rink culture.',
    icon: MessageCircle,
    image: skateGeneralImg,
    color: 'from-teal-500 to-purple-500',
    borderColor: 'border-teal-500/30'
  }
];

const PRESET_IMAGES = [
  { label: 'Gear Workshop', url: skateFixImg },
  { label: 'Retro Skate Shop', url: skateShopImg },
  { label: 'Rink Transitions', url: skateTipsImg },
  { label: 'Boardwalk Crew', url: skateMeetsImg },
  { label: 'Clubhouse Beats', url: skateGeneralImg }
];

const SKATE_BADGES = [
  'Pro Cruiser',
  'Derby Rebel',
  'Rhythm Dancer',
  'Park shredder',
  'Speed demon',
  'Rink Veteran',
  'Inline Glider',
  'Retro Lover'
];

const INITIAL_THREADS: Thread[] = [
  {
    id: 't-1',
    category: 'How to fix',
    title: 'Help! Squeaky Bearings after boardwalk sunset run',
    author: 'AsphaltDerbyGirl',
    badge: 'Derby Rebel',
    excerpt: 'I got some sand and water on my bearings yesterday. Now they squeak terribly. WD-40 is safe to use right?',
    content: 'So yesterday I was cruising down Venice beach and hit some wet sand. Now three of my wheels are barely spinning and they make a loud screeching noise. \n\nI want to spray them with WD-40 but someone at the beach told me that will ruin my skates. Is that true? How else can I fix them tonight so I can skate tomorrow morning?',
    date: 'July 09, 2026',
    upvotes: 18,
    image: skateFixImg,
    replies: [
      {
        id: 'r-1',
        author: 'BearingsMaster_Joe',
        badge: 'Rink Veteran',
        content: 'NEVER use WD-40! It acts as a solvent and will dissolve what little protective grease is left in your bearings, then evaporate and attract even more sand/grit. \n\nTake the wheels off, pop the bearings out using your skate axle, and clean them in isopropyl alcohol. Once dry, add 2 drops of actual skate bearing lubricant (like Bones Speed Cream). They will spin like new!',
        date: 'July 09, 2026'
      },
      {
        id: 'r-2',
        author: 'AsphaltDerbyGirl',
        badge: 'Derby Rebel',
        content: 'Oh wow, thank goodness I asked! I was literally holding the WD-40 bottle. I will pick up some isopropyl alcohol and speed cream from the skate shop tomorrow.',
        date: 'July 10, 2026'
      },
      {
        id: 'r-3',
        author: 'BladesMeister',
        badge: 'Inline Glider',
        content: 'Yes, seconding Joe\'s advice. Clean bearings are happy bearings. If they got wet, you need to clean them immediately or they will rust and lock up.',
        date: 'July 10, 2026'
      }
    ]
  },
  {
    id: 't-2',
    category: 'How to fix',
    title: 'Are my toe stops too high? Keep slipping on transitions',
    author: 'WobblyWobbles',
    badge: 'Pro Cruiser',
    excerpt: 'Just got new adjustable toe stops but I feel like they don\'t touch the floor fast enough when I try to stop backward.',
    content: 'Hey rollers, I just switched from bolt-on toe stops to adjustable ones. When I turn around to do a backward stop, I feel like I have to tip my foot way too high, and sometimes I lose my balance. \n\nIs there a general rule of thumb for how many fingers of clearance there should be between the toe stop and the ground?',
    date: 'July 06, 2026',
    upvotes: 11,
    image: skateFixImg,
    replies: [
      {
        id: 'r-4',
        author: 'RoxyRoller',
        badge: 'Rhythm Dancer',
        content: 'The classic rule is the "three-finger rule." Put your skates on a flat floor, tilt them forward so the toe stop touches the ground. The rear wheels should be about 3-finger widths off the ground (around 1.5 to 2 inches). \n\nIf the back wheels are higher than 3 fingers, your toe stops are too high! Lower them down. If they are lower (like 1 finger), they will drag when you do front-facing carvings.',
        date: 'July 07, 2026'
      }
    ]
  },
  {
    id: 't-3',
    category: 'Where To Buy',
    title: 'Where to buy quality vintage-style leather boots?',
    author: 'RetroSkateDream',
    badge: 'Retro Lover',
    excerpt: 'Most modern boots are synthetic or stiff plastic. I want that buttery soft leather fit like the 70s skates. Any reliable stores?',
    content: 'Hey friends, I am looking to upgrade my setup. I skate outdoor rhythm and dance, and I really want a high-top leather boot that molds to my feet. All the cheap options are stiff vinyl and give me terrible blisters.\n\nDo you recommend buying Riedell or Moxi? Also, is there any online store with good return policies since I am paranoid about sizing?',
    date: 'July 08, 2026',
    upvotes: 24,
    image: skateShopImg,
    replies: [
      {
        id: 'r-5',
        author: 'VibeMaster_Chuck',
        badge: 'Rink Veteran',
        content: 'Riedell 172 or 220 are incredible, actual premium leather boots. They are handmade in Red Wing, Minnesota and will last you decades. \n\nFor stores, check out RollerSkateNation or Fritzy\'s Roller Skate Shop. Both are skater-owned, super helpful, and will guide you on sizing if you call them before ordering!',
        date: 'July 08, 2026'
      },
      {
        id: 'r-6',
        author: 'SunnyCoastRoll',
        badge: 'Pro Cruiser',
        content: 'Moxi Jack boot is also super comfortable with great ankle support, but Riedell makes Moxis anyway! Buy from Fritzy\'s, their customer service is top tier.',
        date: 'July 09, 2026'
      }
    ]
  },
  {
    id: 't-4',
    category: 'Tips and Tricks',
    title: 'Unlocking the Grapevine: Tips for loose hips',
    author: 'FunkyWheelz',
    badge: 'Rhythm Dancer',
    excerpt: 'I can do simple transitions but my weight placement is always wrong when attempting a grapevine. Help!',
    content: 'Every time I try to do a grapevine, my wheels catch and I feel like I am going to trip forward. I watch tutorials but they make it look so effortless. \n\nAre you supposed to be on your front wheels, back wheels, or all four? What is the secret to getting that smooth slithering look?',
    date: 'July 10, 2026',
    upvotes: 38,
    image: skateTipsImg,
    replies: [
      {
        id: 'r-7',
        author: 'ChoreographyQueen',
        badge: 'Rhythm Dancer',
        content: 'The grapevine is all about alternating heel-toe pivots! You are never on all flat wheels.\n\nWhen turning left to right, your front foot should pivot on the toes, while your trailing foot pivots on the heels. It creates an opposing twist. \n\nTry doing it on a very smooth indoor floor, and loosen your trucks a little bit! Stiff trucks make grapevine almost impossible because you can\'t carve the edge easily.',
        date: 'July 10, 2026'
      },
      {
        id: 'r-8',
        author: 'SkateCaptain_Roxy',
        badge: 'Rink Veteran',
        content: 'Perfect explanation! Also, keep your knees bent and your hips completely loose. If your upper body is rigid, you can\'t get the counter-rotational force.',
        date: 'July 10, 2026'
      }
    ]
  },
  {
    id: 't-5',
    category: 'Meet Ups',
    title: 'Weekly Friday Night Sunset Roll - Mission Bay CA',
    author: 'BoardwalkLead',
    badge: 'Pro Cruiser',
    excerpt: 'Causal 5-mile roll this Friday at Sunset. Quads, inlines, longboards all welcome. We bring the tunes!',
    content: 'Hey rollers, we are doing our weekly Mission Bay Sunset Cruise this Friday! \n\nMeet up at 6:15 PM in the Bahia Hotel parking lot. We roll out at 6:30 PM sharp. We will follow the paved bay path down to the ocean jetty and back. Pace is casual, beginner-friendly. \n\nI will have my cassette-style boombox blasting some 80s rock and synthwave. Grab some neon lights, put on your skates, and let\'s roll!',
    date: 'July 09, 2026',
    upvotes: 45,
    image: skateMeetsImg,
    replies: [
      {
        id: 'r-9',
        author: 'Metalhead_Mike',
        badge: 'Retro Lover',
        content: 'Count me in! I\'m bringing my vintage custom quads with the blue light-up wheels. Can\'t wait!',
        date: 'July 09, 2026'
      },
      {
        id: 'r-10',
        author: 'SpeedyInlineGuy',
        badge: 'Speed demon',
        content: 'Awesome, love this route. I\'ll bring some spare wheel nuts and wrenches just in case anyone loses gear along the way.',
        date: 'July 10, 2026'
      }
    ]
  },
  {
    id: 't-6',
    category: 'General Chat',
    title: 'Are roller blades or quad skates more fun for outdoor pathways?',
    author: 'CuriousSkater',
    badge: 'Retro Lover',
    excerpt: 'I want to pick up outdoor skating but cannot decide between classic quads or inline rollerblades. What do you prefer?',
    content: 'Hi! I am looking to start skating on outdoor greenway paths. I love the vintage look of quad skates (especially the suede colorful boots!), but people tell me that inline skates are much better at handling twigs, pebbles, and cracked asphalt.\n\nIs it really hard to skate outdoors on quads? Will I be constantly tripping on tiny rocks? What do you guys prefer for longer outdoor sessions?',
    date: 'July 07, 2026',
    upvotes: 31,
    image: skateGeneralImg,
    replies: [
      {
        id: 'r-11',
        author: 'AsphaltDerbyGirl',
        badge: 'Derby Rebel',
        content: 'It is absolutely not too hard to skate outdoor on quads, but you MUST buy soft, gummy wheels (like 78A hardness, 62mm or 65mm size). If you try to skate outdoor on hard indoor rink wheels, you will trip on every single grain of sand.\n\nQuads have a dancing/flowing vibe which is incredibly fun, but inlines are definitely faster and roll over cracks with less effort. It\'s all about what vibe you want!',
        date: 'July 07, 2026'
      },
      {
        id: 'r-12',
        author: 'SpeedyInlineGuy',
        badge: 'Speed demon',
        content: 'If your goal is fitness and speed, inlines are the clear winner. But if your goal is tricks, dance, and looking incredibly cool, quads win hands down.',
        date: 'July 08, 2026'
      }
    ]
  }
];

export default function ForumSection() {
  const [threads, setThreads] = useState<Thread[]>(() => {
    const saved = localStorage.getItem('rockers_forum_threads');
    return saved ? JSON.parse(saved) : INITIAL_THREADS;
  });

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedThread, setSelectedThread] = useState<Thread | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // New thread form states
  const [showNewThreadForm, setShowNewThreadForm] = useState(false);
  const [threadTitle, setThreadTitle] = useState('');
  const [threadContent, setThreadContent] = useState('');
  const [threadAuthor, setThreadAuthor] = useState('');
  const [threadBadge, setThreadBadge] = useState('Pro Cruiser');
  const [threadImage, setThreadImage] = useState(skateGeneralImg);
  const [customImageURL, setCustomImageURL] = useState('');
  const [useCustomImage, setUseCustomImage] = useState(false);

  // New reply state
  const [replyContent, setReplyContent] = useState('');
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyBadge, setReplyBadge] = useState('Pro Cruiser');

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('rockers_forum_threads', JSON.stringify(threads));
  }, [threads]);

  // Handle Likes
  const handleLikeThread = (threadId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setThreads(prev => {
      const updated = prev.map(t => {
        if (t.id === threadId) {
          const currentLikes = t.upvotes;
          // Basic state toggle or just add upvote
          return { ...t, upvotes: currentLikes + 1 };
        }
        return t;
      });
      // Update selected thread in detail view too if it matches
      if (selectedThread && selectedThread.id === threadId) {
        const found = updated.find(t => t.id === threadId);
        if (found) setSelectedThread(found);
      }
      return updated;
    });
  };

  // Submit new thread
  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!threadTitle.trim() || !threadContent.trim() || !threadAuthor.trim()) return;

    const finalImage = useCustomImage && customImageURL.trim() ? customImageURL : threadImage;

    const newThread: Thread = {
      id: `t-${Date.now()}`,
      category: selectedCategory || 'General Chat',
      title: threadTitle,
      author: threadAuthor,
      badge: threadBadge,
      excerpt: threadContent.substring(0, 120) + (threadContent.length > 120 ? '...' : ''),
      content: threadContent,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      upvotes: 1,
      image: finalImage,
      replies: []
    };

    setThreads(prev => [newThread, ...prev]);
    
    // Reset fields
    setThreadTitle('');
    setThreadContent('');
    setThreadAuthor('');
    setThreadBadge('Pro Cruiser');
    setCustomImageURL('');
    setUseCustomImage(false);
    setShowNewThreadForm(false);
  };

  // Submit new reply
  const handleCreateReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim() || !replyAuthor.trim() || !selectedThread) return;

    const newReply: Reply = {
      id: `r-${Date.now()}`,
      author: replyAuthor,
      badge: replyBadge,
      content: replyContent,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
    };

    setThreads(prev => {
      const updated = prev.map(t => {
        if (t.id === selectedThread.id) {
          return {
            ...t,
            replies: [...t.replies, newReply]
          };
        }
        return t;
      });
      const found = updated.find(t => t.id === selectedThread.id);
      if (found) setSelectedThread(found);
      return updated;
    });

    setReplyContent('');
    setReplyAuthor('');
    setReplyBadge('Pro Cruiser');
  };

  // Get filtered list of threads
  const activeCategoryObject = FORUM_CATEGORIES.find(c => c.id === selectedCategory);
  const filteredThreads = threads.filter(t => {
    const matchesCategory = selectedCategory ? t.category === activeCategoryObject?.name : true;
    const matchesSearch = searchQuery.trim() === '' || 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      t.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
      t.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="forum" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5 scroll-mt-24">
      {/* Background Decorative Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Title Header */}
      <div className="text-center mb-16 relative z-10">
        <span className="inline-block rounded-full bg-purple-900/40 border border-purple-500/30 px-3 py-1 text-xs font-mono font-bold text-purple-300 uppercase tracking-widest mb-3">
          🛹 Skater Talk Community
        </span>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
          The Skate <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Discussion Forum</span>
        </h2>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
          The ultimate digital skate lodge. Ask questions, trade technical gear advice, arrange local meetups, or just talk rhythm, quads, and blades!
        </p>
      </div>

      {/* --- LEVEL 1: CATEGORY SELECTION VIEW --- */}
      {!selectedCategory && !selectedThread && (
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FORUM_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const count = threads.filter(t => t.category === category.name).length;
              
              return (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="group cursor-pointer relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 backdrop-blur-xl transition-all hover:-translate-y-2 hover:border-purple-500/40 hover:shadow-[0_12px_40px_rgba(168,85,247,0.15)]"
                >
                  {/* Category Image in top */}
                  <div className="relative h-44 w-full overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    {/* Dark gradient mask */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                    
                    {/* Hover Glow Ring */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-purple-600 transition-opacity duration-300" />
                    
                    {/* Badge & Icon */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <div className="p-2.5 rounded-xl bg-zinc-950/80 border border-white/10 text-purple-400 backdrop-blur-md">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-4">
                      <span className="rounded-md bg-purple-900/80 border border-purple-500/30 px-2 py-0.5 text-[10px] font-mono font-bold text-purple-200 uppercase tracking-widest backdrop-blur-md">
                        {count} {count === 1 ? 'Topic' : 'Topics'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white uppercase group-hover:text-purple-300 transition-colors mb-3">
                        {category.name}
                      </h3>
                      <p className="text-zinc-400 text-xs leading-relaxed font-sans">
                        {category.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
                      <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-wider">
                        Enter Forum
                      </span>
                      <div className="h-7 w-7 rounded-full bg-purple-950 border border-purple-500/30 flex items-center justify-center text-purple-400 transition-transform group-hover:translate-x-1 group-hover:bg-purple-900">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick forum overview card */}
          <div className="mt-12 rounded-3xl border border-white/5 bg-zinc-950/20 p-8 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-sm">
            <div className="flex gap-4 items-center">
              <div className="h-12 w-12 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-mono font-bold text-white uppercase">Be a Rockin\' Community Citizen</h4>
                <p className="text-zinc-400 text-xs mt-1">Keep discussions helpful, respectful, and focused on wheels. Be inclusive to quad, blade, and board skaters alike!</p>
              </div>
            </div>
            <button 
              onClick={() => {
                setSelectedCategory('general-chat');
                setSearchQuery('');
              }}
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs font-bold text-white transition-all font-mono uppercase"
            >
              Browse All Chats
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}


      {/* --- LEVEL 2: THREAD LIST IN CATEGORY --- */}
      {selectedCategory && !selectedThread && (
        <div className="relative z-10">
          {/* Back Button and Header Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/5">
            <div className="flex items-start md:items-center gap-4">
              <button
                onClick={() => setSelectedCategory(null)}
                className="p-3 rounded-full border border-white/10 bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                title="Back to Categories"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-purple-400">
                  Forum Category
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase">
                  {activeCategoryObject?.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full md:w-auto">
              {/* Search Bar */}
              <div className="relative flex-grow sm:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search discussion..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-950/60 border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/60"
                />
              </div>

              {/* Start thread button */}
              <button
                onClick={() => {
                  // Pre-set appropriate category image
                  setThreadImage(activeCategoryObject?.image || skateGeneralImg);
                  setShowNewThreadForm(true);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-500/20 hover:scale-[1.03] transition-transform font-mono uppercase"
              >
                <PlusCircle className="w-4 h-4" />
                Start Discussion
              </button>
            </div>
          </div>

          {/* New Thread Form (Collapsible/Modal-like overlay) */}
          {showNewThreadForm && (
            <div className="mb-10 rounded-3xl border border-purple-500/30 bg-purple-950/20 p-6 md:p-8 backdrop-blur-md relative overflow-hidden animate-fadeIn">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 to-pink-500" />
              
              <h4 className="text-lg font-bold text-white uppercase mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Start a New Discussion in {activeCategoryObject?.name}
              </h4>

              <form onSubmit={handleCreateThread} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                      Your Handle / Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. RhythmSlider"
                      value={threadAuthor}
                      onChange={(e) => setThreadAuthor(e.target.value)}
                      className="w-full bg-zinc-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                      Select Skater Specialty Badge
                    </label>
                    <select
                      value={threadBadge}
                      onChange={(e) => setThreadBadge(e.target.value)}
                      className="w-full bg-zinc-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                    >
                      {SKATE_BADGES.map(badge => (
                        <option key={badge} value={badge} className="bg-zinc-950 text-white">
                          {badge}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Discussion Title / Question *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tips on cleaning bearing shields without damaging them?"
                    value={threadTitle}
                    onChange={(e) => setThreadTitle(e.target.value)}
                    className="w-full bg-zinc-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your issue, share your tip, or outline your meetup details here..."
                    value={threadContent}
                    onChange={(e) => setThreadContent(e.target.value)}
                    className="w-full bg-zinc-950/80 border border-white/10 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-purple-500 whitespace-pre-wrap"
                  />
                </div>

                {/* IMAGE CHAT SECTION - Preset selection or Custom URL */}
                <div className="border-t border-white/5 pt-6">
                  <span className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
                    Add Image to this Chat
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="space-y-4">
                      {/* Toggle */}
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setUseCustomImage(false)}
                          className={`px-4 py-1.5 rounded-full border text-[10px] font-mono font-bold uppercase transition-all ${
                            !useCustomImage 
                              ? 'bg-purple-600 border-purple-500 text-white' 
                              : 'bg-zinc-950 border-white/10 text-zinc-400 hover:text-white'
                          }`}
                        >
                          Select Skate Avatar
                        </button>
                        <button
                          type="button"
                          onClick={() => setUseCustomImage(true)}
                          className={`px-4 py-1.5 rounded-full border text-[10px] font-mono font-bold uppercase transition-all ${
                            useCustomImage 
                              ? 'bg-purple-600 border-purple-500 text-white' 
                              : 'bg-zinc-950 border-white/10 text-zinc-400 hover:text-white'
                          }`}
                        >
                          Custom Image URL
                        </button>
                      </div>

                      {/* Display preset options if not custom */}
                      {!useCustomImage ? (
                        <div className="grid grid-cols-5 gap-2">
                          {PRESET_IMAGES.map((preset) => (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => setThreadImage(preset.url)}
                              className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                                threadImage === preset.url ? 'border-pink-500 scale-105 shadow-[0_0_10px_rgba(236,72,153,0.4)]' : 'border-transparent opacity-60 hover:opacity-100'
                              }`}
                              title={preset.label}
                            >
                              <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                              {threadImage === preset.url && (
                                <div className="absolute inset-0 bg-pink-500/20 flex items-center justify-center">
                                  <Check className="w-4 h-4 text-white" />
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div>
                          <input
                            type="url"
                            placeholder="https://images.unsplash.com/photo-..."
                            value={customImageURL}
                            onChange={(e) => setCustomImageURL(e.target.value)}
                            className="w-full bg-zinc-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                          />
                          <p className="text-[10px] text-zinc-500 mt-1.5 font-mono">
                            Paste any public web image URL (Unsplash, Imgur, etc.)
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Preview Image Box */}
                    <div className="flex flex-col items-center justify-center bg-zinc-950/60 rounded-2xl border border-white/10 p-4 aspect-[4/3] max-h-40 overflow-hidden relative">
                      <img 
                        src={useCustomImage && customImageURL ? customImageURL : threadImage} 
                        alt="Thread Preview" 
                        onError={(e) => {
                          // Fallback if URL is invalid
                          (e.target as HTMLImageElement).src = skateGeneralImg;
                        }}
                        className="w-full h-full object-cover rounded-lg"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-2 right-2 bg-zinc-950/80 border border-white/10 px-2 py-0.5 text-[8px] font-mono text-zinc-400 uppercase rounded backdrop-blur-sm">
                        Live Preview
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-white/5 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowNewThreadForm(false)}
                    className="rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-zinc-400 hover:text-white transition-all font-mono uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-white hover:bg-purple-100 px-6 py-2.5 text-xs font-bold text-purple-950 transition-all font-mono uppercase"
                  >
                    Publish Chat
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* List of discussions */}
          {filteredThreads.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl bg-zinc-950/20">
              <HelpCircle className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
              <h5 className="text-base font-bold text-zinc-300 font-mono uppercase">No discussions found</h5>
              <p className="text-zinc-500 text-xs mt-1">Be the first to start a chat under this category!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredThreads.map((thread) => {
                return (
                  <div
                    key={thread.id}
                    onClick={() => setSelectedThread(thread)}
                    className="group cursor-pointer relative flex flex-col sm:flex-row items-stretch overflow-hidden rounded-2xl border border-white/5 bg-zinc-950/30 hover:bg-zinc-950/60 hover:border-purple-500/20 transition-all"
                  >
                    {/* Chat Thumbnail Image */}
                    <div className="relative w-full sm:w-48 h-40 sm:h-auto shrink-0 overflow-hidden">
                      <img 
                        src={thread.image} 
                        alt={thread.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-950/20 to-zinc-950 sm:hidden" />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950/60" />
                    </div>

                    {/* Chat details */}
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        {/* Meta top */}
                        <div className="flex flex-wrap items-center gap-2 mb-3 text-[10px] font-mono text-zinc-500">
                          <span className="text-purple-400 font-bold uppercase">{thread.author}</span>
                          <span className="rounded bg-white/5 border border-white/5 px-1.5 py-0.5 text-[8px] text-zinc-400 uppercase font-bold">
                            {thread.badge}
                          </span>
                          <span>•</span>
                          <span>{thread.date}</span>
                        </div>

                        {/* Title */}
                        <h4 className="text-lg font-bold text-white uppercase group-hover:text-purple-300 transition-colors line-clamp-1 mb-2">
                          {thread.title}
                        </h4>

                        {/* Excerpt */}
                        <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2 font-sans mb-4">
                          {thread.excerpt}
                        </p>
                      </div>

                      {/* Footer stats */}
                      <div className="flex items-center gap-6 border-t border-white/5 pt-3 mt-auto">
                        <button
                          onClick={(e) => handleLikeThread(thread.id, e)}
                          className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-pink-400 transition-colors"
                          title="Like this discussion"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{thread.upvotes}</span>
                        </button>

                        <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                          <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
                          <span>{thread.replies.length} {thread.replies.length === 1 ? 'reply' : 'replies'}</span>
                        </div>

                        <div className="ml-auto text-[10px] font-mono font-bold text-purple-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          View Discussion
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}


      {/* --- LEVEL 3: THREAD DETAIL VIEW --- */}
      {selectedThread && (
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Header Action Back */}
          <button
            onClick={() => setSelectedThread(null)}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-zinc-400 hover:text-white mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to {selectedThread.category}
          </button>

          {/* Original Post container */}
          <div className="rounded-3xl border border-white/10 bg-zinc-950/60 p-6 md:p-8 backdrop-blur-xl relative overflow-hidden mb-10">
            {/* Thread Category Tag */}
            <div className="flex items-center justify-between mb-6">
              <span className="rounded bg-purple-900/50 border border-purple-500/30 px-3 py-1 text-[9px] font-mono font-bold text-purple-300 uppercase tracking-widest">
                {selectedThread.category}
              </span>

              <div className="text-[10px] font-mono text-zinc-500">
                {selectedThread.date}
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase leading-snug mb-6">
              {selectedThread.title}
            </h3>

            {/* Author card row */}
            <div className="flex items-center gap-3 border-y border-white/5 py-4 mb-8">
              <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white font-extrabold text-sm uppercase">
                {selectedThread.author.substring(0, 2)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-bold text-white">{selectedThread.author}</span>
                  <span className="rounded bg-pink-500/10 border border-pink-500/20 px-1.5 py-0.5 text-[8px] text-pink-300 uppercase font-bold">
                    {selectedThread.badge}
                  </span>
                </div>
                <div className="text-[9px] font-mono text-zinc-500 uppercase mt-0.5">Original Poster</div>
              </div>

              {/* Upvote button inside post */}
              <button
                onClick={(e) => handleLikeThread(selectedThread.id, e)}
                className="ml-auto inline-flex items-center gap-2 rounded-full border border-pink-500/20 hover:border-pink-500 bg-pink-500/10 hover:bg-pink-500/20 px-4 py-2 text-xs font-mono font-bold text-pink-300 transition-all active:scale-95"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>UPVOTE • {selectedThread.upvotes}</span>
              </button>
            </div>

            {/* Big Thread Custom Image (Visual anchor!) */}
            {selectedThread.image && (
              <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8 border border-white/5 relative">
                <img 
                  src={selectedThread.image} 
                  alt={selectedThread.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent pointer-events-none" />
              </div>
            )}

            {/* Main Content */}
            <div className="text-zinc-200 text-sm md:text-base leading-relaxed font-sans whitespace-pre-wrap">
              {selectedThread.content}
            </div>
          </div>

          {/* REPLIES LIST */}
          <div className="space-y-6 mb-12">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-purple-400" />
              Comments ({selectedThread.replies.length})
            </h4>

            {selectedThread.replies.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-white/5 rounded-2xl bg-zinc-950/10">
                <p className="text-zinc-500 text-xs font-mono uppercase">No comments yet. Be the first to reply!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {selectedThread.replies.map((reply) => {
                  return (
                    <div
                      key={reply.id}
                      className="rounded-2xl border border-white/5 bg-zinc-950/20 p-5 md:p-6"
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400 font-bold text-xs uppercase">
                            {reply.author.substring(0, 2)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono font-bold text-white">{reply.author}</span>
                              <span className="rounded bg-white/5 border border-white/5 px-1.5 py-0.5 text-[8px] text-zinc-400 uppercase font-bold">
                                {reply.badge}
                              </span>
                            </div>
                            <div className="text-[8px] font-mono text-zinc-500 uppercase mt-0.5">Community Member</div>
                          </div>
                        </div>

                        <div className="text-[9px] font-mono text-zinc-500">
                          {reply.date}
                        </div>
                      </div>

                      <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap pl-11">
                        {reply.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* LEAVE A REPLY FORM */}
          <div className="rounded-3xl border border-white/10 bg-zinc-950/40 p-6 md:p-8 backdrop-blur-md relative">
            <h4 className="text-md font-bold text-white uppercase mb-6 flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-purple-400" />
              Post a Reply
            </h4>

            <form onSubmit={handleCreateReply} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Your Name / Handle *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. WheelSpin"
                    value={replyAuthor}
                    onChange={(e) => setReplyAuthor(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Select Your Skater Badge
                  </label>
                  <select
                    value={replyBadge}
                    onChange={(e) => setReplyBadge(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                  >
                    {SKATE_BADGES.map(badge => (
                      <option key={badge} value={badge} className="bg-zinc-950 text-white">
                        {badge}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Your Reply Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share your thoughts, suggestions, or words of encouragement..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-purple-500 whitespace-pre-wrap"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 px-6 py-3 text-xs font-bold text-white transition-all font-mono uppercase shadow-lg shadow-purple-500/20"
                >
                  Post Comment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
