export type VenueType = 'Rooftop Lounge' | 'Warehouse' | 'Speakeasy' | 'Arts Gallery' | 'Penthouse Web3 Club';
export type DistrictType = 'Midtown' | 'Meatpacking' | 'Chelsea' | 'SoHo' | 'Brooklyn' | 'Upper East Side' | 'Williamsburg';

export interface Venue {
  id: string;
  name: string;
  type: VenueType;
  vibe: string;
  capacity: number;
  currCapacityPercent: number;
  coords: { x: number; y: number }; // Percentage coords (0-100) for drawing on our custom Manhattan dashboard
  district: DistrictType;
  activeEventsCount: number;
  peopleOut: number;
  glowingColor: string;
  nftRequired: boolean;
  entryTokenAmount: number;
  musicGenre: string;
}

export interface ClubEvent {
  id: string;
  title: string;
  artists: string[];
  venueId: string;
  venueName: string;
  district: DistrictType;
  time: string;
  ticketPriceEth: number;
  ticketsTotal: number;
  ticketsMinted: number;
  image: string; // fallback stylized base64 / linear-gradients / unsplash ids
  vibeAccent: string; // color code like gold, sapphire
  category: 'exclusive' | 'techno' | 'art' | 'vip';
  vibeScore: number; // percentage out of 100 for "vibe intensity"
}

export interface ActivitySignal {
  id: string;
  timestamp: string;
  type: 'mint' | 'heli' | 'vibe_shift' | 'entry' | 'alert';
  message: string;
  hash?: string;
  district?: DistrictType;
}

export interface UserWallet {
  address: string;
  ethBalance: number;
  nyadCredits: number;
  nftTier: 'None' | 'Founders Tier 3' | 'VIP Platinum' | 'Apex Syndicate';
  avatarSeed: string;
  connected: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'curator';
  text: string;
  timestamp: string;
}
