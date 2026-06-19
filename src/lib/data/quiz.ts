
import { QuizQuestion, AestheticCategory } from '../types';

const CATEGORIES: AestheticCategory[] = [
  'Coquette', 'Soft Girl', 'Balletcore', 'Fairycore', 'Princesscore', 'Angelcore', 
  'Lovecore', 'Dollcore', 'Cottagecore', 'Goblincore', 'Forestcore', 'Naturecore', 
  'Froggycore', 'Bloomcore', 'Oceancore', 'Mermaidcore', 'Dark Academia', 
  'Light Academia', 'Gothic', 'Romantic Goth', 'Witchcore', 'Vampirecore', 
  'Grunge', 'Crowcore', 'Old Money', 'Vintage', 'Victorian', 'Regencycore', 
  'Royalcore', 'Grandmacore', 'Clean Girl', 'Vanilla Girl', 'Baddie', 'E-Girl', 
  'Scene', 'Emo', 'Y2K', 'McBling', 'Dreamcore', 'Weirdcore', 'Spacecore', 
  'Celestialcore', 'Mooncore', 'Stargazercore', 'Fairy Grunge',
  'Cybercore', 'Twee', 'Mob Wife', 'Gorpcore', 'Steampunk'
];

/**
 * Core curated questions with strict Pinterest-style aesthetic alignment.
 */
