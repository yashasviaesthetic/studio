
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
  },
  {
    id: 18,
    text: "Which color palette appeals to you the most?",
    type: 'text',
    options: [
      { text: "Blush pink, cream, white", weights: { 'Coquette': 10, 'Soft Girl': 8, 'Angelcore': 6, 'Barbiecore': 4 } },
      { text: "Sage green, brown, moss", weights: { 'Cottagecore': 10, 'Gorpcore': 7, 'Boho': 5, 'Bloomcore': 4 } },
      { text: "Black, burgundy, silver", weights: { 'Goth': 10, 'Dark Academia': 8, 'Grunge': 6, 'Dark Romanticism': 5 } },
      { text: "Beige, gold, ivory", weights: { 'Old Money': 10, 'Quiet Luxury': 8, 'Minimalist': 6, 'Mid-Century Modern': 5 } }
    ]
  },
  {
    id: 19,
    text: "Choose your dream reading corner.",
    type: 'image',
    options: [
      { text: "Cozy window seat", imageUrl: "https://picsum.photos/seed/q19a/600/800", imageHint: "window seat lace", weights: { 'Coquette': 10, 'Soft Girl': 7, 'Twee': 5, 'Light Academia': 4 } },
      { text: "Wooden cabin", imageUrl: "https://picsum.photos/seed/q19b/600/800", imageHint: "wooden cabin plants", weights: { 'Cottagecore': 10, 'Gorpcore': 7, 'Boho': 5, 'Indie': 4 } },
      { text: "Vintage library", imageUrl: "https://picsum.photos/seed/q19c/600/800", imageHint: "grand vintage library", weights: { 'Dark Academia': 10, 'Royalcore': 8, 'Vintage': 6, 'Light Academia': 5 } },
      { text: "Modern lounge", imageUrl: "https://picsum.photos/seed/q19d/600/800", imageHint: "luxury marble lounge", weights: { 'Quiet Luxury': 10, 'Old Money': 8, 'Minimalist': 6, 'Maximalist': 4 } }
    ]
  },
  {
    id: 20,
    text: "Which season feels the most like home?",
    type: 'text',
    options: [
      { text: "Spring", weights: { 'Bloomcore': 10, 'Cottagecore': 8, 'Soft Girl': 5, 'Angelcore': 4 } },
      { text: "Summer", weights: { 'Coastal Grandmother': 10, 'Ocean-core': 8, 'Indie': 6, 'Vaporwave': 4 } },
      { text: "Autumn", weights: { 'Dark Academia': 10, 'Gorpcore': 7, 'Vintage': 5, 'Grunge': 4 } },
      { text: "Winter", weights: { 'Minimalist': 10, 'Ethereal': 8, 'Goth': 5, 'Old Money': 4 } }
    ]
  },
  {
    id: 21,
    text: "Choose your favorite hairstyle.",
    type: 'image',
    options: [
      { text: "Soft curls with ribbons", imageUrl: "https://picsum.photos/seed/q21a/600/600", imageHint: "curls ribbons hair", weights: { 'Coquette': 10, 'Balletcore': 8, 'Barbiecore': 6, 'Soft Girl': 5 } },
      { text: "Loose natural waves", imageUrl: "https://picsum.photos/seed/q21b/600/600", imageHint: "loose natural waves", weights: { 'Boho': 10, 'Indie': 8, 'Art Hoe': 6, 'Retro': 4 } },
      { text: "Black hair with bangs", imageUrl: "https://picsum.photos/seed/q21c/600/600", imageHint: "black hair bangs", weights: { 'Goth': 10, 'Grunge': 8, 'Indie Sleaze': 5, 'Cyberpunk': 4 } },
      { text: "Elegant sleek bun", imageUrl: "https://picsum.photos/seed/q21d/600/600", imageHint: "elegant sleek bun", weights: { 'Clean Girl': 10, 'Old Money': 8, 'Minimalist': 6, 'Quiet Luxury': 5 } }
    ]
  },
  {
    id: 22,
    text: "Which hobby would you rather spend an entire weekend doing?",
    type: 'text',
    options: [
      { text: "Sewing or crocheting", weights: { 'Cottagecore': 10, 'Twee': 8, 'Retro': 5, 'Vintage': 4, 'Steampunk': 4 } },
      { text: "Hiking and exploring nature", weights: { 'Gorpcore': 10, 'Indie': 8, 'Normcore': 6, 'Boho': 5 } },
      { text: "Visiting museums", weights: { 'Dark Academia': 10, 'Art Hoe': 8, 'Royalcore': 6, 'Light Academia': 5 } },
      { text: "Watching the stars", weights: { 'Spacecore': 10, 'Ethereal': 8, 'Cyberpunk': 6, 'Angelcore': 5 } }
    ]
  },
  {
    id: 23,
    text: "Choose your dream vacation view.",
    type: 'image',
    options: [
      { text: "Lavender fields", imageUrl: "https://picsum.photos/seed/q23a/1200/800", imageHint: "lavender fields purple", weights: { 'Cottagecore': 10, 'Bloomcore': 8, 'Boho': 6, 'Soft Girl': 5 } },
      { text: "Snowy mountains", imageUrl: "https://picsum.photos/seed/q23b/1200/800", imageHint: "snowy mountains peaks", weights: { 'Gorpcore': 10, 'Minimalist': 7, 'Normcore': 5, 'Quiet Luxury': 4 } },
      { text: "Ancient castle", imageUrl: "https://picsum.photos/seed/q23c/1200/800", imageHint: "ancient stone castle", weights: { 'Royalcore': 10, 'Dark Academia': 8, 'Vintage': 6, 'Dark Romanticism': 5 } },
      { text: "Crystal blue beach", imageUrl: "https://picsum.photos/seed/q23d/1200/800", imageHint: "crystal blue beach", weights: { 'Coastal Grandmother': 10, 'Ocean-core': 8, 'Clean Girl': 5, 'Old Money': 4 } }
    ]
  },
  {
    id: 24,
    text: "Which dessert sounds the most tempting?",
    type: 'text',
    options: [
      { text: "Macarons", weights: { 'Coquette': 10, 'Soft Girl': 8, 'Barbiecore': 6, 'Balletcore': 5 } },
      { text: "Berry pie", weights: { 'Cottagecore': 10, 'Bloomcore': 7, 'Indie': 5, 'Twee': 4 } },
      { text: "Dark chocolate cake", weights: { 'Dark Academia': 10, 'Goth': 8, 'Dark Romanticism': 7, 'Grunge': 5 } },
      { text: "Vanilla crème brûlée", weights: { 'Old Money': 10, 'Quiet Luxury': 9, 'Minimalist': 6, 'Clean Girl': 5 } }
    ]
  },
  {
    id: 25,
    text: "Choose your favorite necklace.",
    type: 'image',
    options: [
      { text: "Pearl ribbon necklace", imageUrl: "https://picsum.photos/seed/q25a/600/600", imageHint: "pearl ribbon necklace", weights: { 'Coquette': 10, 'Old Money': 8, 'Royalcore': 6, 'Classic': 5 } },
      { text: "Pressed flower necklace", imageUrl: "https://picsum.photos/seed/q25b/600/600", imageHint: "pressed flower necklace", weights: { 'Cottagecore': 10, 'Boho': 8, 'Indie': 6, 'Art Hoe': 5 } },
      { text: "Crescent moon necklace", imageUrl: "https://picsum.photos/seed/q25c/600/600", imageHint: "crescent moon necklace", weights: { 'Ethereal': 10, 'Spacecore': 8, 'Goth': 5, 'Dark Romanticism': 4 } },
      { text: "Gold minimal necklace", imageUrl: "https://picsum.photos/seed/q25d/600/600", imageHint: "gold minimal necklace", weights: { 'Minimalist': 10, 'Clean Girl': 8, 'Quiet Luxury': 7, 'Old Money': 6 } }
    ]
  },
  {
    id: 26,
    text: "Which word describes you best?",
    type: 'text',
    options: [
      { text: "Romantic", weights: { 'Coquette': 10, 'Angelcore': 8, 'Soft Girl': 6, 'Dark Romanticism': 5 } },
      { text: "Curious", weights: { 'Dark Academia': 10, 'Indie': 8, 'Art Hoe': 6, 'Kidcore': 4 } },
      { text: "Independent", weights: { 'Grunge': 10, 'Streetwear': 8, 'Minimalist': 6, 'Cyberpunk': 5 } },
      { text: "Elegant", weights: { 'Old Money': 10, 'Quiet Luxury': 8, 'Royalcore': 6, 'Clean Girl': 5 } }
    ]
  },
  {
    id: 27,
    text: "Choose your dream desk setup.",
    type: 'image',
    options: [
      { text: "Pastel stationery", imageUrl: "https://picsum.photos/seed/q27a/800/600", imageHint: "pastel desk flowers", weights: { 'Soft Girl': 10, 'Art Hoe': 8, 'Kidcore': 6, 'Kawaii': 5 } },
      { text: "Wooden desk", imageUrl: "https://picsum.photos/seed/q27b/800/600", imageHint: "wooden desk plants", weights: { 'Cottagecore': 10, 'Gorpcore': 8, 'Boho': 6, 'Bloomcore': 5 } },
      { text: "Vintage books", imageUrl: "https://picsum.photos/seed/q27c/800/600", imageHint: "vintage desk books", weights: { 'Dark Academia': 10, 'Goth': 8, 'Vintage': 6, 'Retro': 4 } },
      { text: "Minimal beige", imageUrl: "https://picsum.photos/seed/q27d/800/600", imageHint: "minimal beige desk", weights: { 'Minimalist': 10, 'Clean Girl': 8, 'Quiet Luxury': 7, 'Old Money': 5 } }
    ]
  },
  {
    id: 28,
    text: "Which type of music do you usually enjoy?",
    type: 'text',
    options: [
      { text: "Dreamy pop", weights: { 'Coquette': 10, 'Soft Girl': 8, 'Ethereal': 6, 'Dreamcore': 5 } },
      { text: "Indie folk", weights: { 'Indie': 10, 'Cottagecore': 8, 'Boho': 6, 'Gorpcore': 5 } },
      { text: "Classical or instrumental", weights: { 'Dark Academia': 10, 'Old Money': 8, 'Royalcore': 6, 'Light Academia': 5 } },
      { text: "Lo-fi beats", weights: { 'Minimalist': 10, 'Vaporwave': 8, 'Cyberpunk': 6, 'Glitchcore': 4 } }
    ]
  },
  {
    id: 29,
    text: "Choose a pair of earrings.",
    type: 'image',
    options: [
      { text: "Ribbon bows", imageUrl: "https://picsum.photos/seed/q29a/600/600", imageHint: "ribbon bow earrings", weights: { 'Coquette': 10, 'Balletcore': 8, 'Angelcore': 6, 'Soft Girl': 5 } },
      { text: "Daisy flowers", imageUrl: "https://picsum.photos/seed/q29b/600/600", imageHint: "daisy flower earrings", weights: { 'Cottagecore': 10, 'Indie': 8, 'Bloomcore': 6, 'Boho': 5 } },
      { text: "Black crystal drops", imageUrl: "https://picsum.photos/seed/q29c/600/600", imageHint: "black crystal earrings", weights: { 'Goth': 10, 'Dark Romanticism': 8, 'Grunge': 6, 'Vintage': 5 } },
      { text: "Gold hoops", imageUrl: "https://picsum.photos/seed/q29d/600/600", imageHint: "gold hoop earrings", weights: { 'Baddie': 10, 'Clean Girl': 8, 'Streetwear': 6, 'Y2K': 5 } }
    ]
  },
  {
    id: 30,
    text: "What would you most likely do on a rainy day?",
    type: 'text',
    options: [
      { text: "Bake something sweet", weights: { 'Cottagecore': 10, 'Soft Girl': 8, 'Twee': 6, 'Bloomcore': 5 } },
      { text: "Read beside a window", weights: { 'Dark Academia': 10, 'Minimalist': 8, 'Vintage': 6, 'Quiet Luxury': 5 } },
      { text: "Watch mystery movies", weights: { 'Dark Romanticism': 10, 'Goth': 8, 'Grunge': 6, 'Dark Academia': 5 } },
      { text: "Organize your room", weights: { 'Minimalist': 10, 'Clean Girl': 8, 'Quiet Luxury': 6, 'Normcore': 5 } }
    ]
  },
  {
    id: 31,
    text: "Choose your favorite pet.",
    type: 'image',
    options: [
      { text: "White bunny", imageUrl: "https://picsum.photos/seed/q31a/600/600", imageHint: "white bunny pet", weights: { 'Coquette': 10, 'Angelcore': 8, 'Soft Girl': 6, 'Kawaii': 5 } },
      { text: "Fox", imageUrl: "https://picsum.photos/seed/q31b/600/600", imageHint: "fox animal pet", weights: { 'Cottagecore': 10, 'Gorpcore': 8, 'Indie': 6, 'Boho': 5 } },
      { text: "Black raven", imageUrl: "https://picsum.photos/seed/q31c/600/600", imageHint: "black raven bird", weights: { 'Goth': 10, 'Dark Romanticism': 8, 'Darkest Before Dawn': 6, 'Steampunk': 4 } },
      { text: "Dolphin", imageUrl: "https://picsum.photos/seed/q31d/600/600", imageHint: "dolphin ocean sea", weights: { 'Ocean-core': 10, 'Vaporwave': 8, 'Clean Girl': 6, 'Coastal Grandmother': 5 } }
    ]
  },
  {
    id: 32,
    text: "Which place would you rather visit?",
    type: 'text',
    options: [
      { text: "A flower festival", weights: { 'Bloomcore': 10, 'Coquette': 8, 'Cottagecore': 6, 'Soft Girl': 5 } },
      { text: "A national park", weights: { 'Gorpcore': 10, 'Boho': 8, 'Indie': 6, 'Normcore': 5 } },
      { text: "A historic palace", weights: { 'Royalcore': 10, 'Old Money': 8, 'Dark Academia': 6, 'Vintage': 5 } },
      { text: "A planetarium", weights: { 'Spacecore': 10, 'Cyberpunk': 8, 'Vaporwave': 6, 'Glitchcore': 4 } }
    ]
  },
  {
    id: 33,
    text: "Choose your favorite wallpaper.",
    type: 'image',
    options: [
      { text: "Pink bows and lace", imageUrl: "https://picsum.photos/seed/q33a/800/1200", imageHint: "pink bow wallpaper", weights: { 'Coquette': 10, 'Angelcore': 8, 'Soft Girl': 6, 'Barbiecore': 5 } },
      { text: "Forest leaves", imageUrl: "https://picsum.photos/seed/q33b/800/1200", imageHint: "forest leaves wallpaper", weights: { 'Cottagecore': 10, 'Gorpcore': 8, 'Boho': 6, 'Bloomcore': 5 } },
      { text: "Moon and stars", imageUrl: "https://picsum.photos/seed/q33c/800/1200", imageHint: "moon stars wallpaper", weights: { 'Ethereal': 10, 'Spacecore': 8, 'Goth': 6, 'Dark Romanticism': 5 } },
      { text: "Marble and gold", imageUrl: "https://picsum.photos/seed/q33d/800/1200", imageHint: "marble gold wallpaper", weights: { 'Old Money': 10, 'Quiet Luxury': 8, 'Minimalist': 6, 'Clean Girl': 5 } }
    ]
  },
  {
    id: 34,
    text: "If you could instantly master one skill, what would it be?",
    type: 'text',
    options: [
      { text: "Fashion design", weights: { 'Coquette': 10, 'Streetwear': 8, 'Art Hoe': 6, 'Y2K': 5 } },
      { text: "Gardening", weights: { 'Cottagecore': 10, 'Bloomcore': 8, 'Gorpcore': 6, 'Boho': 5 } },
      { text: "Writing novels", weights: { 'Dark Academia': 10, 'Dark Romanticism': 8, 'Royalcore': 6, 'Light Academia': 5 } },
      { text: "Interior design", weights: { 'Minimalist': 10, 'Mid-Century Modern': 10, 'Quiet Luxury': 8, 'Retro': 6 } }
    ]
  }
];
