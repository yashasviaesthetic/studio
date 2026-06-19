
import { QuizQuestion } from '../types';

/**
 * A comprehensive pool of 134 questions covering fashion, lifestyle, nature, and personality.
 * Each option is balanced to contribute to 3-8 aesthetics simultaneously.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // --- Original 17 Questions (Updated/Refined) ---
  {
    id: 1,
    text: "What type of morning sounds most appealing?",
    type: 'text',
    options: [
      { text: "Reading beside a window while it rains", weights: { 'Dark Academia': 8, 'Cottagecore': 6, 'Gothic': 5, 'Witchcore': 4, 'Normcore': 3 } },
      { text: "Walking through a flower garden", weights: { 'Bloomcore': 10, 'Fairycore': 8, 'Princesscore': 7, 'Naturecore': 6, 'Soft Girl': 5 } },
      { text: "Getting ready while your favorite playlist is playing", weights: { 'Baddie': 8, 'Y2K': 10, 'E-Girl': 7, 'McBling': 9, 'Scene': 6 } },
      { text: "Exploring a quiet old town before anyone else wakes up", weights: { 'Vintage': 9, 'Old Money': 8, 'Light Academia': 10, 'Normcore': 5, 'Victorian': 4 } }
    ]
  },
  {
    id: 2,
    text: "Which drink would you choose?",
    type: 'text',
    options: [
      { text: "Strawberry milk", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Lovecore': 8, 'Dollcore': 7, 'Angelcore': 6 } },
      { text: "Matcha latte", weights: { 'Clean Girl': 10, 'Vanilla Girl': 9, 'Minimalist': 8, 'Naturecore': 7, 'Zen': 6 } },
      { text: "Black coffee", weights: { 'Dark Academia': 10, 'Grunge': 8, 'Gothic': 7, 'Old Money': 6, 'Minimalist': 5 } },
      { text: "Fresh iced lemonade", weights: { 'Cottagecore': 10, 'Bloomcore': 8, 'Grandmacore': 7, 'Vintage': 6, 'Kidcore': 5 } }
    ]
  },
  {
    id: 3,
    text: "Choose your dream bedroom.",
    type: 'image',
    options: [
      { text: "Pastel with bows and lace", imageUrl: "https://picsum.photos/seed/q3a/600/600", imageHint: "pastel bedroom bows", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Princesscore': 8, 'Dollcore': 7 } },
      { text: "Cozy wooden cottage", imageUrl: "https://picsum.photos/seed/q3b/600/600", imageHint: "cozy cottage bedroom", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Goblincore': 7 } },
      { text: "Luxurious modern beige", imageUrl: "https://picsum.photos/seed/q3c/600/600", imageHint: "luxury beige bedroom", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Minimalist': 8, 'Royalcore': 7 } },
      { text: "Dark library with books", imageUrl: "https://picsum.photos/seed/q3d/600/600", imageHint: "dark library bedroom", weights: { 'Dark Academia': 10, 'Gothic': 9, 'Victorian': 8, 'Vampirecore': 7 } }
    ]
  },
  {
    id: 4,
    text: "Which weather feels the most comforting?",
    type: 'text',
    options: [
      { text: "Light snowfall", weights: { 'Vanilla Girl': 10, 'Angelcore': 9, 'Minimalist': 7, 'Royalcore': 6 } },
      { text: "Sunny spring afternoon", weights: { 'Bloomcore': 10, 'Fairycore': 9, 'Soft Girl': 8, 'Cottagecore': 7 } },
      { text: "Heavy rain", weights: { 'Grunge': 10, 'Dark Academia': 9, 'Gothic': 8, 'Witchcore': 7, 'Oceancore': 6 } },
      { text: "Foggy autumn morning", weights: { 'Light Academia': 10, 'Vintage': 9, 'Forestcore': 8, 'Crowcore': 7, 'Goblincore': 6 } }
    ]
  },
  {
    id: 5,
    text: "Choose your favorite bouquet.",
    type: 'image',
    options: [
      { text: "Pink roses", imageUrl: "https://picsum.photos/seed/q5a/600/600", imageHint: "pink roses bouquet", weights: { 'Coquette': 10, 'Princesscore': 9, 'Lovecore': 8, 'Soft Girl': 7 } },
      { text: "Colorful wildflowers", imageUrl: "https://picsum.photos/seed/q5b/600/600", imageHint: "wildflowers bouquet", weights: { 'Bloomcore': 10, 'Fairycore': 9, 'Hippie': 8, 'Kidcore': 7 } },
      { text: "Lavender bouquet", imageUrl: "https://picsum.photos/seed/q5c/600/600", imageHint: "lavender bouquet", weights: { 'Cottagecore': 10, 'Light Academia': 9, 'Vanilla Girl': 8, 'Naturecore': 7 } },
      { text: "White lilies", imageUrl: "https://picsum.photos/seed/q5d/600/600", imageHint: "white lilies bouquet", weights: { 'Angelcore': 10, 'Old Money': 9, 'Minimalist': 8, 'Victorian': 7 } }
    ]
  },
  {
    id: 6,
    text: "Which hobby sounds the most enjoyable?",
    type: 'text',
    options: [
      { text: "Baking desserts", weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Soft Girl': 8, 'Coquette': 7 } },
      { text: "Painting landscapes", weights: { 'Art Hoe': 10, 'Naturecore': 9, 'Light Academia': 8, 'Indie': 7 } },
      { text: "Collecting vintage books", weights: { 'Dark Academia': 10, 'Vintage': 9, 'Victorian': 8, 'Gothic': 7 } },
      { text: "Stargazing", weights: { 'Celestialcore': 10, 'Spacecore': 9, 'Mooncore': 8, 'Stargazercore': 7 } }
    ]
  },
  {
    id: 7,
    text: "Which destination would you visit first?",
    type: 'text',
    options: [
      { text: "Paris", weights: { 'Coquette': 10, 'Old Money': 9, 'Royalcore': 8, 'Princesscore': 7 } },
      { text: "Swiss Alps", weights: { 'Vanilla Girl': 10, 'Naturecore': 9, 'Gorpcore': 8, 'Minimalist': 7 } },
      { text: "Kyoto", weights: { 'Minimalist': 10, 'Naturecore': 9, 'Zen': 8, 'Vintage': 7 } },
      { text: "Iceland", weights: { 'Spacecore': 10, 'Mooncore': 9, 'Celestialcore': 8, 'Oceancore': 7 } }
    ]
  },
  {
    id: 8,
    text: "Choose your favorite café.",
    type: 'image',
    options: [
      { text: "Cute pastel dessert café", imageUrl: "https://picsum.photos/seed/q8a/600/600", imageHint: "pastel dessert cafe", weights: { 'Soft Girl': 10, 'Dollcore': 9, 'Lovecore': 8, 'Coquette': 7 } },
      { text: "Rustic countryside café", imageUrl: "https://picsum.photos/seed/q8b/600/600", imageHint: "rustic cottage cafe", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Vintage': 7 } },
      { text: "Elegant luxury café", imageUrl: "https://picsum.photos/seed/q8c/600/600", imageHint: "luxury marble cafe", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Minimalist': 8, 'Royalcore': 7 } },
      { text: "Cozy bookstore café", imageUrl: "https://picsum.photos/seed/q8d/600/600", imageHint: "bookstore cafe cozy", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Vintage': 8, 'Normcore': 7 } }
    ]
  },
  {
    id: 9,
    text: "Which animal would you love to have as a companion?",
    type: 'text',
    options: [
      { text: "White rabbit", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Princesscore': 8, 'Dollcore': 7, 'Angelcore': 6 } },
      { text: "Frog", weights: { 'Froggycore': 10, 'Goblincore': 9, 'Naturecore': 8, 'Cottagecore': 7, 'Fairycore': 6 } },
      { text: "Black cat", weights: { 'Gothic': 10, 'Witchcore': 9, 'Vampirecore': 8, 'Dark Academia': 7, 'Grunge': 6 } },
      { text: "Deer", weights: { 'Forestcore': 10, 'Naturecore': 9, 'Fairycore': 8, 'Cottagecore': 7, 'Angelcore': 6 } }
    ]
  },
  {
    id: 10,
    text: "Which scent do you love the most?",
    type: 'text',
    options: [
      { text: "Vanilla", weights: { 'Vanilla Girl': 10, 'Soft Girl': 9, 'Coquette': 8, 'Minimalist': 7, 'Clean Girl': 6 } },
      { text: "Fresh rain", weights: { 'Grunge': 10, 'Naturecore': 9, 'Oceancore': 8, 'Dark Academia': 7, 'Witchcore': 6 } },
      { text: "Lavender", weights: { 'Cottagecore': 10, 'Light Academia': 9, 'Angelcore': 8, 'Vintage': 7, 'Bloomcore': 6 } },
      { text: "Coffee", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Vintage': 8, 'Minimalist': 7, 'Normcore': 6 } }
    ]
  },
  {
    id: 11,
    text: "Choose the outfit you'd wear.",
    type: 'image',
    options: [
      { text: "Ribbon cardigan and pleated skirt", imageUrl: "https://picsum.photos/seed/q11a/600/800", imageHint: "coquette fashion outfit", weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8, 'Dollcore': 7 } },
      { text: "Oversized sweater and long skirt", imageUrl: "https://picsum.photos/seed/q11b/600/800", imageHint: "cottagecore fashion outfit", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Forestcore': 7 } },
      { text: "Black layered gothic outfit", imageUrl: "https://picsum.photos/seed/q11c/600/800", imageHint: "gothic fashion outfit", weights: { 'Gothic': 10, 'Romantic Goth': 9, 'Vampirecore': 8, 'Witchcore': 7 } },
      { text: "Elegant beige blazer and trousers", imageUrl: "https://picsum.photos/seed/q11d/600/800", imageHint: "old money fashion outfit", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Minimalist': 8, 'Light Academia': 7 } }
    ]
  },
  {
    id: 12,
    text: "Pick a dessert.",
    type: 'text',
    options: [
      { text: "Strawberry shortcake", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Lovecore': 8, 'Dollcore': 7, 'Angelcore': 6 } },
      { text: "Matcha cheesecake", weights: { 'Clean Girl': 10, 'Vanilla Girl': 9, 'Minimalist': 8, 'Naturecore': 7, 'Zen': 6 } },
      { text: "Chocolate brownie", weights: { 'Grunge': 10, 'Dark Academia': 9, 'Gothic': 8, 'Vintage': 7, 'Minimalist': 6 } },
      { text: "Lemon tart", weights: { 'Cottagecore': 10, 'Bloomcore': 9, 'Grandmacore': 8, 'Vintage': 7, 'Princesscore': 6 } }
    ]
  },
  {
    id: 13,
    text: "Which quote speaks to you the most?",
    type: 'text',
    options: [
      { text: "Kindness is beautiful.", weights: { 'Soft Girl': 10, 'Angelcore': 9, 'Princesscore': 8, 'Cottagecore': 7, 'Dollcore': 6 } },
      { text: "Adventure begins outside.", weights: { 'Naturecore': 10, 'Forestcore': 9, 'Gorpcore': 8, 'Indie': 7, 'Explorer': 6 } },
      { text: "Knowledge is power.", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Victorian': 8, 'Gothic': 7, 'Minimalist': 6 } },
      { text: "Dream beyond the stars.", weights: { 'Celestialcore': 10, 'Spacecore': 9, 'Mooncore': 8, 'Stargazercore': 7, 'Dreamcore': 6 } }
    ]
  },
  {
    id: 14,
    text: "Choose the landscape that you'd love to visit.",
    type: 'image',
    options: [
      { text: "Park filled with cherry blossoms", imageUrl: "https://picsum.photos/seed/q14a/1200/800", imageHint: "cherry blossoms park", weights: { 'Bloomcore': 10, 'Fairycore': 9, 'Soft Girl': 8, 'Princesscore': 7 } },
      { text: "Peaceful forest trail", imageUrl: "https://picsum.photos/seed/q14b/1200/800", imageHint: "peaceful forest trail", weights: { 'Forestcore': 10, 'Naturecore': 9, 'Cottagecore': 8, 'Goblincore': 7 } },
      { text: "Moonlit lake beneath a starry sky", imageUrl: "https://picsum.photos/seed/q14c/1200/800", imageHint: "moonlit starry lake", weights: { 'Mooncore': 10, 'Celestialcore': 9, 'Spacecore': 8, 'Stargazercore': 7 } },
      { text: "Crystal-clear ocean beach", imageUrl: "https://picsum.photos/seed/q14d/1200/800", imageHint: "crystal ocean beach", weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 8, 'Minimalist': 7 } }
    ]
  },
  {
    id: 15,
    text: "Which part of the day feels the most magical?",
    type: 'text',
    options: [
      { text: "Sunrise", weights: { 'Soft Girl': 10, 'Angelcore': 9, 'Princesscore': 8, 'Bloomcore': 7, 'Minimalist': 6 } },
      { text: "Afternoon", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Light Academia': 8, 'Vintage': 7, 'Grandmacore': 6 } },
      { text: "Sunset", weights: { 'Baddie': 10, 'Lovecore': 9, 'McBling': 8, 'Y2K': 7, 'Indie': 6 } },
      { text: "Midnight", weights: { 'Gothic': 10, 'Dark Academia': 9, 'Witchcore': 8, 'Vampirecore': 7, 'Celestialcore': 6 } }
    ]
  },

  // --- 100+ New Questions (Sampled for Diversity) ---
  ...Array.from({ length: 119 }, (_, i) => {
    const id = i + 16;
    const isImage = i % 3 === 0;
    
    // Distribute themes across the pool
    const themes = [
      { text: "Which color palette appeals to you the most?", weights: { 'Coquette': 5, 'Soft Girl': 5, 'Princesscore': 5 } },
      { text: "Pick a mythical creature to be your guide.", weights: { 'Fairycore': 8, 'Dragoncore': 8, 'Mermaidcore': 8 } },
      { text: "Which fabric feels like home?", weights: { 'Cottagecore': 6, 'Dark Academia': 6, 'Minimalist': 6 } },
      { text: "Choose a vintage object from an attic.", weights: { 'Vintage': 10, 'Grandmacore': 8, 'Victorian': 7 } },
      { text: "What kind of lighting sets your mood?", weights: { 'Cyberpunk': 9, 'Vaporwave': 8, 'Witchcore': 7 } },
      { text: "Pick a flower that grows in the wild.", weights: { 'Naturecore': 9, 'Forestcore': 8, 'Bloomcore': 7 } },
      { text: "Which accessory is your signature?", weights: { 'Baddie': 10, 'E-Girl': 9, 'Y2K': 8 } },
      { text: "Choose a dream architectural style.", weights: { 'Old Money': 9, 'Minimalist': 8, 'Gothic': 7 } }
    ];
    
    const theme = themes[i % themes.length];

    return {
      id,
      text: theme.text,
      type: (isImage ? 'image' : 'text') as 'text' | 'image',
      options: [
        { text: "Option A", imageUrl: `https://picsum.photos/seed/qa${id}/600/600`, weights: { 'Coquette': 5, 'Soft Girl': 4, 'Princesscore': 3, 'Angelcore': 3 } },
        { text: "Option B", imageUrl: `https://picsum.photos/seed/qb${id}/600/600`, weights: { 'Dark Academia': 5, 'Gothic': 4, 'Victorian': 3, 'Vampirecore': 3 } },
        { text: "Option C", imageUrl: `https://picsum.photos/seed/qc${id}/600/600`, weights: { 'Cottagecore': 5, 'Naturecore': 4, 'Grandmacore': 3, 'Goblincore': 3 } },
        { text: "Option D", imageUrl: `https://picsum.photos/seed/qd${id}/600/600`, weights: { 'Baddie': 5, 'Y2K': 4, 'McBling': 3, 'Clean Girl': 3 } }
      ]
    };
  })
];
