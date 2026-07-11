import heroImg from '../assets/images/rock_skate_hero_1783659707968.jpg';
import retroSkatesImg from '../assets/images/retro_quad_skates_1783659726621.jpg';
import groupSkatersImg from '../assets/images/roller_skaters_group_1783659737712.jpg';
import discoPartyImg from '../assets/images/roller_disco_party_1783659751286.jpg';
import inlineSkatesImg from '../assets/images/inline_speed_skates_1783660578495.jpg';
import boardwalkSunsetImg from '../assets/images/boardwalk_sunset_skate_1783660591989.jpg';
import retroRackImg from '../assets/images/retro_skate_rack_1783660602906.jpg';
import crossoverBasicsImg from '../assets/images/crossover_basics_guide_1783726453994.jpg';
import rinkHistoryImg from '../assets/images/rink_history_rock_1783726465329.jpg';
import skateTuningImg from '../assets/images/skate_tuning_gear_1783726475610.jpg';

import { NewsItem, Article, GalleryItem, ImportantLink, Song } from '../types';

export const HERO_ASSETS = {
  bgImage: heroImg,
  title: "Rockers in Rollers",
  tagline: "Where Rock N' Roll Meets the Roller Rink",
  description: "Unleash your wild side on eight wheels. We jam, we roll, and we rock hard. Join the coolest local skating collective for high-energy meets, gear guides, rockin' tunes, and pure roller skate playfulness."
};

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: "news-1",
    title: "Weekly Sunset Roll-Out & Neon Boardwalk Jam",
    content: "Dust off those bearings and grease up! This Wednesday, we are meeting at the Pacific Boulevard Boardwalk at 6:30 PM for our legendary sunset cruise. Strap on your glow sticks, wear your favorite band tee, and let's roll. DJ Jax is bringing a mobile amplifier rig to keep the classic guitar riffs spinning as we coast.",
    date: "July 08, 2026",
    category: "Meetup",
    author: "SkateCaptain Roxy",
    likes: 42
  },
  {
    id: "news-2",
    title: "Friday Night Retro Roller Disco Bash!",
    content: "Get ready to spin under the lights! Next Friday night, we are turning the Arena Rink into a 70s Rock & Punk Roller Disco. Standard entry applies, but dressing up in your best glam-rock, leather, or retro fringe garments gets you a free set of purple glow-in-the-dark laces. Rink doors open at 8:00 PM.",
    date: "July 06, 2026",
    category: "Jam",
    author: "VibeMaster Chuck",
    likes: 67
  },
  {
    id: "news-3",
    title: "Rockin' Workshop: Crossovers & Skate Jam Basics",
    content: "Stuck on your transitions or struggling with backward skating? Coach Roxy is hosting a special 2-hour intensive jam clinic. We'll break down edge control, dynamic crossovers, and how to skate on the beat. Bring safety pads and a heavy dose of enthusiasm! Space is capped at 25 participants to guarantee personalized coaching.",
    date: "July 03, 2026",
    category: "Event",
    author: "SkateCaptain Roxy",
    likes: 29
  },
  {
    id: "news-4",
    title: "New Outdoor Ramp Park Jam Session",
    content: "Attention aggressive quad skaters and transition riders! We have secured a weekly exclusive slot at the Central Ramp Park every Sunday morning from 9 AM to 11 AM. Come swap lines, learn to stall, and enjoy hot coffee and donuts. All skill levels are welcome to come and find their flow.",
    date: "June 29, 2026",
    category: "Announcement",
    author: "Metalhead Mike",
    likes: 18
  },
  {
    id: "news-5",
    title: "Inline Speedster Duel: Sunset Boulevard Drag",
    content: "Calling all speed demons on big wheels! We are holding our annual 5km Sunset Speed Duel for Inline skaters. Dust off your 110mm rockered setups or 3-wheel speed blades. We will race down the freshly paved Sunset Boulevard speed lane. Helmets and wrist guards are non-negotiable! First place gets a golden bearing set.",
    date: "June 27, 2026",
    category: "Event",
    author: "InlineSpeedy Sam",
    likes: 31
  },
  {
    id: "news-6",
    title: "Quad vs Inline: The Friendly Skate-Off Battle",
    content: "Who rules the asphalt? In our most anticipated playful event of the summer, the Quads (retro styling, jam movements) and Inlines (speed, slides, slalom) will face off in a series of fun agility courses and limbo contests. It is all in good spirits, celebrating skating in all its wonderful forms. Purple ice cream will be served afterwards!",
    date: "June 25, 2026",
    category: "Jam",
    author: "SkateCaptain Roxy",
    likes: 55
  },
  {
    id: "news-7",
    title: "DIY Studs & Rock Patches Customization Night",
    content: "Want your skates to match your heavy metal aesthetic? Join us at the Skate Lab this Thursday at 7 PM. We are setting up a customization station equipped with studs, spikes, high-strength leather paint, and punk rock patches. Bring your leather quad boots or plastic inline shells, and let's turn them into wearable art.",
    date: "June 23, 2026",
    category: "Announcement",
    author: "Metalhead Mike",
    likes: 49
  },
  {
    id: "news-8",
    title: "Inline Trick Clinic: Master the 360 Spin",
    content: "Struggling with launching off curbs or executing a clean 360 spin on inline blades? Coach Sam is leading a focused workshop on building upward pop, visual head turns, and absorbing landings correctly. Please bring full safety gear including knee pads. Meet us at the public plaza steps.",
    date: "June 21, 2026",
    category: "Event",
    author: "InlineSpeedy Sam",
    likes: 24
  },
  {
    id: "news-9",
    title: "Purple Glow Boardwalk Cruise Rescheduled",
    content: "Due to predicted summer storms this evening, the highly anticipated Purple Glow Glide is postponed to this Saturday. The good news: we now have more time to fit glowing violet LED wheels to our skates! Metup remains at 7 PM under the boardwalk pavilion. Grab a warm hoodie!",
    date: "June 19, 2026",
    category: "Announcement",
    author: "VibeMaster Chuck",
    likes: 15
  },
  {
    id: "news-10",
    title: "Essential Skate Bearing Lubrication Workshop",
    content: "Squeaky wheels or sluggish rolls? Bring your skates down to our workshop this Friday at 6:00 PM. We will supply cleaning solvent, sonic washer tanks, and speed oil. Learn how to clean your bearings like a true professional mechanic, saving your energy for fast crossovers.",
    date: "June 17, 2026",
    category: "Meetup",
    author: "Metalhead Mike",
    likes: 38
  },
  {
    id: "news-11",
    title: "Inline Street Hockey Night: Asphalt Kings",
    content: "No ice needed! Grab your stick and shin pads for our weekly street hockey pick-up game. We play with an orange street ball on the flat, fenced basketball courts. Quick turning, high acceleration, and heavy rock music on the sidelines are guaranteed. Mixed squads assigned on arrival.",
    date: "June 14, 2026",
    category: "Jam",
    author: "InlineSpeedy Sam",
    likes: 40
  },
  {
    id: "news-12",
    title: "Roller Jam Choreography: Group Dance Session",
    content: "Synchronized lines make roller discos look spectacular. We are teaching a classic rock synchronized footwork routine (the Downtown and the Crazy Leg steps) to Joan Jett's finest beats. Quads and Inlines welcome, though quads excel in tight rhythm turns. Beginners can take a simplified line!",
    date: "June 11, 2026",
    category: "Meetup",
    author: "SkateCaptain Roxy",
    likes: 52
  },
  {
    id: "news-13",
    title: "Seaside Trail Endurance Trek: 30km Inline Cruise",
    content: "Looking to build your cardiovascular base and test your inline stride? We are hosting a 30km flat trail ride this Sunday at 8 AM. We maintain a relaxed pace (approx 15km/h), stopping for cold brew coffee and smoothies midway. Bring hydration packs and lots of SPF protection!",
    date: "June 08, 2026",
    category: "Meetup",
    author: "InlineSpeedy Sam",
    likes: 33
  },
  {
    id: "news-14",
    title: "Retro White Leather Skate Swap & Garage Sale",
    content: "Clean out your closets! Bring any gently used boots, plates, wheels, laces, or frames to the Arena parking lot. Swap your old gear, grab some bargain-priced replacement parts, or buy custom white quad leather boots. All proceeds help fund our mobile amplifier trailer upgrades.",
    date: "June 05, 2026",
    category: "Announcement",
    author: "VibeMaster Chuck",
    likes: 21
  },
  {
    id: "news-15",
    title: "Midnight Moonlit Expressway Glide",
    content: "A magical, high-speed night skate under the full moon! We are cruising the smooth, car-free coastal path when the moon hits its peak. Please ensure you have functional front headlights and blinking red back lights for safety. It is a surreal feeling flying on 8 wheels in the silence of the night.",
    date: "June 02, 2026",
    category: "Jam",
    author: "SkateCaptain Roxy",
    likes: 61
  },
  {
    id: "news-16",
    title: "Wobbly Walkers: Absolute Beginner Roller Clinic",
    content: "Never put on a pair of skates before? Don't worry, we've all been there! This Saturday morning, Coach Roxy is hosting a judgment-free clinic on a smooth flat tennis court. We will practice putting on protective pads, finding your posture center, performing secure plow stops, and rolling safely.",
    date: "May 30, 2026",
    category: "Event",
    author: "SkateCaptain Roxy",
    likes: 45
  },
  {
    id: "news-17",
    title: "Arena Rink Maple Floor Renovation Complete!",
    content: "We have spectacular news from our home base rink! The solid Canadian Rock Maple wooden floor has been completely sanded, re-sealed, and coated with high-grip polyurethane. It is fast, silent, and has the perfect bounce for jumps. Come test the fresh lacquer this Wednesday!",
    date: "May 27, 2026",
    category: "Announcement",
    author: "VibeMaster Chuck",
    likes: 72
  },
  {
    id: "news-18",
    title: "Kids Skate Punk Academy: Sunday Matinee",
    content: "Teaching the next generation of rockin' skaters! Every Sunday at 11 AM, we host a kids' matinee jam session. Fun skate games (races, musical corners, red light green light) with a soundtrack of high-energy pop punk. Parents get free coffee while watching from the bleachers.",
    date: "May 25, 2026",
    category: "Event",
    author: "SkateCaptain Roxy",
    likes: 28
  },
  {
    id: "news-19",
    title: "Rollerblade Slalom Slalom Challenge at the Rink",
    content: "Precision cone weaving at its finest! We are setting up multiple slalom courses with standard 80cm cone spacing on the rink center circle. Come test your single-leg weaves, fish steps, and backward crossovers. Coach Sam will be giving real-time tips and recording runs for video analysis.",
    date: "May 21, 2026",
    category: "Jam",
    author: "InlineSpeedy Sam",
    likes: 36
  },
  {
    id: "news-20",
    title: "Vintage Rocker Posters & Retro Skate Showcase",
    content: "To mark our anniversary month, we are setting up a gallery exhibition of vintage 70s-80s skate posters, punk band shirts, and legendary custom roller models. Local collectors will be showcasing custom setups. Rock DJ will be spinning vintage punk and rock vinyl all night long.",
    date: "May 18, 2026",
    category: "Event",
    author: "VibeMaster Chuck",
    likes: 50
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "Skating Like a Rock Star: The Crossover Basics",
    excerpt: "The ultimate guide to mastering speed and rhythm around tight curves. Learn the correct edges and weight transfers.",
    content: "Crossovers are the hallmark of a confident, flowing roller skater. It is the art of crossing one skate completely over the other to maintain acceleration and stability around curves. To execute a perfect crossover:\n\n1. **Find Your Edges**: Your inner and outer skate edges are your best friends. Practice skating on circles, feeling how leaning pushes you onto the outside edge of your inside skate.\n2. **The Push-Under**: Most beginners think crossovers are about lifting the top leg over. In reality, the power comes from pushing the *under* skate away behind you.\n3. **Shoulder Position**: Keep your upper body quiet. Point your inner shoulder into the turn and look where you want to go.\n\nWith a bit of rhythm and classic rock in your headphones, crossovers will feel like second nature. Practice on both sides to stay balanced!",
    category: "Tutorial",
    readTime: "4 min read",
    author: "SkateCaptain Roxy",
    date: "July 04, 2026",
    image: crossoverBasicsImg
  },
  {
    id: "art-2",
    title: "The Heavy Metal History of Rock N' Roller Rinks",
    excerpt: "How guitar riffs and roller skate polyurethane combined to shape global youth culture in the late 70s and 80s.",
    content: "Before there were night clubs and stadium concerts as we know them today, the local roller rink was the ultimate community hub. In the late 70s and throughout the 80s, rinks became safe havens for emerging music scenes. \n\nFrom glam metal bands playing live directly on the rink floor to DJs blasting underground punk and classic rock, the fusion of music and rollerskating created a unique subculture. The introduction of high-rebound polyurethane wheels allowed skaters to grip wooden floors at high speeds, paving the way for synchronized dance steps, aggressive transitions, and skater fashion (studded leather jackets, neon laces, and denim patches).\n\nToday, the 'Rockers in Rollers' spirit keeps this heritage alive, combining rock aesthetics with modern athletic skate movements.",
    category: "History",
    readTime: "6 min read",
    author: "VibeMaster Chuck",
    date: "June 20, 2026",
    image: rinkHistoryImg
  },
  {
    id: "art-3",
    title: "Skate Tuning 101: Bearings, Wheels, and Cushions",
    excerpt: "Get your setup tuned to perfection. Learn which wheel durometer matches your skating style and surface.",
    content: "Your skates are fine-tuned musical instruments. A small adjustment can completely alter how you roll:\n\n* **Wheel Hardness (Durometer)**: Wheels are measured on an 'A' scale. Hard wheels (98A-103A) are slippery and slide easily—perfect for indoor dance floors. Soft wheels (78A-85A) absorb vibrations and rocks—perfect for rough outdoor asphalt.\n* **Cushions (Bushings)**: These are the colorful polyurethane blocks inside your trucks. Hard cushions provide stability for speed; soft cushions allow your trucks to turn on a dime, which is vital for jam dancing and sharp rockin' curves.\n* **Bearings**: Don't let dirty bearings drag down your roll! Clean them every few months in isopropyl alcohol and add a single drop of speed cream to keep them spinning silently and endlessly.\n\nTake fifteen minutes this weekend to check your setup. A well-maintained skate is a safe and high-performing ride!",
    category: "Gear",
    readTime: "5 min read",
    author: "Metalhead Mike",
    date: "May 15, 2026",
    image: skateTuningImg
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    src: retroSkatesImg,
    alt: "Custom retro quad roller skates",
    caption: "Classic leather quad skates with custom purple laces and glowing neon wheels resting on a studio amplifier.",
    category: "Skates"
  },
  {
    id: "gal-2",
    src: groupSkatersImg,
    alt: "Group of skaters in action",
    caption: "Our weekly jam crew throwing down transitions and rock styling under the purple and white neon lights.",
    category: "Sessions"
  },
  {
    id: "gal-3",
    src: discoPartyImg,
    alt: "Vibrant roller disco session",
    caption: "Skaters spinning underneath the cosmic disco ball at our latest rock-n-roll themed skate party.",
    category: "Vibe"
  },
  {
    id: "gal-4",
    src: inlineSkatesImg,
    alt: "Neon Inline Speed Blades",
    caption: "High performance purple inline blades with fluorescent glowing wheels resting on fresh coastal speed asphalt.",
    category: "Skates"
  },
  {
    id: "gal-5",
    src: boardwalkSunsetImg,
    alt: "Golden Hour Stride trick",
    caption: "Coasting the smooth ocean walkway on one wheel during a spectacular California violet sunset ride.",
    category: "Sessions"
  },
  {
    id: "gal-6",
    src: retroRackImg,
    alt: "Retro Rental & Gear Rack",
    caption: "Stacked racks of purple custom quads and speed inlines ready for the Friday rock-n-roll skate takeover.",
    category: "Vibe"
  }
];

