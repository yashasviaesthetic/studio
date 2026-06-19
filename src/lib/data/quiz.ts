
import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Your ideal weekend morning looks like...",
    type: 'text',
    options: [
      { text: "Baking bread while listening to the birds", weights: { 'Cottagecore': 10, 'Grandmacore': 8, 'Naturecore': 6, 'Bloomcore': 5 } },
      { text: "A high-intensity Pilates session followed by a green smoothie", weights: { 'Clean Girl': 10, 'Vanilla Girl': 7, 'Minimalist': 5, 'Old Money': 4 } },
      { text: "Deep diving into a 19th-century mystery novel with black coffee", weights: { 'Dark Academia': 10, 'Victorian': 8, 'Gothic': 6, 'Romantic Goth': 5 } },
      { text: "Curating a new playlist and trying out a bold eyeliner look", weights: { 'E-Girl': 10, 'Baddie': 8, 'Y2K': 6, 'Scene': 5, 'Grunge': 4 } }
    ]
  },
  {
    id: 2,
    text: "Choose a sanctuary to get lost in.",
    type: 'image',
    options: [
      { text: "Sun-drenched library", imageUrl: "https://picsum.photos/seed/q2a/600/600", imageHint: "sunny library books", weights: { 'Light Academia': 10, 'Royalcore': 7, 'Regencycore': 6, 'Old Money': 5 } },
      { text: "Overgrown greenhouse", imageUrl: "https://picsum.photos/seed/q2b/600/600", imageHint: "overgrown greenhouse plants", weights: { 'Fairycore': 10, 'Naturecore': 8, 'Forestcore': 7, 'Goblincore': 6, 'Fairy Grunge': 5 } },
      { text: "Retro arcade at night", imageUrl: "https://picsum.photos/seed/q2c/600/600", imageHint: "retro neon arcade", weights: { 'Y2K': 10, 'Vaporwave': 8, 'Cyberpunk': 7, 'Kidcore': 6 } },
      { text: "Foggy shoreline", imageUrl: "https://picsum.photos/seed/q2d/600/600", imageHint: "foggy ocean shore", weights: { 'Oceancore': 10, 'Mermaidcore': 8, 'Dark Romanticism': 6, 'Grunge': 5 } }
    ]
  },
  {
    id: 3,
    text: "What describes your 'social battery' best?",
    type: 'text',
    options: [
      { text: "A small tea party with 2-3 close friends", weights: { 'Coquette': 10, 'Cottagecore': 8, 'Princesscore': 7, 'Regencycore': 6 } },
      { text: "Solo adventures exploring a new city", weights: { 'Minimalist': 10, 'Normcore': 8, 'Vintage': 7, 'Dark Academia': 6 } },
      { text: "Dancing at a loud, neon-lit club", weights: { 'Baddie': 10, 'E-Girl': 8, 'Cyberpunk': 7, 'Y2K': 6, 'McBling': 5 } },
      { text: "A quiet hike followed by a campfire", weights: { 'Gorpcore': 10, 'Forestcore': 8, 'Naturecore': 7, 'Goblincore': 6, 'Crowcore': 5 } }
    ]
  },
  {
    id: 4,
    text: "Pick a textile that feels right.",
    type: 'image',
    options: [
      { text: "Dainty Silk & Lace", imageUrl: "https://picsum.photos/seed/q4a/600/600", imageHint: "pink lace silk", weights: { 'Coquette': 10, 'Balletcore': 9, 'Angelcore': 8, 'Dollcore': 7, 'Lovecore': 6 } },
      { text: "Heavy Tweed & Wool", imageUrl: "https://picsum.photos/seed/q4b/600/600", imageHint: "tweed wool fabric", weights: { 'Dark Academia': 10, 'Old Money': 8, 'Vintage': 7, 'Classic': 6 } },
      { text: "Distressed Denim & Leather", imageUrl: "https://picsum.photos/seed/q4c/600/600", imageHint: "distressed denim leather", weights: { 'Grunge': 10, 'Emo': 8, 'Scene': 7, 'Indie Sleaze': 6, 'Gothic': 5 } },
      { text: "Shiny Satin & Sequins", imageUrl: "https://picsum.photos/seed/q4d/600/600", imageHint: "satin sequins fabric", weights: { 'McBling': 10, 'Y2K': 9, 'Baddie': 7, 'Royalcore': 6 } }
    ]
  },
  {
    id: 5,
    text: "How do you handle a stressful day?",
    type: 'text',
    options: [
      { text: "I light a candle and take a long bubble bath", weights: { 'Soft Girl': 10, 'Vanilla Girl': 8, 'Coquette': 7, 'Clean Girl': 6 } },
      { text: "I head to the woods to clear my head", weights: { 'Naturecore': 10, 'Forestcore': 9, 'Goblincore': 8, 'Witchcore': 7, 'Fairycore': 6 } },
      { text: "I vent to my journal while listening to loud music", weights: { 'Emo': 10, 'Grunge': 8, 'Scene': 7, 'Indie': 6 } },
      { text: "I reorganize my entire room or workspace", weights: { 'Minimalist': 10, 'Clean Girl': 9, 'Vanilla Girl': 7, 'Normcore': 6 } }
    ]
  },
  {
    id: 6,
    text: "Choose a midnight snack.",
    type: 'image',
    options: [
      { text: "Artisan Macarons", imageUrl: "https://picsum.photos/seed/q6a/600/600", imageHint: "colorful macarons", weights: { 'Lovecore': 10, 'Coquette': 8, 'Princesscore': 7, 'Dollcore': 6 } },
      { text: "Wild Berries & Cream", imageUrl: "https://picsum.photos/seed/q6b/600/600", imageHint: "berries and cream", weights: { 'Cottagecore': 10, 'Fairycore': 8, 'Bloomcore': 7, 'Grandmacore': 6 } },
      { text: "Spicy Ramen", imageUrl: "https://picsum.photos/seed/q6c/600/600", imageHint: "spicy ramen bowl", weights: { 'E-Girl': 10, 'Cyberpunk': 8, 'Y2K': 7, 'Grunge': 6 } },
      { text: "Dark Chocolate & Espresso", imageUrl: "https://picsum.photos/seed/q6d/600/600", imageHint: "dark chocolate coffee", weights: { 'Dark Academia': 10, 'Gothic': 8, 'Vampirecore': 7, 'Old Money': 6 } }
    ]
  },
  {
    id: 7,
    text: "Which dream house captures your soul?",
    type: 'text',
    options: [
      { text: "A stone cottage with a rose garden", weights: { 'Cottagecore': 10, 'Bloomcore': 9, 'Grandmacore': 8, 'Naturecore': 7 } },
      { text: "A sleek, glass-walled penthouse", weights: { 'Minimalist': 10, 'Cyberpunk': 8, 'Baddie': 7, 'Clean Girl': 6 } },
      { text: "A grand Victorian mansion with a library", weights: { 'Victorian': 10, 'Dark Academia': 9, 'Royalcore': 8, 'Gothic': 7 } },
      { text: "A cluttered, cozy loft filled with vintage finds", weights: { 'Vintage': 10, 'Indie': 9, 'Grunge': 8, 'Art Hoe': 7 } }
    ]
  },
  {
    id: 8,
    text: "Select a footwear vibe.",
    type: 'image',
    options: [
      { text: "Ribboned Ballet Flats", imageUrl: "https://picsum.photos/seed/q8a/600/600", imageHint: "ballet flats ribbons", weights: { 'Balletcore': 10, 'Coquette': 9, 'Angelcore': 8, 'Dollcore': 7 } },
      { text: "Chunky Platform Boots", imageUrl: "https://picsum.photos/seed/q8b/600/600", imageHint: "platform boots black", weights: { 'Gothic': 10, 'Grunge': 9, 'Scene': 8, 'Emo': 7, 'Cyberpunk': 6 } },
      { text: "Classic Leather Loafers", imageUrl: "https://picsum.photos/seed/q8c/600/600", imageHint: "leather loafers", weights: { 'Old Money': 10, 'Dark Academia': 9, 'Minimalist': 8, 'Classic': 7 } },
      { text: "Colorful Sneakers", imageUrl: "https://picsum.photos/seed/q8d/600/600", imageHint: "neon sneakers", weights: { 'Kidcore': 10, 'Y2K': 9, 'Streetwear': 8, 'Baddie': 7 } }
    ]
  },
  {
    id: 9,
    text: "What's your preferred way to spend a rainy afternoon?",
    type: 'text',
    options: [
      { text: "Studying the occult or forgotten history", weights: { 'Witchcore': 10, 'Dark Academia': 9, 'Vampirecore': 8, 'Gothic': 7 } },
      { text: "Painting abstract art while listening to jazz", weights: { 'Art Hoe': 10, 'Minimalist': 8, 'Indie': 7, 'Vintage': 6 } },
      { text: "Watching classic rom-coms with popcorn", weights: { 'Soft Girl': 10, 'Lovecore': 9, 'Y2K': 8, 'Coquette': 7 } },
      { text: "Practicing yoga in a dimly lit room", weights: { 'Minimalist': 10, 'Clean Girl': 9, 'Naturecore': 7, 'Zen': 6 } }
    ]
  },
  {
    id: 10,
    text: "Pick an ethereal accessory.",
    type: 'image',
    options: [
      { text: "Delicate Wings", imageUrl: "https://picsum.photos/seed/q10a/600/600", imageHint: "fairy wings", weights: { 'Fairycore': 10, 'Angelcore': 9, 'Dreamcore': 8, 'Mermaidcore': 7, 'Fairy Grunge': 6 } },
      { text: "Golden Crown", imageUrl: "https://picsum.photos/seed/q10b/600/600", imageHint: "gold crown", weights: { 'Royalcore': 10, 'Princesscore': 9, 'Regencycore': 8, 'Victorian': 7, 'Old Money': 6 } },
      { text: "Starry Veil", imageUrl: "https://picsum.photos/seed/q10c/600/600", imageHint: "starry veil fabric", weights: { 'Celestialcore': 10, 'Spacecore': 9, 'Mooncore': 8, 'Stargazercore': 7, 'Witchcore': 6 } },
      { text: "Strange Mask", imageUrl: "https://picsum.photos/seed/q10d/600/600", imageHint: "strange surreal mask", weights: { 'Weirdcore': 10, 'Dreamcore': 9, 'Gothic': 7, 'Scene': 6 } }
    ]
  },
  {
    id: 11,
    text: "Which quote resonates most with your life philosophy?",
    type: 'text',
    options: [
      { text: "\"To live is the rarest thing in the world. Most people exist, that is all.\"", weights: { 'Dark Academia': 10, 'Vintage': 8, 'Dark Romanticism': 7 } },
      { text: "\"Not all those who wander are lost.\"", weights: { 'Naturecore': 10, 'Gorpcore': 9, 'Forestcore': 8, 'Indie': 7 } },
      { text: "\"Be so good they can't ignore you.\"", weights: { 'Baddie': 10, 'Clean Girl': 9, 'Old Money': 8, 'Classic': 7 } },
      { text: "\"Dream as if you'll live forever.\"", weights: { 'Dreamcore': 10, 'Soft Girl': 8, 'Angelcore': 7, 'Princesscore': 6 } }
    ]
  },
  {
    id: 12,
    text: "Choose a mythical landscape.",
    type: 'image',
    options: [
      { text: "Floating islands", imageUrl: "https://picsum.photos/seed/q12a/1200/800", imageHint: "floating islands fantasy", weights: { 'Dreamcore': 10, 'Celestialcore': 9, 'Spacecore': 8, 'Angelcore': 7 } },
      { text: "Underwater palace", imageUrl: "https://picsum.photos/seed/q12b/1200/800", imageHint: "underwater palace", weights: { 'Mermaidcore': 10, 'Oceancore': 9, 'Princesscore': 7, 'Ethereal': 6 } },
      { text: "Ancient ruins at dawn", imageUrl: "https://picsum.photos/seed/q12c/1200/800", imageHint: "ancient ruins dawn", weights: { 'Victorian': 10, 'Dark Academia': 9, 'Regencycore': 8, 'Dark Romanticism': 7 } },
      { text: "Neon forest", imageUrl: "https://picsum.photos/seed/q12d/1200/800", imageHint: "neon forest fantasy", weights: { 'Cyberpunk': 10, 'Vaporwave': 9, 'Fairycore': 7, 'Weirdcore': 6 } }
    ]
  },
  // Adding placeholders for questions 13-34 to complete the set of 34
  ...Array.from({ length: 22 }, (_, i) => ({
    id: i + 13,
    text: `Perspective question ${i + 13}: How do you view...`,
    type: (i % 2 === 0 ? 'text' : 'image') as 'text' | 'image',
    options: [
      { text: "A bold, avant-garde choice", imageUrl: "https://picsum.photos/seed/q"+(i+13)+"a/600/600", imageHint: "bold avant garde", weights: { 'Maximalist': 5, 'Baddie': 5, 'E-Girl': 5, 'Scene': 5, 'Kidcore': 5 } },
      { text: "A soft, traditional choice", imageUrl: "https://picsum.photos/seed/q"+(i+13)+"b/600/600", imageHint: "soft traditional", weights: { 'Soft Girl': 5, 'Vanilla Girl': 5, 'Cottagecore': 5, 'Grandmacore': 5, 'Classic': 5 } },
      { text: "A dark, mysterious choice", imageUrl: "https://picsum.photos/seed/q"+(i+13)+"c/600/600", imageHint: "dark mysterious", weights: { 'Gothic': 5, 'Dark Academia': 5, 'Vampirecore': 5, 'Witchcore': 5, 'Emo': 5 } },
      { text: "A clean, efficient choice", imageUrl: "https://picsum.photos/seed/q"+(i+13)+"d/600/600", imageHint: "clean efficient", weights: { 'Clean Girl': 5, 'Minimalist': 5, 'Normcore': 5, 'Old Money': 5, 'Spacecore': 5 } }
    ]
  }))
];
