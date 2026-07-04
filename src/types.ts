export interface BookingRequest {
  id: string;
  eventName: string;
  venueName: string;
  date: string;
  expectedCrowd: string;
  preferredGenre: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  message?: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

export interface GenreItem {
  id: string;
  name: string;
  color: string;
  tempo: number;
  description: string;
  vibe: string;
}

export interface ClubExperience {
  id: string;
  name: string;
  year: string;
  role: string;
  description: string;
  intensity: 'High' | 'Hypnotic' | 'Heavy' | 'Atmospheric';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'studio' | 'live' | 'logo';
  imageSrc: string;
  description: string;
}