const BASE_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "What type of morning sounds most appealing?",
    type: 'text',
    options: [
      { text: "Reading beside a window while it rains", weights: { 'Dark Academia': 8, 'Cottagecore': 6, 'Gothic': 5, 'Witchcore': 4, 'Steampunk': 5 } },
      { text: "Walking through a flower garden", weights: { 'Bloomcore': 10, 'Fairycore': 8, 'Princesscore': 7, 'Naturecore': 6, 'Twee': 7 } },
      { text: "Getting ready while your favorite playlist is playing", weights: { 'Baddie': 8, 'Y2K': 10, 'E-Girl': 7, 'McBling': 9, 'Cybercore': 8 } },
      { text: "Exploring a quiet old town before anyone wakes up", weights: { 'Vintage': 9, 'Old Money': 8, 'Light Academia': 10, 'Victorian': 4 } }
    ]
  },
  {
    id: 2,
    text: "Which drink would you choose?",
    type: 'text',
    options: [
      { text: "Strawberry milk", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Lovecore': 8, 'Dollcore': 7, 'Angelcore': 6 } },
      { text: "Matcha latte", weights: { 'Clean Girl': 10, 'Vanilla Girl': 9, 'Naturecore': 7, 'Twee': 6 } },
      { text: "Black coffee", weights: { 'Dark Academia': 10, 'Grunge': 8, 'Gothic': 7, 'Old Money': 6, 'Mob Wife': 5 } },
      { text: "Fresh iced lemonade", weights: { 'Cottagecore': 10, 'Bloomcore': 8, 'Grandmacore': 7, 'Vintage': 6, 'Gorpcore': 5 } }
    ]
  },
  {
    id: 3,
    text: "Choose your dream bedroom.",
    type: 'image',
    options: [
      { text: "Pastel with bows and lace", imageUrl: "https://picsum.photos/seed/coquette_bed/600/800", imageHint: "coquette bedroom", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Princesscore': 8, 'Dollcore': 7 } },
      { text: "Cozy wooden cottage", imageUrl: "https://picsum.photos/seed/cottage_bed/600/800", imageHint: "cottagecore bedroom", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Gorpcore': 7 } },
      { text: "Luxurious modern beige", imageUrl: "https://picsum.photos/seed/minimal_bed/600/800", imageHint: "minimalist luxury", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } },
      { text: "Dark library with books", imageUrl: "https://picsum.photos/seed/academia_bed/600/800", imageHint: "dark academia", weights: { 'Dark Academia': 10, 'Gothic': 9, 'Victorian': 8, 'Steampunk': 7 } }
    ]
  },
  {
    id: 5,
    text: "Choose your favorite bouquet.",
    type: 'image',
    options: [
      { text: "Pink roses", imageUrl: "https://picsum.photos/seed/roses_vibe/600/600", imageHint: "pink roses", weights: { 'Coquette': 10, 'Princesscore': 9, 'Lovecore': 8, 'Soft Girl': 7 } },
      { text: "Colorful wildflowers", imageUrl: "https://picsum.photos/seed/wildflowers_vibe/600/600", imageHint: "wildflowers field", weights: { 'Bloomcore': 10, 'Fairycore': 9 } },
      { text: "Lavender bouquet", imageUrl: "https://picsum.photos/seed/lavender_vibe/600/600", imageHint: "lavender aesthetic", weights: { 'Cottagecore': 10, 'Light Academia': 9, 'Vanilla Girl': 8, 'Twee': 7 } },
      { text: "White lilies", imageUrl: "https://picsum.photos/seed/lilies_vibe/600/600", imageHint: "white lilies", weights: { 'Angelcore': 10, 'Old Money': 9, 'Victorian': 7 } }
    ]
  },
  {
    id: 8,
    text: "Choose your favorite café.",
    type: 'image',
    options: [
      { text: "Cute pastel dessert café", imageUrl: "https://picsum.photos/seed/pastel_cafe/600/600", imageHint: "pastel cafe", weights: { 'Soft Girl': 10, 'Coquette': 9, 'Lovecore': 8 } },
      { text: "Rustic countryside café", imageUrl: "https://picsum.photos/seed/cottage_cafe/600/600", imageHint: "cottage cafe", weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Naturecore': 8 } },
      { text: "Elegant luxury café", imageUrl: "https://picsum.photos/seed/luxury_cafe/600/600", imageHint: "minimalist cafe", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } },
      { text: "Cozy bookstore café", imageUrl: "https://picsum.photos/seed/library_cafe/600/600", imageHint: "bookstore cafe", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Victorian': 8 } }
    ]
  },
  {
    id: 11,
    text: "Choose the outfit you'd wear.",
    type: 'image',
    options: [
      { text: "Ribbon cardigan and pleated skirt", imageUrl: "https://picsum.photos/seed/coquette_outfit/600/800", imageHint: "coquette outfit", weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8, 'Dollcore': 7 } },
      { text: "Oversized sweater and long skirt", imageUrl: "https://picsum.photos/seed/cottage_outfit/600/800", imageHint: "cottagecore fashion", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Twee': 7 } },
      { text: "Black layered gothic outfit", imageUrl: "https://picsum.photos/seed/gothic_outfit/600/800", imageHint: "gothic fashion", weights: { 'Gothic': 10, 'Romantic Goth': 9, 'Vampirecore': 8, 'Steampunk': 7 } },
      { text: "Elegant beige blazer and trousers", imageUrl: "https://picsum.photos/seed/oldmoney_outfit/600/800", imageHint: "old money", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } }
    ]
  },
  {
    id: 14,
    text: "Choose the landscape that you'd love to visit.",
    type: 'image',
    options: [
      { text: "Park filled with cherry blossoms", imageUrl: "https://picsum.photos/seed/cherry_blossom/1200/800", imageHint: "cherry blossoms", weights: { 'Soft Girl': 10, 'Bloomcore': 9, 'Fairycore': 8 } },
      { text: "Peaceful forest trail", imageUrl: "https://picsum.photos/seed/forest_trail/1200/800", imageHint: "mystical forest", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Forestcore': 8, 'Gorpcore': 7 } },
      { text: "Moonlit lake beneath stars", imageUrl: "https://picsum.photos/seed/starry_lake/1200/800", imageHint: "starry night", weights: { 'Celestialcore': 10, 'Mooncore': 9, 'Stargazercore': 8, 'Dreamcore': 7 } },
      { text: "Crystal-clear ocean beach", imageUrl: "https://picsum.photos/seed/clear_beach/1200/800", imageHint: "crystal beach", weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 7 } }
    ]
  },
  {
    id: 17,
    text: "Choose your favorite shoes.",
    type: 'image',
    options: [
      { text: "Ballet flats with ribbons", imageUrl: "https://picsum.photos/seed/ballet_flats/600/600", imageHint: "ballet flats", weights: { 'Balletcore': 10, 'Coquette': 9, 'Soft Girl': 8 } },
      { text: "Brown hiking boots", imageUrl: "https://picsum.photos/seed/hiking_boots/600/600", imageHint: "hiking boots", weights: { 'Gorpcore': 10, 'Naturecore': 9, 'Cottagecore': 8 } },
      { text: "Chunky black platform boots", imageUrl: "https://picsum.photos/seed/platform_boots/600/600", imageHint: "platform boots", weights: { 'Grunge': 10, 'Gothic': 9, 'E-Girl': 8, 'Emo': 7 } },
      { text: "Classic leather loafers", imageUrl: "https://picsum.photos/seed/leather_loafers/600/600", imageHint: "leather loafers", weights: { 'Old Money': 10, 'Dark Academia': 9, 'Light Academia': 8, 'Victorian': 7 } }
    ]
  },
  {
    id: 19,
    text: "Choose your dream reading corner.",
    type: 'image',
    options: [
      { text: "Window seat with lace curtains", imageUrl: "https://picsum.photos/seed/window_seat/600/800", imageHint: "window seat", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Twee': 8 } },
      { text: "Wooden cabin with plants", imageUrl: "https://picsum.photos/seed/cabin_reading/600/800", imageHint: "cabin interior", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Gorpcore': 8 } },
      { text: "Grand vintage library", imageUrl: "https://picsum.photos/seed/grand_library/600/800", imageHint: "vintage library", weights: { 'Dark Academia': 10, 'Victorian': 9, 'Royalcore': 8 } },
      { text: "Modern luxury lounge", imageUrl: "https://picsum.photos/seed/luxury_lounge/600/800", imageHint: "minimalist luxury", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 21,
    text: "Choose your favorite hairstyle.",
    type: 'image',
    options: [
      { text: "Soft curls with ribbons", imageUrl: "https://picsum.photos/seed/curl_ribbons/600/600", imageHint: "ribbon hairstyle", weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8 } },
      { text: "Loose natural waves", imageUrl: "https://picsum.photos/seed/natural_waves/600/600", imageHint: "natural waves", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Fairycore': 8 } },
      { text: "Straight black hair with bangs", imageUrl: "https://picsum.photos/seed/black_hair_bangs/600/600", imageHint: "grunge hair", weights: { 'Grunge': 10, 'Gothic': 9, 'E-Girl': 8, 'Emo': 7 } },
      { text: "Elegant sleek bun", imageUrl: "https://picsum.photos/seed/sleek_bun/600/600", imageHint: "sleek bun", weights: { 'Clean Girl': 10, 'Old Money': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 25,
    text: "Choose your favorite necklace.",
    type: 'image',
    options: [
      { text: "Pearl ribbon necklace", imageUrl: "https://picsum.photos/seed/pearl_ribbon/600/600", imageHint: "pearl necklace", weights: { 'Coquette': 10, 'Balletcore': 9, 'Old Money': 8 } },
      { text: "Pressed flower pendant", imageUrl: "https://picsum.photos/seed/pressed_flower/600/600", imageHint: "flower necklace", weights: { 'Cottagecore': 10, 'Fairycore': 9, 'Bloomcore': 8 } },
      { text: "Crescent moon pendant", imageUrl: "https://picsum.photos/seed/moon_pendant/600/600", imageHint: "moon necklace", weights: { 'Mooncore': 10, 'Celestialcore': 9, 'Witchcore': 8 } },
      { text: "Gold minimalist necklace", imageUrl: "https://picsum.photos/seed/gold_minimal/600/600", imageHint: "gold necklace", weights: { 'Clean Girl': 10, 'Mob Wife': 9, 'Old Money': 8 } }
    ]
  },
  {
    id: 31,
    text: "Choose your favorite companion.",
    type: 'image',
    options: [
      { text: "White bunny", imageUrl: "https://picsum.photos/seed/white_bunny/600/600", imageHint: "white bunny", weights: { 'Soft Girl': 10, 'Coquette': 9, 'Dollcore': 8 } },
      { text: "Wild fox", imageUrl: "https://picsum.photos/seed/wild_fox/600/600", imageHint: "fox nature", weights: { 'Naturecore': 10, 'Cottagecore': 9, 'Forestcore': 8 } },
      { text: "Black raven", imageUrl: "https://picsum.photos/seed/black_raven/600/600", imageHint: "black raven", weights: { 'Gothic': 10, 'Dark Academia': 9, 'Witchcore': 8, 'Crowcore': 10 } },
      { text: "Majestic dolphin", imageUrl: "https://picsum.photos/seed/dolphin_vibe/600/600", imageHint: "dolphin ocean", weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 8 } }
    ]
  }
];

// Re-generate dynamic questions with better Pinterest-aligned seeds and keywords
const DYNAMIC_QUESTIONS: QuizQuestion[] = Array.from({ length: 102 }, (_, i) => {
  const id = i + 35;
  const isImage = i % 3 === 0;
  
  const visualThemes = [
    { title: "Choose a cinematic escape.", hints: ["cinematic landscape", "mystical castle", "futuristic city", "desert sunset"] },
    { title: "Select a texture that speaks to you.", hints: ["silk fabric", "velvet texture", "rustic wood", "cool marble"] },
    { title: "Which digital archive calls to your soul?", hints: ["vaporwave grid", "vintage film", "glitch art", "minimalist design"] },
    { title: "Pick a secret sanctuary.", hints: ["hidden garden", "abandoned library", "neon rooftop", "crystal cave"] }
  ];

  const textThemes = [
    { title: "If you were a star in a film, what genre would it be?", options: ["Melancholic Indie", "Historical Drama", "Cyberpunk Thriller", "Whimsical Fantasy"] },
    { title: "Which abstract concept feels the most like you?", options: ["Ethereal Silence", "Controlled Chaos", "Nostalgic Warmth", "Calculated Precision"] },
    { title: "What is your preferred way to document life?", options: ["Film Photography", "Handwritten Journals", "Digital Vlogs", "Vintage Scrapbooks"] }
  ];

  if (isImage) {
    const theme = visualThemes[i % visualThemes.length];
    return {
      id,
      text: theme.title,
      type: 'image',
      options: theme.hints.map((hint, j) => {
        const weights: Partial<Record<AestheticCategory, number>> = {};
        const shuffled = [...CATEGORIES].sort(() => 0.5 - Math.random());
        shuffled.slice(0, 5).forEach(cat => weights[cat] = Math.floor(Math.random() * 5) + 5);
        return {
          text: hint.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
          imageUrl: `https://picsum.photos/seed/dyn_${id}_${j}/600/600`,
          imageHint: hint,
          weights
        };
      })
    };
  } else {
    const theme = textThemes[i % textThemes.length];
    return {
      id,
      text: theme.title,
      type: 'text',
      options: theme.options.map((opt) => {
        const weights: Partial<Record<AestheticCategory, number>> = {};
        const shuffled = [...CATEGORIES].sort(() => 0.5 - Math.random());
        shuffled.slice(0, 5).forEach(cat => weights[cat] = Math.floor(Math.random() * 5) + 5);
        return { text: opt, weights };
      })
    };
  }
});

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...BASE_QUESTIONS,
  ...DYNAMIC_QUESTIONS
];
