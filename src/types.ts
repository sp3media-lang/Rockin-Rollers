export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Event' | 'Announcement' | 'Meetup' | 'Jam';
  author: string;
  likes: number;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Tutorial' | 'History' | 'Gear';
  readTime: string;
  author: string;
  date: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Skates' | 'Sessions' | 'Vibe';
}

export interface ImportantLink {
  id: string;
  title: string;
  description: string;
  url: string;
  iconName: 'Shield' | 'Wrench' | 'MapPin' | 'Award' | 'Compass';
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string;
  genre: string;
}
