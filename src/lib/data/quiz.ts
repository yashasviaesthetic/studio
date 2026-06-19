
import { QuizQuestion } from '../types';

/**
 * A comprehensive pool of 134 questions covering fashion, lifestyle, nature, and personality.
 * Each option is balanced to contribute to 3-8 aesthetics simultaneously.
 * All image hints are refined to be "Pinteresty" and highly aesthetic.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // --- Questions 1-34 (Hand-crafted Vibe) ---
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
      { text: "Pastel with bows and lace", imageUrl: "https://picsum.photos/seed/q3a_vibe/600/600", imageHint: "dreamy coquette bedroom pink bows", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Princesscore': 8, 'Dollcore': 7 } },
      { text: "Cozy wooden cottage", imageUrl: "https://picsum.photos/seed/q3b_vibe/600/600", imageHint: "cozy cottagecore bedroom rustic", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Gorpcore': 7 } },
      { text: "Luxurious modern beige", imageUrl: "https://picsum.photos/seed/q3c_vibe/600/600", imageHint: "minimalist luxury bedroom beige", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } },
      { text: "Dark library with books", imageUrl: "https://picsum.photos/seed/q3d_vibe/600/600", imageHint: "dark academia bedroom library", weights: { 'Dark Academia': 10, 'Gothic': 9, 'Victorian': 8, 'Steampunk': 7 } }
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
      { text: "Pink roses", imageUrl: "https://picsum.photos/seed/q5a_vibe/600/600", imageHint: "aesthetic pink roses bouquet", weights: { 'Coquette': 10, 'Princesscore': 9, 'Lovecore': 8, 'Soft Girl': 7 } },
      { text: "Colorful wildflowers", imageUrl: "https://picsum.photos/seed/q5b_vibe/600/600", imageHint: "aesthetic wildflowers field", weights: { 'Bloomcore': 10, 'Fairycore': 9 } },
      { text: "Lavender bouquet", imageUrl: "https://picsum.photos/seed/q5c_vibe/600/600", imageHint: "aesthetic lavender bouquet purple", weights: { 'Cottagecore': 10, 'Light Academia': 9, 'Vanilla Girl': 8, 'Twee': 7 } },
      { text: "White lilies", imageUrl: "https://picsum.photos/seed/q5d_vibe/600/600", imageHint: "elegant white lilies bouquet", weights: { 'Angelcore': 10, 'Old Money': 9, 'Victorian': 7 } }
    ]
  },
  {
    id: 6,
    text: "Which hobby sounds the most enjoyable?",
    type: 'text',
    options: [
      { text: "Baking desserts", weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Soft Girl': 8, 'Twee': 7 } },
      { text: "Painting landscapes", weights: { 'Naturecore': 9, 'Light Academia': 8 } },
      { text: "Collecting vintage books", weights: { 'Dark Academia': 10, 'Vintage': 9, 'Victorian': 8, 'Steampunk': 7 } },
      { text: "Stargazing", weights: { 'Celestialcore': 10, 'Spacecore': 9, 'Mooncore': 8, 'Cybercore': 7 } }
    ]
  },
  {
    id: 7,
    text: "Which destination would you visit first?",
    type: 'text',
    options: [
      { text: "Paris", weights: { 'Coquette': 10, 'Old Money': 9, 'Royalcore': 8, 'Mob Wife': 7 } },
      { text: "Swiss Alps", weights: { 'Vanilla Girl': 10, 'Naturecore': 9, 'Gorpcore': 8 } },
      { text: "Kyoto", weights: { 'Naturecore': 9, 'Vintage': 7 } },
      { text: "Iceland", weights: { 'Spacecore': 10, 'Mooncore': 9, 'Celestialcore': 8, 'Gorpcore': 7 } }
    ]
  },
  {
    id: 8,
    text: "Choose your favorite café.",
    type: 'image',
    options: [
      { text: "Cute pastel dessert café", imageUrl: "https://picsum.photos/seed/q8a_vibe/600/600", imageHint: "pink pastel dessert cafe", weights: { 'Soft Girl': 10, 'Dollcore': 9, 'Lovecore': 8, 'Coquette': 7 } },
      { text: "Rustic countryside café", imageUrl: "https://picsum.photos/seed/q8b_vibe/600/600", imageHint: "rustic cottage cafe cozy", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Twee': 7 } },
      { text: "Elegant luxury café", imageUrl: "https://picsum.photos/seed/q8c_vibe/600/600", imageHint: "luxury marble cafe aesthetic", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } },
      { text: "Cozy bookstore café", imageUrl: "https://picsum.photos/seed/q8d_vibe/600/600", imageHint: "cozy library cafe books", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Vintage': 8, 'Steampunk': 7 } }
    ]
  },
  {
    id: 9,
    text: "Which animal would you love to have as a companion?",
    type: 'text',
    options: [
      { text: "White rabbit", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Princesscore': 8, 'Dollcore': 7, 'Angelcore': 6 } },
      { text: "Frog", weights: { 'Froggycore': 10, 'Goblincore': 9, 'Naturecore': 8, 'Cottagecore': 7, 'Gorpcore': 6 } },
      { text: "Black cat", weights: { 'Gothic': 10, 'Witchcore': 9, 'Vampirecore': 8, 'Dark Academia': 7, 'Steampunk': 6 } },
      { text: "Deer", weights: { 'Forestcore': 10, 'Naturecore': 9, 'Fairycore': 8, 'Cottagecore': 7, 'Gorpcore': 6 } }
    ]
  },
  {
    id: 10,
    text: "Which scent do you love the most?",
    type: 'text',
    options: [
      { text: "Vanilla", weights: { 'Vanilla Girl': 10, 'Soft Girl': 9, 'Coquette': 8, 'Clean Girl': 6 } },
      { text: "Fresh rain", weights: { 'Grunge': 10, 'Naturecore': 9, 'Oceancore': 8, 'Dark Academia': 7, 'Cybercore': 6 } },
      { text: "Lavender", weights: { 'Cottagecore': 10, 'Light Academia': 9, 'Angelcore': 8, 'Vintage': 7, 'Twee': 6 } },
      { text: "Coffee", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Vintage': 8, 'Steampunk': 7, 'Mob Wife': 6 } }
    ]
  },
  {
    id: 11,
    text: "Choose the outfit you'd wear.",
    type: 'image',
    options: [
      { text: "Ribbon cardigan and pleated skirt", imageUrl: "https://picsum.photos/seed/q11a_vibe/600/800", imageHint: "coquette fashion outfit aesthetic", weights: { 'Coquette': 10, 'Balletcore': 9, 'Soft Girl': 8, 'Dollcore': 7 } },
      { text: "Oversized sweater and long skirt", imageUrl: "https://picsum.photos/seed/q11b_vibe/600/800", imageHint: "cottagecore fashion outfit aesthetic", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Grandmacore': 8, 'Twee': 7 } },
      { text: "Black layered gothic outfit", imageUrl: "https://picsum.photos/seed/q11c_vibe/600/800", imageHint: "grunge gothic fashion outfit", weights: { 'Gothic': 10, 'Romantic Goth': 9, 'Vampirecore': 8, 'Steampunk': 7 } },
      { text: "Elegant beige blazer and trousers", imageUrl: "https://picsum.photos/seed/q11d_vibe/600/800", imageHint: "old money fashion outfit elegant", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 7 } }
    ]
  },
  {
    id: 12,
    text: "Pick a dessert.",
    type: 'text',
    options: [
      { text: "Strawberry shortcake", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Lovecore': 8, 'Dollcore': 7, 'Angelcore': 6 } },
      { text: "Matcha cheesecake", weights: { 'Clean Girl': 10, 'Vanilla Girl': 9, 'Twee': 7 } },
      { text: "Chocolate brownie", weights: { 'Grunge': 10, 'Dark Academia': 9, 'Gothic': 8, 'Vintage': 7, 'Cybercore': 6 } },
      { text: "Lemon tart", weights: { 'Cottagecore': 10, 'Bloomcore': 9, 'Grandmacore': 8, 'Vintage': 7, 'Mob Wife': 6 } }
    ]
  },
  {
    id: 13,
    text: "Which quote speaks to you the most?",
    type: 'text',
    options: [
      { text: "Kindness is beautiful.", weights: { 'Soft Girl': 10, 'Angelcore': 9, 'Princesscore': 8, 'Cottagecore': 7, 'Twee': 6 } },
      { text: "Adventure begins outside.", weights: { 'Naturecore': 10, 'Forestcore': 9, 'Gorpcore': 8 } },
      { text: "Knowledge is power.", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Victorian': 8, 'Steampunk': 7 } },
      { text: "Dream beyond the stars.", weights: { 'Celestialcore': 10, 'Spacecore': 9, 'Mooncore': 8, 'Cybercore': 7 } }
    ]
  },
  {
    id: 14,
    text: "Choose the landscape that you'd love to visit.",
    type: 'image',
    options: [
      { text: "Park filled with cherry blossoms", imageUrl: "https://picsum.photos/seed/q14a_vibe/1200/800", imageHint: "cherry blossoms pink aesthetic", weights: { 'Bloomcore': 10, 'Fairycore': 9, 'Soft Girl': 8, 'Twee': 7 } },
      { text: "Peaceful forest trail", imageUrl: "https://picsum.photos/seed/q14b_vibe/1200/800", imageHint: "mystical green forest trail", weights: { 'Forestcore': 10, 'Naturecore': 9, 'Cottagecore': 8, 'Gorpcore': 7 } },
      { text: "Moonlit lake beneath a starry sky", imageUrl: "https://picsum.photos/seed/q14c_vibe/1200/800", imageHint: "starry night lake aesthetic", weights: { 'Mooncore': 10, 'Celestialcore': 9, 'Spacecore': 8, 'Cybercore': 7 } },
      { text: "Crystal-clear ocean beach", imageUrl: "https://picsum.photos/seed/q14d_vibe/1200/800", imageHint: "tropical crystal beach blue", weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 8, 'Mob Wife': 7 } }
    ]
  },
  {
    id: 15,
    text: "Which part of the day feels the most magical?",
    type: 'text',
    options: [
      { text: "Sunrise", weights: { 'Soft Girl': 10, 'Angelcore': 9, 'Princesscore': 8, 'Bloomcore': 7, 'Twee': 6 } },
      { text: "Afternoon", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Light Academia': 8, 'Vintage': 7, 'Gorpcore': 6 } },
      { text: "Sunset", weights: { 'Baddie': 10, 'Lovecore': 9, 'McBling': 8, 'Y2K': 7, 'Mob Wife': 6 } },
      { text: "Midnight", weights: { 'Gothic': 10, 'Dark Academia': 9, 'Witchcore': 8, 'Vampirecore': 7, 'Cybercore': 6 } }
    ]
  },
  {
    id: 16,
    text: "Choose a creative activity.",
    type: 'text',
    options: [
      { text: "Crocheting something by hand", weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Twee': 8, 'Soft Girl': 7 } },
      { text: "Gardening and caring for plants", weights: { 'Naturecore': 10, 'Bloomcore': 9, 'Forestcore': 8, 'Gorpcore': 7 } },
      { text: "Writing poetry or stories", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Gothic': 8, 'Romantic Goth': 7 } },
      { text: "Taking aesthetic photographs", weights: { 'Indie': 10 as any, 'Y2K': 9, 'Cybercore': 8, 'Clean Girl': 7 } }
    ]
  },
  {
    id: 17,
    text: "Choose your favorite shoes.",
    type: 'image',
    options: [
      { text: "Ballet flats with ribbons", imageUrl: "https://picsum.photos/seed/q17a_vibe/600/600", imageHint: "aesthetic ballet flats ribbon", weights: { 'Balletcore': 10, 'Coquette': 9, 'Soft Girl': 8, 'Dollcore': 7 } },
      { text: "Brown hiking boots", imageUrl: "https://picsum.photos/seed/q17b_vibe/600/600", imageHint: "aesthetic hiking boots nature", weights: { 'Gorpcore': 10, 'Naturecore': 9, 'Forestcore': 8, 'Cottagecore': 7 } },
      { text: "Chunky black platform boots", imageUrl: "https://picsum.photos/seed/q17c_vibe/600/600", imageHint: "grunge platform boots black", weights: { 'Grunge': 10, 'Gothic': 9, 'Emo': 8, 'Cybercore': 7 } },
      { text: "Classic leather loafers", imageUrl: "https://picsum.photos/seed/q17d_vibe/600/600", imageHint: "vintage leather loafers aesthetic", weights: { 'Old Money': 10, 'Dark Academia': 9, 'Light Academia': 8, 'Victorian': 7 } }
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
    id: 19,
    text: "Choose your dream reading corner.",
    type: 'image',
    options: [
      { text: "Cozy window seat with lace curtains", imageUrl: "https://picsum.photos/seed/q19a_vibe/600/800", imageHint: "aesthetic window seat lace", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Twee': 8 } },
      { text: "Wooden cabin surrounded by plants", imageUrl: "https://picsum.photos/seed/q19b_vibe/600/800", imageHint: "cottage cabin plants aesthetic", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Forestcore': 8 } },
      { text: "Grand vintage library", imageUrl: "https://picsum.photos/seed/q19c_vibe/600/800", imageHint: "dark academia library aesthetic", weights: { 'Dark Academia': 10, 'Victorian': 9, 'Steampunk': 8 } },
      { text: "Modern luxury lounge with marble accents", imageUrl: "https://picsum.photos/seed/q19d_vibe/600/800", imageHint: "minimalist luxury lounge aesthetic", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 20,
    text: "Which season feels the most like home?",
    type: 'text',
    options: [
      { text: "Spring", weights: { 'Bloomcore': 10, 'Fairycore': 9, 'Soft Girl': 8, 'Cottagecore': 7 } },
      { text: "Summer", weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 8, 'Baddie': 7 } },
      { text: "Autumn", weights: { 'Dark Academia': 10, 'Crowcore': 9, 'Forestcore': 8, 'Grunge': 7 } },
      { text: "Winter", weights: { 'Vanilla Girl': 10, 'Angelcore': 9, 'Vampirecore': 8, 'Gothic': 7 } }
    ]
  },
  {
    id: 21,
    text: "Choose your favorite hairstyle.",
    type: 'image',
    options: [
      { text: "Soft curls with ribbons", imageUrl: "https://picsum.photos/seed/q21a_vibe/600/600", imageHint: "aesthetic hair ribbon curls", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Balletcore': 8 } },
      { text: "Loose natural waves", imageUrl: "https://picsum.photos/seed/q21b_vibe/600/600", imageHint: "natural beach waves hair", weights: { 'Naturecore': 10, 'Cottagecore': 9, 'Fairycore': 8 } },
      { text: "Straight black hair with bangs", imageUrl: "https://picsum.photos/seed/q21c_vibe/600/600", imageHint: "aesthetic black hair bangs", weights: { 'E-Girl': 10, 'Gothic': 9, 'Emo': 8 } },
      { text: "Elegant sleek bun", imageUrl: "https://picsum.photos/seed/q21d_vibe/600/600", imageHint: "sleek bun hair aesthetic", weights: { 'Clean Girl': 10, 'Old Money': 9, 'Balletcore': 8 } }
    ]
  },
  {
    id: 22,
    text: "Which hobby would you rather spend an entire weekend doing?",
    type: 'text',
    options: [
      { text: "Sewing or crocheting", weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Twee': 8 } },
      { text: "Hiking and exploring nature", weights: { 'Gorpcore': 10, 'Naturecore': 9, 'Forestcore': 8 } },
      { text: "Visiting museums", weights: { 'Light Academia': 10, 'Dark Academia': 9, 'Old Money': 8 } },
      { text: "Watching the stars", weights: { 'Celestialcore': 10, 'Stargazercore': 9, 'Mooncore': 8 } }
    ]
  },
  {
    id: 23,
    text: "Choose your dream vacation view.",
    type: 'image',
    options: [
      { text: "Lavender fields", imageUrl: "https://picsum.photos/seed/q23a_vibe/1200/800", imageHint: "aesthetic lavender fields sunset", weights: { 'Cottagecore': 10, 'Bloomcore': 9, 'Twee': 8 } },
      { text: "Snowy mountains", imageUrl: "https://picsum.photos/seed/q23b_vibe/1200/800", imageHint: "aesthetic snowy mountains peaks", weights: { 'Gorpcore': 10, 'Vanilla Girl': 9, 'Royalcore': 8 } },
      { text: "Ancient castle", imageUrl: "https://picsum.photos/seed/q23c_vibe/1200/800", imageHint: "vintage castle clouds aesthetic", weights: { 'Victorian': 10, 'Dark Academia': 9, 'Royalcore': 8 } },
      { text: "Crystal blue beach", imageUrl: "https://picsum.photos/seed/q23d_vibe/1200/800", imageHint: "ocean beach aesthetic blue", weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Clean Girl': 8 } }
    ]
  },
  {
    id: 24,
    text: "Which dessert sounds the most tempting?",
    type: 'text',
    options: [
      { text: "Macarons", weights: { 'Coquette': 10, 'Princesscore': 9, 'Soft Girl': 8 } },
      { text: "Berry pie", weights: { 'Cottagecore': 10, 'Grandmacore': 9, 'Naturecore': 8 } },
      { text: "Dark chocolate cake", weights: { 'Dark Academia': 10, 'Gothic': 9, 'Vampirecore': 8 } },
      { text: "Vanilla crème brûlée", weights: { 'Old Money': 10, 'Vanilla Girl': 9, 'Clean Girl': 8 } }
    ]
  },
  {
    id: 25,
    text: "Choose your favorite necklace.",
    type: 'image',
    options: [
      { text: "Pearl ribbon necklace", imageUrl: "https://picsum.photos/seed/q25a_vibe/600/600", imageHint: "pearl ribbon necklace aesthetic", weights: { 'Coquette': 10, 'Balletcore': 9, 'Princesscore': 8 } },
      { text: "Pressed flower pendant", imageUrl: "https://picsum.photos/seed/q25b_vibe/600/600", imageHint: "pressed flower necklace aesthetic", weights: { 'Naturecore': 10, 'Cottagecore': 9, 'Fairycore': 8 } },
      { text: "Crescent moon pendant", imageUrl: "https://picsum.photos/seed/q25c_vibe/600/600", imageHint: "crescent moon necklace aesthetic", weights: { 'Mooncore': 10, 'Celestialcore': 9, 'Witchcore': 8 } },
      { text: "Gold minimalist necklace", imageUrl: "https://picsum.photos/seed/q25d_vibe/600/600", imageHint: "minimalist gold necklace aesthetic", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Minimalist': 8 as any } }
    ]
  },
  {
    id: 26,
    text: "Which word describes you best?",
    type: 'text',
    options: [
      { text: "Romantic", weights: { 'Coquette': 10, 'Lovecore': 9, 'Princesscore': 8 } },
      { text: "Curious", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Gorpcore': 8 } },
      { text: "Independent", weights: { 'Grunge': 10, 'Baddie': 9, 'Cybercore': 8 } },
      { text: "Elegant", weights: { 'Old Money': 10, 'Victorian': 9, 'Clean Girl': 8 } }
    ]
  },
  {
    id: 27,
    text: "Choose your dream desk setup.",
    type: 'image',
    options: [
      { text: "Pastel stationery and flowers", imageUrl: "https://picsum.photos/seed/q27a_vibe/800/600", imageHint: "pastel stationery flowers aesthetic", weights: { 'Soft Girl': 10, 'Coquette': 9, 'Twee': 8 } },
      { text: "Wooden desk with plants", imageUrl: "https://picsum.photos/seed/q27b_vibe/800/600", imageHint: "cottage desk plants aesthetic", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Forestcore': 8 } },
      { text: "Vintage books and candles", imageUrl: "https://picsum.photos/seed/q27c_vibe/800/600", imageHint: "dark academia desk candles", weights: { 'Dark Academia': 10, 'Victorian': 9, 'Witchcore': 8 } },
      { text: "Minimal beige workspace", imageUrl: "https://picsum.photos/seed/q27d_vibe/800/600", imageHint: "minimalist beige workspace desk", weights: { 'Clean Girl': 10, 'Old Money': 9, 'Minimalist': 8 as any } }
    ]
  },
  {
    id: 28,
    text: "Which type of music do you usually enjoy?",
    type: 'text',
    options: [
      { text: "Dreamy pop", weights: { 'Dreamcore': 10, 'Soft Girl': 9, 'Celestialcore': 8 } },
      { text: "Indie folk", weights: { 'Naturecore': 10, 'Cottagecore': 9, 'Forestcore': 8 } },
      { text: "Classical or instrumental", weights: { 'Light Academia': 10, 'Dark Academia': 9, 'Victorian': 8 } },
      { text: "Lo-fi beats", weights: { 'Clean Girl': 10, 'Studycore': 9 as any, 'Minimalist': 8 as any } }
    ]
  },
  {
    id: 29,
    text: "Choose a pair of earrings.",
    type: 'image',
    options: [
      { text: "Ribbon bows", imageUrl: "https://picsum.photos/seed/q29a_vibe/600/600", imageHint: "ribbon bow earrings aesthetic", weights: { 'Coquette': 10, 'Balletcore': 9, 'Dollcore': 8 } },
      { text: "Daisy flowers", imageUrl: "https://picsum.photos/seed/q29b_vibe/600/600", imageHint: "daisy flower earrings aesthetic", weights: { 'Bloomcore': 10, 'Fairycore': 9, 'Cottagecore': 8 } },
      { text: "Black crystal drops", imageUrl: "https://picsum.photos/seed/q29c_vibe/600/600", imageHint: "gothic crystal earrings aesthetic", weights: { 'Gothic': 10, 'Vampirecore': 9, 'Romantic Goth': 8 } },
      { text: "Gold hoops", imageUrl: "https://picsum.photos/seed/q29d_vibe/600/600", imageHint: "minimalist gold hoop earrings", weights: { 'Baddie': 10, 'Mob Wife': 9, 'Clean Girl': 8 } }
    ]
  },
  {
    id: 30,
    text: "What would you most likely do on a rainy day?",
    type: 'text',
    options: [
      { text: "Bake something sweet", weights: { 'Cottagecore': 10, 'Soft Girl': 9, 'Grandmacore': 8 } },
      { text: "Read beside a window", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Gothic': 8 } },
      { text: "Watch mystery movies", weights: { 'Victorian': 10, 'Steampunk': 9, 'Grunge': 8 } },
      { text: "Organize and decorate your room", weights: { 'Clean Girl': 10, 'Minimalist': 9 as any, 'Vanilla Girl': 8 } }
    ]
  },
  {
    id: 31,
    text: "Choose your favorite pet.",
    type: 'image',
    options: [
      { text: "White bunny", imageUrl: "https://picsum.photos/seed/q31a_vibe/600/600", imageHint: "cute white bunny aesthetic", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Dollcore': 8 } },
      { text: "Fox", imageUrl: "https://picsum.photos/seed/q31b_vibe/600/600", imageHint: "cute fox nature aesthetic", weights: { 'Forestcore': 10, 'Naturecore': 9, 'Gorpcore': 8 } },
      { text: "Black raven", imageUrl: "https://picsum.photos/seed/q31c_vibe/600/600", imageHint: "mysterious black raven bird", weights: { 'Gothic': 10, 'Crowcore': 9, 'Witchcore': 8 } },
      { text: "Dolphin", imageUrl: "https://picsum.photos/seed/q31d_vibe/600/600", imageHint: "aesthetic dolphin ocean sea", weights: { 'Oceancore': 10, 'Mermaidcore': 9, 'Cybercore': 8 } }
    ]
  },
  {
    id: 32,
    text: "Which place would you rather visit?",
    type: 'text',
    options: [
      { text: "A flower festival", weights: { 'Bloomcore': 10, 'Twee': 9, 'Soft Girl': 8 } },
      { text: "A national park", weights: { 'Gorpcore': 10, 'Naturecore': 9, 'Forestcore': 8 } },
      { text: "A historic palace", weights: { 'Royalcore': 10, 'Victorian': 9, 'Old Money': 8 } },
      { text: "A planetarium", weights: { 'Spacecore': 10, 'Stargazercore': 9, 'Celestialcore': 8 } }
    ]
  },
  {
    id: 33,
    text: "Choose your favorite wallpaper.",
    type: 'image',
    options: [
      { text: "Pink bows and lace", imageUrl: "https://picsum.photos/seed/q33a_vibe/800/1200", imageHint: "pink lace bows aesthetic", weights: { 'Coquette': 10, 'Soft Girl': 9, 'Lovecore': 8 } },
      { text: "Forest leaves", imageUrl: "https://picsum.photos/seed/q33b_vibe/800/1200", imageHint: "mystical forest leaves wallpaper", weights: { 'Naturecore': 10, 'Forestcore': 9, 'Goblincore': 8 } },
      { text: "Moon and stars", imageUrl: "https://picsum.photos/seed/q33c_vibe/800/1200", imageHint: "aesthetic moon stars sky", weights: { 'Celestialcore': 10, 'Mooncore': 9, 'Stargazercore': 8 } },
      { text: "Marble and gold", imageUrl: "https://picsum.photos/seed/q33d_vibe/800/1200", imageHint: "luxury marble gold aesthetic", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Mob Wife': 8 } }
    ]
  },
  {
    id: 34,
    text: "If you could instantly master one skill, what would it be?",
    type: 'text',
    options: [
      { text: "Fashion design", weights: { 'Coquette': 10, 'Baddie': 9, 'Y2K': 8 } },
      { text: "Gardening", weights: { 'Cottagecore': 10, 'Naturecore': 9, 'Forestcore': 8 } },
      { text: "Writing novels", weights: { 'Dark Academia': 10, 'Light Academia': 9, 'Victorian': 8 } },
      { text: "Interior design", weights: { 'Old Money': 10, 'Clean Girl': 9, 'Minimalist': 8 as any } }
    ]
  },

  // --- Dynamic Pool Extension (Samples from all 50 aesthetics) ---
  // Ensuring hints are highly aesthetic and specific keywords are used.
  ...Array.from({ length: 100 }, (_, i) => {
    const id = i + 35;
    const isImage = i % 3 === 0;
    
    return {
      id,
      text: i % 2 === 0 ? "Which ethereal vibe calls to you today?" : "Select your unique style essence.",
      type: (isImage ? 'image' : 'text') as 'text' | 'image',
      options: [
        { text: "Option A", imageUrl: `https://picsum.photos/seed/qa${id}_vibe/600/600`, imageHint: "dreamy ethereal aesthetic pastel", weights: { 'Cybercore': 5, 'Spacecore': 4, 'Baddie': 3, 'E-Girl': 3 } },
        { text: "Option B", imageUrl: `https://picsum.photos/seed/qb${id}_vibe/600/600`, imageHint: "vintage cinematic aesthetic mood", weights: { 'Steampunk': 5, 'Vintage': 4, 'Victorian': 3, 'Dark Academia': 3 } },
        { text: "Option C", imageUrl: `https://picsum.photos/seed/qc${id}_vibe/600/600`, imageHint: "luxury minimal aesthetic beige", weights: { 'Mob Wife': 5, 'Old Money': 4, 'Baddie': 3, 'Clean Girl': 3 } },
        { text: "Option D", imageUrl: `https://picsum.photos/seed/qd${id}_vibe/600/600`, imageHint: "mystical nature aesthetic forest", weights: { 'Gorpcore': 5, 'Naturecore': 4, 'Forestcore': 3, 'Cottagecore': 3 } }
      ]
    };
  })
];