export const IMPORTANT_LINKS: ImportantLink[] = [
  {
    id: "link-1",
    title: "Skate Safety First Checklist",
    description: "Our comprehensive guide on helmets, wrist guards, knee pads, and falling safely without breaking your rhythm.",
    url: "https://www.youtube.com/results?search_query=how+to+fall+safely+on+roller+skates",
    iconName: "Shield"
  },
  {
    id: "link-2",
    title: "Skate Maintenance & Bearing Tune-Up",
    description: "An easy step-by-step video on how to pop, wash, and lubricate your bearings for an infinite, smooth roll.",
    url: "https://www.youtube.com/results?search_query=how+to+clean+roller+skate+bearings",
    iconName: "Wrench"
  },
  {
    id: "link-3",
    title: "Local Skate Rinks & Asphalt Hotspots",
    description: "A map and directory of the best indoor wooden rink floors, smooth empty skate courts, and seaside pathways.",
    url: "https://www.google.com/maps/search/roller+skating+rinks",
    iconName: "MapPin"
  },
  {
    id: "link-4",
    title: "Official Quad Skating Association",
    description: "Learn about jam skating guidelines, certified coaches, speed skating leagues, and roller derby associations.",
    url: "https://www.youtube.com/results?search_query=intro+to+roller+derby+and+jam+skating",
    iconName: "Award"
  },
  {
    id: "link-5",
    title: "Beginner Skate-Along Tutorials",
    description: "Start from absolute scratch. Learn bubbles, plow stops, backwards weaving, and getting comfortable on wheels.",
    url: "https://www.youtube.com/results?search_query=roller+skating+for+beginners+tutorial",
    iconName: "Compass"
  }
];

export const ROCK_SONGS: Song[] = [
  {
    id: "song-1",
    title: "Rollin' Thunder",
    artist: "The Skate-Rockers",
    duration: "3:42",
    genre: "Glam Rock"
  },
  {
    id: "song-2",
    title: "Cherry Bomb Wheels",
    artist: "Riff Riders",
    duration: "2:58",
    genre: "Classic Punk"
  },
  {
    id: "song-3",
    title: "Neon Horizon Crossover",
    artist: "Amplified Coastline",
    duration: "4:15",
    genre: "80s Retro Rock"
  },
  {
    id: "song-4",
    title: "Speed King Skater",
    artist: "Motor-Wheels",
    duration: "3:12",
    genre: "Hard Rock"
  },
  {
    id: "song-5",
    title: "Purple Jam Session",
    artist: "The Funk-Metal Syndicate",
    duration: "5:04",
    genre: "Funk Rock"
  }
];
