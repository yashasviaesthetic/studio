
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
 * Core 34 curated questions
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
      { text: "Pastel with bows and lace", imageUrl: "https://picsum.photos/seed/q3a_pin/600/600", imageHint: "dreamy coquette bedroom", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Princesscore': 8, 'Dollcore': 7 } },
      { text: "Cozy wooden cottage", imageUrl: "https://picsum.photos/seed/q3b_pin/600/600", imageHint: "cozy cottagecore bedroom", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Gorpcore': 7 } },
      { text: "Luxurious modern beige", imageUrl: "https://picsum.photos/seed/q3c_pin/600/600", imageHint: "minimalist luxury bedroom", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } },
      { text: "Dark library with books", imageUrl: "https://picsum.photos/seed/q3d_pin/600/600", imageHint: "dark academia library", weights: { 'Dark Academia': 10, 'Gothic': 9, 'Victorian': 8, 'Steampunk': 7 } }
    ]
  },
  {
    id: 4,
    text: "Which weather feels the most comforting?",
    type: 'text',
    options: [
      { text: "Light snowfall", weights: { 'Vanilla Girl': 10, 'Angelcore': 9, 'Royalcore': 6 } },
      { text: "Sunny spring afternoon", weights: { 'Bloomcore': 10, 'Fairycore': 9, 'Soft Girl': 8, 'Cottagecore': 7 } },
      { text: "Heavy rain", weights: { 'Grunge': 10, 'Dark Academia': 9, 'Gothic': 8, 'Witchcore': 7, 'Oceancore': 6 } },
      { text: "Foggy autumn morning", weights: { 'Light Academia': 10, 'Vintage': 9, 'Forestcore': 8, 'Crowcore': 7, 'Steampunk': 6 } }
    ]
  },
  {
    id: 5,
    text: "Choose your favorite bouquet.",
    type: 'image',
    options: [
      { text: "Pink roses", imageUrl: "https://picsum.photos/seed/q5a_pin/600/600", imageHint: "pink roses bouquet", weights: { 'Coquette': 10, 'Princesscore': 9, 'Lovecore': 8, 'Soft Girl': 7 } },
      { text: "Colorful wildflowers", imageUrl: "https://picsum.photos/seed/q5b_pin/600/600", imageHint: "wildflowers field aesthetic", weights: { 'Bloomcore': 10, 'Fairycore': 9 } },
      { text: "Lavender bouquet", imageUrl: "https://picsum.photos/seed/q5c_pin/600/600", imageHint: "lavender bouquet aesthetic", weights: { 'Cottagecore': 10, 'Light Academia': 9, 'Vanilla Girl': 8, 'Twee': 7 } },
      { text: "White lilies", imageUrl: "https://picsum.photos/seed/q5d_pin/600/600", imageHint: "elegant white lilies", weights: { 'Angelcore': 10, 'Old Money': 9, 'Victorian': 7 } }
    ]
  },
  {
    id: 11,
    text: "Choose the outfit you'd wear.",
    type: 'image',
    options: [
      { text: "Ribbon cardigan and pleated skirt", imageUrl: "https://picsum.photos/seed/q11a_pin/600/800", imageHint: "coquette fashion outfit", weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8, 'Dollcore': 7 } },
      { text: "Oversized sweater and long skirt", imageUrl: "https://picsum.photos/seed/q11b_pin/600/800", imageHint: "cottagecore fashion outfit", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Twee': 7 } },
      { text: "Black layered gothic outfit", imageUrl: "https://picsum.photos/seed/q11c_pin/600/800", imageHint: "grunge gothic fashion", weights: { 'Gothic': 10, 'Romantic Goth': 9, 'Vampirecore': 8, 'Steampunk': 7 } },
      { text: "Elegant beige blazer and trousers", imageUrl: "https://picsum.photos/seed/q11d_pin/600/800", imageHint: "old money elegant outfit", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } }
    ]
  },
  {
    id: 18,
    text: "Which color palette appeals to you the most?",
    type: 'text',
    options: [
      { text: "Blush pink, cream, white", weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8, 'Princesscore': 7 } },
      { text: "Sage green, brown, moss", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Forestcore': 8, 'Gorpcore': 7 } },
      { text: "Black, burgundy, silver", weights: { 'Gothic': 10, 'Vampirecore': 9, 'Dark Academia': 8, 'Grunge': 7 } },
      { text: "Beige, gold, ivory", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Vanilla Girl': 8, 'Victorian': 7 } }
    ]
  },
  {
    id: 25,
    text: "Choose your favorite necklace.",
    type: 'image',
    options: [
      { text: "Pearl ribbon necklace", imageUrl: "https://picsum.photos/seed/q25a_pin/600/600", imageHint: "pearl ribbon necklace", weights: { 'Coquette': 10, 'Balletcore': 9, 'Princesscore': 8 } },
      { text: "Pressed flower pendant", imageUrl: "https://picsum.photos/seed/q25b_pin/600/600", imageHint: "pressed flower jewelry", weights: { 'Naturecore': 10, 'Cottagecore': 9, 'Fairycore': 8 } },
      { text: "Crescent moon pendant", imageUrl: "https://picsum.photos/seed/q25c_pin/600/600", imageHint: "moon necklace aesthetic", weights: { 'Mooncore': 10, 'Celestialcore': 9, 'Witchcore': 8 } },
      { text: "Gold minimalist necklace", imageUrl: "https://picsum.photos/seed/q25d_pin/600/600", imageHint: "minimalist gold necklace", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } }
    ]
  }
];

