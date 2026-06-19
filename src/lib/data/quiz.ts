
import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "What type of morning sounds most appealing?",
    type: 'text',
    options: [
      { text: "Reading beside a window while it rains", weights: { 'Dark Academia': 10, 'Dark Romanticism': 7, 'Goth': 3 } },
      { text: "Walking through a flower garden", weights: { 'Cottagecore': 10, 'Bloomcore': 8, 'Angelcore': 4 } },
      { text: "Getting ready while your favorite playlist is playing", weights: { 'Streetwear': 8, 'Soft Girl': 8, 'Y2K': 6, 'Indie': 5 } },
      { text: "Exploring a quiet old town before anyone else wakes up", weights: { 'Old Money': 10, 'Vintage': 8, 'Quiet Luxury': 7 } }
    ]
  },
  {
    id: 2,
    text: "Which drink would you choose?",
    type: 'text',
    options: [
      { text: "Strawberry milk", weights: { 'Coquette': 10, 'Soft Girl': 8, 'Kawaii': 5 } },
      { text: "Matcha latte", weights: { 'Minimalist': 10, 'Clean Girl': 8, 'Zen': 5 } },
      { text: "Black coffee", weights: { 'Dark Academia': 10, 'Goth': 6, 'Minimalist': 5 } },
      { text: "Fresh iced lemonade", weights: { 'Cottagecore': 10, 'Coastal Grandmother': 8, 'Indie': 5 } }
    ]
  },
  {
    id: 3,
    text: "Choose your dream bedroom.",
    type: 'image',
    options: [
      { text: "Pastel Haven", imageUrl: "https://picsum.photos/seed/q3a/600/600", imageHint: "pastel bedroom bows", weights: { 'Coquette': 10, 'Balletcore': 8, 'Angelcore': 6 } },
      { text: "Cozy Cottage", imageUrl: "https://picsum.photos/seed/q3b/600/600", imageHint: "cozy cottage bedroom", weights: { 'Cottagecore': 10, 'Bloomcore': 7, 'Boho': 5 } },
      { text: "Luxury Minimalist", imageUrl: "https://picsum.photos/seed/q3c/600/600", imageHint: "luxury beige bedroom", weights: { 'Quiet Luxury': 10, 'Old Money': 8, 'Minimalist': 6 } },
      { text: "Dark Library", imageUrl: "https://picsum.photos/seed/q3d/600/600", imageHint: "dark library bedroom", weights: { 'Dark Academia': 10, 'Dark Romanticism': 8, 'Goth': 6 } }
    ]
  },
  {
    id: 4,
    text: "Which weather feels the most comforting?",
    type: 'text',
    options: [
      { text: "Light snowfall", weights: { 'Soft Girl': 10, 'Ethereal': 8, 'Angelcore': 6 } },
      { text: "Sunny spring afternoon", weights: { 'Bloomcore': 10, 'Cottagecore': 7, 'Indie': 5 } },
      { text: "Heavy rain", weights: { 'Dark Academia': 10, 'Goth': 8, 'Grunge': 6 } },
      { text: "Foggy autumn morning", weights: { 'Dark Romanticism': 10, 'Vintage': 7, 'Gorpcore': 5 } }
    ]
  },
  {
    id: 5,
    text: "Choose your favorite bouquet.",
    type: 'image',
    options: [
      { text: "Pink Roses", imageUrl: "https://picsum.photos/seed/q5a/600/600", imageHint: "pink roses bouquet", weights: { 'Coquette': 10, 'Angelcore': 7, 'Soft Girl': 5 } },
      { text: "Wildflowers", imageUrl: "https://picsum.photos/seed/q5b/600/600", imageHint: "wildflowers bouquet", weights: { 'Cottagecore': 10, 'Indie': 8, 'Boho': 6 } },
      { text: "Lavender", imageUrl: "https://picsum.photos/seed/q5c/600/600", imageHint: "lavender bouquet", weights: { 'Minimalist': 10, 'Quiet Luxury': 7, 'Clean Girl': 5 } },
      { text: "White Lilies", imageUrl: "https://picsum.photos/seed/q5d/600/600", imageHint: "white lilies bouquet", weights: { 'Old Money': 10, 'Ethereal': 8, 'Classic': 6 } }
    ]
  },
  {
    id: 6,
    text: "Which hobby sounds the most enjoyable?",
    type: 'text',
    options: [
      { text: "Baking desserts", weights: { 'Cottagecore': 10, 'Bloomcore': 6, 'Soft Girl': 5 } },
      { text: "Painting landscapes", weights: { 'Art Hoe': 10, 'Indie': 7, 'Cottagecore': 5 } },
      { text: "Collecting vintage books", weights: { 'Dark Academia': 10, 'Vintage': 8, 'Old Money': 5 } },
      { text: "Stargazing", weights: { 'Spacecore': 10, 'Ethereal': 7, 'Cyberpunk': 4 } }
    ]
  },
  {
    id: 7,
    text: "Which destination would you visit first?",
    type: 'text',
    options: [
      { text: "Paris", weights: { 'Old Money': 10, 'Coquette': 7, 'Quiet Luxury': 6 } },
      { text: "Swiss Alps", weights: { 'Gorpcore': 10, 'Old Money': 7, 'Minimalist': 5 } },
      { text: "Kyoto", weights: { 'Minimalist': 10, 'Clean Girl': 7, 'Cyberpunk': 5 } },
      { text: "Iceland", weights: { 'Cyberpunk': 8, 'Spacecore': 10, 'Gorpcore': 6 } }
    ]
  },
  {
    id: 8,
    text: "Choose your favorite café.",
    type: 'image',
    options: [
      { text: "Pastel Café", imageUrl: "https://picsum.photos/seed/q8a/600/600", imageHint: "pastel dessert cafe", weights: { 'Coquette': 10, 'Kawaii': 7, 'Soft Girl': 6 } },
      { text: "Rustic Café", imageUrl: "https://picsum.photos/seed/q8b/600/600", imageHint: "rustic cottage cafe", weights: { 'Cottagecore': 10, 'Boho': 6, 'Indie': 5 } },
      { text: "Elegant Café", imageUrl: "https://picsum.photos/seed/q8c/600/600", imageHint: "luxury marble cafe", weights: { 'Quiet Luxury': 10, 'Old Money': 8, 'Clean Girl': 6 } },
      { text: "Bookstore Café", imageUrl: "https://picsum.photos/seed/q8d/600/600", imageHint: "bookstore cafe cozy", weights: { 'Dark Academia': 10, 'Vintage': 7, 'Goth': 4 } }
    ]
  },
  {
    id: 9,
    text: "Which animal would you love to have as a companion?",
    type: 'text',
    options: [
      { text: "White rabbit", weights: { 'Coquette': 8, 'Angelcore': 10, 'Soft Girl': 6 } },
      { text: "Frog", weights: { 'Cottagecore': 10, 'Gorpcore': 7, 'Indie': 5 } },
      { text: "Black cat", weights: { 'Goth': 10, 'Dark Academia': 8, 'Dark Romanticism': 7 } },
      { text: "Deer", weights: { 'Bloomcore': 10, 'Old Money': 6, 'Ethereal': 8 } }
    ]
  },
  {
    id: 10,
    text: "Which scent do you love the most?",
    type: 'text',
    options: [
      { text: "Vanilla", weights: { 'Soft Girl': 10, 'Coquette': 7, 'Minimalist': 5 } },
      { text: "Fresh rain", weights: { 'Dark Academia': 8, 'Goth': 10, 'Gorpcore': 6 } },
      { text: "Lavender", weights: { 'Cottagecore': 10, 'Bloomcore': 7, 'Minimalist': 5 } },
      { text: "Coffee", weights: { 'Dark Academia': 10, 'Minimalist': 7, 'Quiet Luxury': 5 } }
    ]
  },
  {
    id: 11,
    text: "Choose the outfit you'd wear.",
    type: 'image',
    options: [
      { text: "Coquette Style", imageUrl: "https://picsum.photos/seed/q11a/600/800", imageHint: "coquette fashion outfit", weights: { 'Coquette': 10, 'Balletcore': 8, 'Soft Girl': 6 } },
      { text: "Cottagecore Style", imageUrl: "https://picsum.photos/seed/q11b/600/800", imageHint: "cottagecore fashion outfit", weights: { 'Cottagecore': 10, 'Bloomcore': 7, 'Indie': 5 } },
      { text: "Gothic Style", imageUrl: "https://picsum.photos/seed/q11c/600/800", imageHint: "gothic fashion outfit", weights: { 'Goth': 10, 'Grunge': 8, 'Cyberpunk': 5 } },
      { text: "Old Money Style", imageUrl: "https://picsum.photos/seed/q11d/600/800", imageHint: "old money fashion outfit", weights: { 'Old Money': 10, 'Quiet Luxury': 9, 'Minimalist': 7 } }
    ]
  },
  {
    id: 12,
    text: "Pick a dessert.",
    type: 'text',
    options: [
      { text: "Strawberry shortcake", weights: { 'Coquette': 10, 'Soft Girl': 8, 'Bloomcore': 5 } },
      { text: "Matcha cheesecake", weights: { 'Minimalist': 10, 'Zen': 8, 'Clean Girl': 7 } },
      { text: "Chocolate brownie", weights: { 'Dark Academia': 10, 'Grunge': 7, 'Indie': 5 } },
      { text: "Lemon tart", weights: { 'Cottagecore': 10, 'Coastal Grandmother': 8, 'Old Money': 5 } }
    ]
  },
  {
    id: 13,
    text: "Which quote speaks to you the most?",
    type: 'text',
    options: [
      { text: "\"Kindness is beautiful.\"", weights: { 'Angelcore': 10, 'Soft Girl': 8, 'Coquette': 7 } },
      { text: "\"Adventure begins outside.\"", weights: { 'Gorpcore': 10, 'Indie': 7, 'Boho': 6 } },
      { text: "\"Knowledge is power.\"", weights: { 'Dark Academia': 10, 'Vintage': 7, 'Classic': 6 } },
      { text: "\"Dream beyond the stars.\"", weights: { 'Spacecore': 10, 'Cyberpunk': 7, 'Ethereal': 8 } }
    ]
  },
  {
    id: 14,
    text: "Choose the landscape that you'd love to visit.",
    type: 'image',
    options: [
      { text: "Cherry Blossoms", imageUrl: "https://picsum.photos/seed/q14a/1200/800", imageHint: "cherry blossoms park", weights: { 'Bloomcore': 10, 'Coquette': 7, 'Angelcore': 5 } },
      { text: "Forest Trail", imageUrl: "https://picsum.photos/seed/q14b/1200/800", imageHint: "peaceful forest trail", weights: { 'Cottagecore': 10, 'Gorpcore': 8, 'Indie': 6 } },
      { text: "Starry Lake", imageUrl: "https://picsum.photos/seed/q14c/1200/800", imageHint: "moonlit starry lake", weights: { 'Dark Academia': 8, 'Spacecore': 10, 'Dark Romanticism': 7 } },
      { text: "Ocean Beach", imageUrl: "https://picsum.photos/seed/q14d/1200/800", imageHint: "crystal ocean beach", weights: { 'Coastal Grandmother': 10, 'Minimalist': 8, 'Clean Girl': 7 } }
    ]
  },
  {
    id: 15,
    text: "Which part of the day feels the most magical?",
    type: 'text',
    options: [
      { text: "Sunrise", weights: { 'Bloomcore': 10, 'Angelcore': 8, 'Soft Girl': 6 } },
      { text: "Afternoon", weights: { 'Minimalist': 10, 'Normcore': 8, 'Clean Girl': 7 } },
      { text: "Sunset", weights: { 'Cottagecore': 10, 'Indie': 7, 'Vaporwave': 5 } },
      { text: "Midnight", weights: { 'Dark Academia': 10, 'Goth': 9, 'Spacecore': 7 } }
    ]
  },
  {
    id: 16,
    text: "Choose a creative activity.",
    type: 'text',
    options: [
      { text: "Crocheting something by hand", weights: { 'Cottagecore': 10, 'Indie': 7, 'Twee': 5 } },
      { text: "Gardening and caring for plants", weights: { 'Bloomcore': 10, 'Cottagecore': 8, 'Boho': 6 } },
      { text: "Writing poetry or stories", weights: { 'Dark Academia': 10, 'Dark Romanticism': 8, 'Vintage': 6 } },
      { text: "Taking aesthetic photographs", weights: { 'Minimalist': 10, 'Indie': 8, 'Clean Girl': 7 } }
    ]
  },
  {
    id: 17,
    text: "Choose your favorite shoes.",
    type: 'image',
    options: [
      { text: "Ballet Flats", imageUrl: "https://picsum.photos/seed/q17a/600/600", imageHint: "ballet flats ribbons", weights: { 'Balletcore': 10, 'Coquette': 8, 'Soft Girl': 6 } },
      { text: "Hiking Boots", imageUrl: "https://picsum.photos/seed/q17b/600/600", imageHint: "brown hiking boots", weights: { 'Gorpcore': 10, 'Cottagecore': 6, 'Indie': 5 } },
      { text: "Platform Boots", imageUrl: "https://picsum.photos/seed/q17c/600/600", imageHint: "black platform boots", weights: { 'Goth': 10, 'Grunge': 9, 'Cyberpunk': 7 } },
      { text: "Leather Loafers", imageUrl: "https://picsum.photos/seed/q17d/600/600", imageHint: "leather loafers classic", weights: { 'Old Money': 10, 'Dark Academia': 8, 'Minimalist': 7 } }
    ]
  }
];
