import { Venue, ClubEvent, ActivitySignal } from './types';

export const INITIAL_VENUES: Venue[] = [
  {
    id: 'prysm',
    name: 'PRYSM Penthouse Dome',
    type: 'Penthouse Web3 Club',
    vibe: 'Melodic Techno / Cybernetic Lasers',
    capacity: 1200,
    currCapacityPercent: 88,
    coords: { x: 34, y: 55 }, // Percentage on map positioning
    district: 'Meatpacking',
    activeEventsCount: 1,
    peopleOut: 978,
    glowingColor: '#3BA4FF', // Electric Sapphire
    nftRequired: false,
    entryTokenAmount: 15,
    musicGenre: 'Techno'
  },
  {
    id: 'zero',
    name: 'ZERO Glass Orchid',
    type: 'Rooftop Lounge',
    vibe: 'Deep House / Elite High Fashion',
    capacity: 650,
    currCapacityPercent: 94,
    coords: { x: 48, y: 35 },
    district: 'Midtown',
    activeEventsCount: 1,
    peopleOut: 612,
    glowingColor: '#D8B26A', // Champagne Gold
    nftRequired: true,
    entryTokenAmount: 45,
    musicGenre: 'Deep House'
  },
  {
    id: 'public_gallery',
    name: 'Metropolitan Art & Cyber',
    type: 'Arts Gallery',
    vibe: 'generative NFT / Digital runway',
    capacity: 400,
    currCapacityPercent: 65,
    coords: { x: 28, y: 24 },
    district: 'Upper East Side',
    activeEventsCount: 1,
    peopleOut: 812,
    glowingColor: '#FF9B42', // Soft Neon Amber
    nftRequired: false,
    entryTokenAmount: 10,
    musicGenre: 'Ambient Tech'
  },
  {
    id: 'after_hours',
    name: 'After Hours Acoustic Loft',
    type: 'Speakeasy',
    vibe: 'Minimal Groove / Late-Night Whiskey',
    capacity: 300,
    currCapacityPercent: 12, // Waking up late
    coords: { x: 38, y: 72 },
    district: 'Chelsea',
    activeEventsCount: 1,
    peopleOut: 98,
    glowingColor: '#B98942', // Manhattan Brass
    nftRequired: false,
    entryTokenAmount: 25,
    musicGenre: 'Minimal House'
  },
  {
    id: 'soho_pool',
    name: 'SOHO Hologram Gardens',
    type: 'Rooftop Lounge',
    vibe: 'Nu-Disco / Sunset Pools',
    capacity: 500,
    currCapacityPercent: 78,
    coords: { x: 68, y: 46 },
    district: 'Williamsburg',
    activeEventsCount: 1,
    peopleOut: 512,
    glowingColor: '#3BA4FF',
    nftRequired: true,
    entryTokenAmount: 30,
    musicGenre: 'Nu-Disco'
  },
  {
    id: 'archway',
    name: 'The Archway Steel Warehouse',
    type: 'Warehouse',
    vibe: 'Raw / Industrial Dark Ambient',
    capacity: 1500,
    currCapacityPercent: 82,
    coords: { x: 88, y: 30 },
    district: 'Brooklyn',
    activeEventsCount: 1,
    peopleOut: 640,
    glowingColor: '#C8CED6', // Platinum Silver
    nftRequired: false,
    entryTokenAmount: 20,
    musicGenre: 'Brutalist Techno'
  }
];

export const INITIAL_EVENTS: ClubEvent[] = [
  {
    id: 'evt_tale_of_us',
    title: 'PRYSM presents Tale of Us',
    artists: ['Tale Of Us', 'Kolsch', 'Massano'],
    venueId: 'prysm',
    venueName: 'PRYSM Penthouse Dome',
    district: 'Meatpacking',
    time: '11:00 PM',
    ticketPriceEth: 0.045,
    ticketsTotal: 1200,
    ticketsMinted: 1044,
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80', // falling back elegantly
    vibeAccent: '#3BA4FF',
    category: 'techno',
    vibeScore: 98
  },
  {
    id: 'evt_black_coffee',
    title: 'ZERO Glasshouse: Black Coffee',
    artists: ['Black Coffee', 'Themba', 'Sona'],
    venueId: 'zero',
    venueName: 'ZERO Glass Orchid',
    district: 'Midtown',
    time: '12:00 AM',
    ticketPriceEth: 0.12,
    ticketsTotal: 650,
    ticketsMinted: 612,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
    vibeAccent: '#D8B26A',
    category: 'exclusive',
    vibeScore: 95
  },
  {
    id: 'evt_digital_runway',
    title: 'Public Art Exhibit Opening',
    artists: ['Refik Anadol [Generative Art Live]', 'Sophia Model-V'],
    venueId: 'public_gallery',
    venueName: 'Metropolitan Art & Cyber',
    district: 'Upper East Side',
    time: '7:00 PM',
    ticketPriceEth: 0.015,
    ticketsTotal: 400,
    ticketsMinted: 388,
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
    vibeAccent: '#FF9B42',
    category: 'art',
    vibeScore: 92
  },
  {
    id: 'evt_after_hours_lo',
    title: 'After Hours Chelsea: Minimal Grooves',
    artists: ['Soul Clap', 'Praslea', 'Local Artists'],
    venueId: 'after_hours',
    venueName: 'After Hours Acoustic Loft',
    district: 'Chelsea',
    time: '2:30 AM',
    ticketPriceEth: 0.035,
    ticketsTotal: 300,
    ticketsMinted: 242,
    image: 'https://images.unsplash.com/photo-1543791860-319a84975f70?w=600&auto=format&fit=crop&q=80',
    vibeAccent: '#B98942',
    category: 'vip',
    vibeScore: 89
  }
];

export const INITIAL_SIGNALS: ActivitySignal[] = [
  {
    id: '1',
    timestamp: '11:42 PM',
    type: 'mint',
    message: 'Wallet 0x7A...9F3C minted VIP Pass for PRYSM',
    hash: '0x8b3fa722...ea123',
    district: 'Meatpacking'
  },
  {
    id: '2',
    timestamp: '11:41 PM',
    type: 'heli',
    message: 'Heli-Taxi NYAD-49 landed at Wall Street Loft Heliport',
    district: 'Midtown'
  },
  {
    id: '3',
    timestamp: '11:40 PM',
    type: 'vibe_shift',
    message: 'ZERO capacity warning: Glass orchid room restricted to Diamond Card holders',
    district: 'Midtown'
  },
  {
    id: '4',
    timestamp: '11:38 PM',
    type: 'entry',
    message: 'Tale of Us starts opening set at PRYSM dome',
    district: 'Meatpacking'
  },
  {
    id: '5',
    timestamp: '11:32 PM',
    type: 'mint',
    message: 'Apex Syndicate reserved private capsule overlooking Hudson River',
    hash: '0xf097aa48...dd241',
    district: 'Chelsea'
  }
];

export const AMBIENT_SOUNDTRACKS = [
  {
    id: 't1',
    title: 'Alchemy Radio - Ep. 023',
    artist: 'Disclosure',
    duration: '1:45:00',
    coverArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't2',
    title: 'Live at Glass Orchid 2030',
    artist: 'Black Coffee',
    duration: '2:10:00',
    coverArt: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't3',
    title: 'Midtown Skyline Sub-Basses',
    artist: 'Tale Of Us',
    duration: '1:04:12',
    coverArt: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80'
  }
];
