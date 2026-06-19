
export type AestheticCategory = 
  | 'Cottagecore' | 'Dark Academia' | 'Light Academia' | 'Cyberpunk' 
  | 'Vaporwave' | 'Old Money' | 'Minimalist' | 'Maximalist' 
  | 'Gorpcore' | 'Streetwear' | 'Coquette' | 'Balletcore' 
  | 'Indie Sleaze' | 'Grunge' | 'Goth' | 'Pastel Goth' 
  | 'Y2K' | 'Barbiecore' | 'Royalcore' | 'Steampunk' 
  | 'Normcore' | 'Art Hoe' | 'Baddie' | 'Soft Girl' 
  | 'Indie' | 'Boho' | 'Vintage' | 'Retro' 
  | 'Glitchcore' | 'Dreamcore' | 'Weirdcore' | 'Kidcore' 
  | 'Spacecore' | 'Ocean-core' | 'Coastal Grandmother' | 'Twee' 
  | 'Dark Romanticism' | 'Ethereal' | 'Angelcore' | 'Devilcore' 
  | 'Bloomcore' | 'Mid-Century Modern' | 'Quiet Luxury' | 'Mob Wife' 
  | 'Darkest Before Dawn';

export interface AestheticDetail {
  id: string;
  name: AestheticCategory;
  description: string;
  colors: string[];
  hobbies: string[];
  fashion: string[];
  icon: string;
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
  scores: Record<AestheticCategory, number>;
  timestamp: number;
  aiAnalysis?: string;
}
