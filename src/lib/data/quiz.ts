
import { QuizQuestion, AestheticCategory } from '../types';
import placeholderData from '../../app/lib/placeholder-images.json';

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

const getPlaceholder = (id: string) => {
  const p = placeholderData.placeholderImages.find(img => img.id === id);
  return p ? { imageUrl: p.imageUrl, imageHint: p.imageHint } : { imageUrl: "https://picsum.photos/seed/default/600/600", imageHint: "aesthetic placeholder" };
};

const BASE_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "What type of morning sounds most appealing?",
    type: 'text',
    options: [
      { text: "Reading beside a window while it rains", weights: { 'Dark Academia': 8, 'Cottagecore': 6, 'Gothic': 5, 'Witchcore': 4, 'Steampunk': 5 } },
      { text: "Walking through a flower garden", weights: { 'Bloomcore': 10, 'Fairycore': 8, 'Princesscore': 7, 'Naturecore': 6, 'Twee': 7 } },
      { text: "Getting ready while your favorite playlist is playing", weights: { 'Baddie': 8, 'Y2K': 10, 'E-Girl': 7, 'McBling': 9, 'Cybercore': 8 } },
      { text: "Exploring a quiet old town before anyone else wakes up", weights: { 'Vintage': 9, 'Old Money': 8, 'Light Academia': 10, 'Victorian': 4 } }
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
      { text: "Pastel with bows and lace", ...getPlaceholder('coquette-bed'), weights: { 'Coquette': 10, 'Soft Girl': 9, 'Princesscore': 8, 'Dollcore': 7 } },
      { text: "Cozy wooden cottage", ...getPlaceholder('cottage-bed'), weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Gorpcore': 7 } },
      { text: "Luxurious modern beige", ...getPlaceholder('luxury-bed'), weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } },
      { text: "Dark library with books", ...getPlaceholder('academia-bed'), weights: { 'Dark Academia': 10, 'Gothic': 9, 'Victorian': 8, 'Steampunk': 7 } }
    ]
  },
  {
    id: 5,
    text: "Choose your favorite bouquet.",
    type: 'image',
    options: [
      { text: "Pink roses", ...getPlaceholder('pink-roses'), weights: { 'Coquette': 10, 'Princesscore': 9, 'Lovecore': 8, 'Soft Girl': 7 } },
      { text: "Colorful wildflowers", ...getPlaceholder('wildflowers'), weights: { 'Bloomcore': 10, 'Fairycore': 9 } },
      { text: "Lavender bouquet", ...getPlaceholder('lavender'), weights: { 'Cottagecore': 10, 'Light Academia': 9, 'Vanilla Girl': 8, 'Twee': 7 } },
      { text: "White lilies", ...getPlaceholder('white-lilies'), weights: { 'Angelcore': 10, 'Old Money': 9, 'Victorian': 7 } }
    ]
  },
  {
    id: 8,
    text: "Choose your favorite café.",
    type: 'image',
    options: [
      { text: "Cute pastel dessert café", ...getPlaceholder('pastel-cafe'), weights: { 'Soft Girl': 10, 'Coquette': 9, 'Lovecore': 8 } },
      { text: "Rustic countryside café", ...getPlaceholder('rustic-cafe'), weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Naturecore': 8 } },
      { text: "Elegant luxury café", ...getPlaceholder('elegant-cafe'), weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } },
      { text: "Cozy bookstore café", ...getPlaceholder('bookstore-cafe'), weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Victorian': 8 } }
    ]
  },
  {
    id: 11,
    text: "Choose the outfit you'd wear.",
    type: 'image',
    options: [
      { text: "Ribbon cardigan and pleated skirt", ...getPlaceholder('coquette-outfit'), weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8, 'Dollcore': 7 } },
      { text: "Oversized sweater and long skirt", ...getPlaceholder('cottage-outfit'), weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Twee': 7 } },
      { text: "Black layered gothic outfit", ...getPlaceholder('gothic-outfit'), weights: { 'Gothic': 10, 'Romantic Goth': 9, 'Vampirecore': 8, 'Steampunk': 7 } },
      { text: "Elegant beige blazer and trousers", ...getPlaceholder('oldmoney-outfit'), weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } }
    ]
  },
  {
    id: 14,
    text: "Choose the landscape that you'd love to visit.",
    type: 'image',
    options: [
      { text: "Park filled with cherry blossoms", ...getPlaceholder('cherry-blossom'), weights: { 'Soft Girl': 10, 'Bloomcore': 9, 'Fairycore': 8 } },
      { text: "Peaceful forest trail", ...getPlaceholder('forest-trail'), weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Forestcore': 8, 'Gorpcore': 7 } },
      { text: "Moonlit lake beneath stars", ...getPlaceholder('starry-lake'), weights: { 'Celestialcore': 10, 'Mooncore': 9, 'Stargazercore': 8, 'Dreamcore': 7 } },
      { text: "Crystal-clear ocean beach", ...getPlaceholder('ocean-beach'), weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 7 } }
    ]
  },
  {
    id: 17,
    text: "Choose your favorite shoes.",
    type: 'image',
    options: [
      { text: "Ballet flats with ribbons", ...getPlaceholder('ballet-flats'), weights: { 'Balletcore': 10, 'Coquette': 9, 'Soft Girl': 8 } },
      { text: "Brown hiking boots", ...getPlaceholder('hiking-boots'), weights: { 'Gorpcore': 10, 'Naturecore': 9, 'Cottagecore': 8 } },
      { text: "Chunky black platform boots", ...getPlaceholder('platform-boots'), weights: { 'Grunge': 10, 'Gothic': 9, 'E-Girl': 8, 'Emo': 7 } },
      { text: "Classic leather loafers", ...getPlaceholder('leather-loafers'), weights: { 'Old Money': 10, 'Dark Academia': 9, 'Light Academia': 8, 'Victorian': 7 } }
    ]
  },
  {
    id: 19,
    text: "Choose your dream reading corner.",
    type: 'image',
    options: [
      { text: "Window seat with lace curtains", ...getPlaceholder('lace-window'), weights: { 'Coquette': 10, 'Soft Girl': 9, 'Twee': 8 } },
      { text: "Wooden cabin with plants", ...getPlaceholder('wooden-cabin'), weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Gorpcore': 8 } },
      { text: "Grand vintage library", ...getPlaceholder('grand-library'), weights: { 'Dark Academia': 10, 'Victorian': 9, 'Royalcore': 8 } },
      { text: "Modern luxury lounge", ...getPlaceholder('luxury-lounge'), weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 21,
    text: "Choose your favorite hairstyle.",
    type: 'image',
    options: [
      { text: "Soft curls with ribbons", ...getPlaceholder('curls-ribbons'), weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8 } },
      { text: "Loose natural waves", ...getPlaceholder('natural-waves'), weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Fairycore': 8 } },
      { text: "Straight black hair with bangs", ...getPlaceholder('black-bangs'), weights: { 'Grunge': 10, 'Gothic': 9, 'E-Girl': 8, 'Emo': 7 } },
      { text: "Elegant sleek bun", ...getPlaceholder('sleek-bun'), weights: { 'Clean Girl': 10, 'Old Money': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 25,
    text: "Choose your favorite necklace.",
    type: 'image',
    options: [
      { text: "Pearl ribbon necklace", ...getPlaceholder('pearl-necklace'), weights: { 'Coquette': 10, 'Balletcore': 9, 'Old Money': 8 } },
      { text: "Pressed flower pendant", ...getPlaceholder('flower-pendant'), weights: { 'Cottagecore': 10, 'Fairycore': 9, 'Bloomcore': 8 } },
      { text: "Crescent moon pendant", ...getPlaceholder('moon-pendant'), weights: { 'Mooncore': 10, 'Celestialcore': 9, 'Witchcore': 8 } },
      { text: "Gold minimalist necklace", ...getPlaceholder('gold-minimal'), weights: { 'Clean Girl': 10, 'Mob Wife': 9, 'Old Money': 8 } }
    ]
  },
  {
    id: 27,
    text: "Choose your dream desk setup.",
    type: 'image',
    options: [
      { text: "Pastel stationery and flowers", ...getPlaceholder('pastel-desk'), weights: { 'Soft Girl': 10, 'Coquette': 9, 'Twee': 8 } },
      { text: "Wooden desk with plants", ...getPlaceholder('wooden-desk'), weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Gorpcore': 8 } },
      { text: "Vintage books and candles", ...getPlaceholder('vintage-desk'), weights: { 'Dark Academia': 10, 'Victorian': 9, 'Steampunk': 8 } },
      { text: "Minimal beige workspace", ...getPlaceholder('beige-workspace'), weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 29,
    text: "Choose a pair of earrings.",
    type: 'image',
    options: [
      { text: "Ribbon bows", ...getPlaceholder('ribbon-bows'), weights: { 'Coquette': 10, 'Soft Girl': 9, 'Balletcore': 8 } },
      { text: "Daisy flowers", ...getPlaceholder('daisy-earrings'), weights: { 'Bloomcore': 10, 'Cottagecore': 9, 'Naturecore': 8 } },
      { text: "Black crystal drops", ...getPlaceholder('crystal-earrings'), weights: { 'Gothic': 10, 'Dark Academia': 9, 'Vampirecore': 8 } },
      { text: "Gold hoops", ...getPlaceholder('gold-hoops'), weights: { 'Clean Girl': 10, 'Old Money': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 31,
    text: "Choose your favorite companion.",
    type: 'image',
    options: [
      { text: "White bunny", ...getPlaceholder('white-bunny'), weights: { 'Soft Girl': 10, 'Coquette': 9, 'Dollcore': 8 } },
      { text: "Wild fox", ...getPlaceholder('fox-nature'), weights: { 'Naturecore': 10, 'Cottagecore': 9, 'Forestcore': 8 } },
      { text: "Black raven", ...getPlaceholder('black-raven'), weights: { 'Gothic': 10, 'Dark Academia': 9, 'Witchcore': 8, 'Crowcore': 10 } },
      { text: "Majestic dolphin", ...getPlaceholder('dolphin-ocean'), weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 8 } }
    ]
  },
  {
    id: 33,
    text: "Choose your favorite wallpaper.",
    type: 'image',
    options: [
      { text: "Pink bows and lace", ...getPlaceholder('bow-wallpaper'), weights: { 'Coquette': 10, 'Soft Girl': 9, 'Dollcore': 8 } },
      { text: "Forest leaves", ...getPlaceholder('leaf-wallpaper'), weights: { 'Naturecore': 10, 'Cottagecore': 9, 'Gorpcore': 8 } },
      { text: "Moon and stars", ...getPlaceholder('star-wallpaper'), weights: { 'Mooncore': 10, 'Celestialcore': 9, 'Stargazercore': 8 } },
      { text: "Marble and gold", ...getPlaceholder('marble-wallpaper'), weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } }
    ]
  }
];

const DYNAMIC_QUESTIONS: QuizQuestion[] = Array.from({ length: 100 }, (_, i) => {
  const id = i + 40;
  const isImage = i % 2 === 0;
  const seedBase = `q_dyn_${id}`;
  
  const themes = [
    { title: "Select a texture that speaks to you.", hints: ["silk fabric aesthetic", "velvet texture aesthetic", "rough stone aesthetic", "sleek chrome aesthetic"] },
    { title: "Choose a cinematic vibe.", hints: ["cinematic ethereal sunset", "moody rainy street", "futuristic neon city", "vintage film morning"] },
    { title: "Which secret gate calls to you?", hints: ["mystical forest gate", "abandoned library door", "royal palace entrance", "modern minimal glass door"] }
  ];

  if (isImage) {
    const theme = themes[i % themes.length];
    return {
      id,
      text: theme.title,
      type: 'image',
      options: theme.hints.map((hint, j) => {
        const weights: Partial<Record<AestheticCategory, number>> = {};
        [...CATEGORIES].sort(() => 0.5 - Math.random()).slice(0, 5).forEach(c => weights[c] = 5);
        return {
          text: hint.split(' ').slice(0, 2).join(' '),
          imageUrl: `https://picsum.photos/seed/${seedBase}_${j}/600/600`,
          imageHint: hint,
          weights
        };
      })
    };
  } else {
    return {
      id,
      text: `Which ${i % 3 === 0 ? 'element' : 'concept'} defines your soul?`,
      type: 'text',
      options: ["The Stillness of Night", "The Warmth of Morning", "The Chaos of a Storm", "The Clarity of Noon"].map(opt => {
        const weights: Partial<Record<AestheticCategory, number>> = {};
        [...CATEGORIES].sort(() => 0.5 - Math.random()).slice(0, 5).forEach(c => weights[c] = 5);
        return { text: opt, weights };
      })
    };
  }
});

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...BASE_QUESTIONS,
  ...DYNAMIC_QUESTIONS
];
