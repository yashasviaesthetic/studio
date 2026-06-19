
export type AestheticCategory = 
  | 'Coquette' | 'Soft Girl' | 'Balletcore' | 'Fairycore' | 'Princesscore' | 'Angelcore' 
  | 'Lovecore' | 'Dollcore' | 'Cottagecore' | 'Goblincore' | 'Forestcore' | 'Naturecore' 
  | 'Froggycore' | 'Bloomcore' | 'Oceancore' | 'Mermaidcore' | 'Dark Academia' 
  | 'Light Academia' | 'Gothic' | 'Romantic Goth' | 'Witchcore' | 'Vampirecore' 
  | 'Grunge' | 'Crowcore' | 'Old Money' | 'Vintage' | 'Victorian' | 'Regencycore' 
  | 'Royalcore' | 'Grandmacore' | 'Clean Girl' | 'Vanilla Girl' | 'Baddie' | 'E-Girl' 
  | 'Scene' | 'Emo' | 'Y2K' | 'McBling' | 'Dreamcore' | 'Weirdcore' | 'Spacecore' 
  | 'Celestialcore' | 'Mooncore' | 'Stargazercore' | 'Fairy Grunge'
  | 'Cybercore' | 'Twee' | 'Mob Wife' | 'Gorpcore' | 'Steampunk';

export interface AestheticDetail {
  id: string;
  name: AestheticCategory;
  description: string;
  // Detail Sections
  overview: string;
  personality: string;
  colorPalette: string[];
  fashion: string[];
  accessories: string[];
  hairstyles: string[];
  makeup: string[];
  roomDecor: string[];
  music: string[];
  books: string[];
  moviesTv: string[];
  anime: string[];
  games: string[];
  dreamVacation: string;
  hobbies: string[];
  flowers: string[];
  drinks: string[];
  desserts: string[];
  favoriteSeason: string;
  favoriteWeather: string;
  quote: string;
  shoppingSuggestions: string[];
}

export interface QuizQuestion {
  id: number;
  text: string;
  type: 'text' | 'image';
  options: {
    text: string;
    imageUrl?: string;
    imageHint?: string;
    weights: Partial<Record<AestheticCategory, number>>;
  }[];
}

export interface QuizResult {
  userName: string;
  scores: Record<AestheticCategory, number>;
  timestamp: number;
  aiAnalysis?: string;
}
