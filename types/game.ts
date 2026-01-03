// Type definition for a game entry
export interface Game {
  id: number;
  title: string;
  description: string;
  platform: Platform;
  coverImage: string;
  featured?: boolean;
}

// Platform options for games
export type Platform = 'PC' | 'Console' | 'Mobile';