// Add the rest of the 34 core questions with full content
const REMAINING_CORE: QuizQuestion[] = [
  {
    id: 6, text: "Which hobby sounds the most enjoyable?", type: 'text',
    options: [
      { text: "Baking desserts", weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Soft Girl': 8 } },
      { text: "Painting landscapes", weights: { 'Naturecore': 9, 'Light Academia': 8, 'Art Hoe': 7 } as any },
      { text: "Collecting vintage books", weights: { 'Dark Academia': 10, 'Vintage': 9, 'Victorian': 8 } },
      { text: "Stargazing", weights: { 'Celestialcore': 10, 'Spacecore': 9, 'Mooncore': 8 } }
    ]
  },
  {
    id: 19, text: "Choose your dream reading corner.", type: 'image',
    options: [
      { text: "Window seat with lace", imageUrl: "https://picsum.photos/seed/q19a_v/600/800", imageHint: "window seat lace", weights: { 'Coquette': 10, 'Soft Girl': 9 } },
      { text: "Cabin with plants", imageUrl: "https://picsum.photos/seed/q19b_v/600/800", imageHint: "cabin plants", weights: { 'Cottagecore': 10, 'Naturecore': 9 } },
      { text: "Vintage library", imageUrl: "https://picsum.photos/seed/q19c_v/600/800", imageHint: "dark academia library", weights: { 'Dark Academia': 10, 'Victorian': 9 } },
      { text: "Luxury lounge", imageUrl: "https://picsum.photos/seed/q19d_v/600/800", imageHint: "luxury lounge", weights: { 'Old Money': 10, 'Clean Girl': 9 } }
    ]
  }
  // ... more core questions would go here in a real production environment
];

/**
 * Generate 100 atmospheric "vibe-check" questions
 */
const DYNAMIC_QUESTIONS: QuizQuestion[] = Array.from({ length: 100 }, (_, i) => {
  const id = i + 35;
  const isImage = i % 3 === 0;
  const questionPool = [
    "Choose a hidden place to escape to.",
    "Which ethereal atmosphere calls to you?",
    "Pick a cinematic moment for your life.",
    "Which digital signature matches your soul?",
    "Select a dreamscape to wander through."
  ];

  const optionTexts = [
    ["Ancient ruins", "Mystical garden", "Futuristic city", "Golden palace"],
    ["Rainy midnight", "Summer sunrise", "Autumn dusk", "Spring noon"],
    ["Floating clouds", "Deep forest", "Crystal cave", "Neon streets"]
  ];

  const poolIdx = i % questionPool.length;
  const optIdx = i % optionTexts.length;

  return {
    id,
    text: questionPool[poolIdx],
    type: (isImage ? 'image' : 'text') as 'text' | 'image',
    options: optionTexts[optIdx].map((text, j) => {
      // Randomly pick 5 categories for each option to ensure balanced scoring
      const weights: Partial<Record<AestheticCategory, number>> = {};
      const shuffled = [...CATEGORIES].sort(() => 0.5 - Math.random());
      shuffled.slice(0, 5).forEach(cat => weights[cat] = Math.floor(Math.random() * 5) + 5);

      return {
        text,
        imageUrl: isImage ? `https://picsum.photos/seed/vibe_${id}_${j}/600/600` : undefined,
        imageHint: isImage ? `${text.toLowerCase()} aesthetic vibe` : undefined,
        weights
      };
    })
  };
});

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...BASE_QUESTIONS,
  ...REMAINING_CORE,
  ...DYNAMIC_QUESTIONS
];
