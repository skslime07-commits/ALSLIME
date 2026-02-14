
export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  duration: number;
  genre?: string;
  likes: number;
  isLocal?: boolean;
}

export interface User {
  id: string;
  name: string;
  role: 'auditor' | 'artist';
  avatar?: string;
  likedTracks: string[];
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
  coverUrl: string;
}

export interface AnalyticsData {
  name: string;
  listens: number;
  likes: number;
}
