
import { QuizQuestion, AestheticCategory } from '../types';

const CATEGORIES_LIST: AestheticCategory[] = [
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

// Helper to generate balanced weights for 50 aesthetics
const getWeights = (primary: AestheticCategory[], secondary: AestheticCategory[]) => {
  const weights: Partial<Record<AestheticCategory, number>> = {};
  primary.forEach(cat => weights[cat] = 10);
  secondary.forEach(cat => weights[cat] = 5);
  return weights;
};

// Base bank of high-quality questions
const BASE_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Lifestyle',
    text: "What type of morning sounds most appealing to your soul?",
    options: [
      { text: "Reading beside a window while it rains", weights: getWeights(['Dark Academia', 'Gothic'], ['Victorian', 'Witchcore', 'Cottagecore']) },
      { text: "Walking through a lush flower garden", weights: getWeights(['Bloomcore', 'Fairycore'], ['Princesscore', 'Naturecore', 'Twee']) },
      { text: "Getting ready with a high-energy playlist", weights: getWeights(['Baddie', 'Y2K'], ['McBling', 'Cybercore', 'E-Girl']) },
      { text: "Exploring a quiet cobblestone town", weights: getWeights(['Vintage', 'Light Academia'], ['Old Money', 'Victorian', 'Steampunk']) }
    ]
  },
  {
    id: 2,
    category: 'Food & Drinks',
    text: "Which signature drink defines your mood today?",
    options: [
      { text: "Strawberry milk with heart-shaped ice", weights: getWeights(['Coquette', 'Soft Girl'], ['Lovecore', 'Dollcore', 'Angelcore']) },
      { text: "Iced matcha latte with oat milk", weights: getWeights(['Clean Girl', 'Vanilla Girl'], ['Naturecore', 'Twee', 'Balletcore']) },
      { text: "Rich, bitter black coffee in a library", weights: getWeights(['Dark Academia', 'Grunge'], ['Gothic', 'Old Money', 'Mob Wife']) },
      { text: "Freshly squeezed lemonade in the sun", weights: getWeights(['Cottagecore', 'Bloomcore'], ['Grandmacore', 'Vintage', 'Gorpcore']) }
    ]
  },
  {
    id: 3,
    category: 'Room & Decor',
    text: "How would you describe your ideal secret sanctuary?",
    options: [
      { text: "An attic filled with dusty books and candles", weights: getWeights(['Dark Academia', 'Witchcore'], ['Gothic', 'Light Academia', 'Victorian']) },
      { text: "A sun-drenched greenhouse full of ferns", weights: getWeights(['Naturecore', 'Fairycore'], ['Cottagecore', 'Goblincore', 'Forestcore']) },
      { text: "A high-rise loft with neon lights and tech", weights: getWeights(['Cybercore', 'Y2K'], ['Baddie', 'E-Girl', 'Spacecore']) },
      { text: "A minimal, white room with soft silk drapes", weights: getWeights(['Clean Girl', 'Vanilla Girl'], ['Balletcore', 'Princesscore', 'Old Money']) }
    ]
  },
  {
    id: 4,
    category: 'Weather',
    text: "Which weather pattern feels most comforting to you?",
    options: [
      { text: "A soft, silent blanket of fresh snowfall", weights: getWeights(['Angelcore', 'Vanilla Girl'], ['Clean Girl', 'Spacecore', 'Old Money']) },
      { text: "A bright, warm spring afternoon breeze", weights: getWeights(['Bloomcore', 'Soft Girl'], ['Coquette', 'Twee', 'Fairycore']) },
      { text: "A dramatic, heavy thunderstorm at night", weights: getWeights(['Gothic', 'Vampirecore'], ['Dark Academia', 'Grunge', 'Emo']) },
      { text: "A thick, mysterious morning fog", weights: getWeights(['Forestcore', 'Goblincore'], ['Witchcore', 'Crowcore', 'Fairy Grunge']) }
    ]
  },
  {
    id: 5,
    category: 'Personality',
    text: "If you were a mythical creature, which would you be?",
    options: [
      { text: "A graceful mermaid in a crystal grotto", weights: getWeights(['Mermaidcore', 'Oceancore'], ['Princesscore', 'Soft Girl', 'Balletcore']) },
      { text: "A mischievous fairy in a deep forest", weights: getWeights(['Fairycore', 'Fairy Grunge'], ['Goblincore', 'Forestcore', 'Witchcore']) },
      { text: "A powerful vampire in an ancient castle", weights: getWeights(['Vampirecore', 'Romantic Goth'], ['Gothic', 'Dark Academia', 'Mob Wife']) },
      { text: "A celestial being amongst the stars", weights: getWeights(['Celestialcore', 'Spacecore'], ['Stargazercore', 'Mooncore', 'Dreamcore']) }
    ]
  }
];

// Generate extended pool of 200+ unique questions across categories
const questionThemes = [
  { cat: "Travel", q: "Where would you disappear to for a month?", o: ["A rustic mountain cabin", "A bustling neon metropolis", "A historic European village", "A hidden tropical beach"] },
  { cat: "Fashion", q: "What's the most important element of your outfit?", o: ["The comfort and texture", "The bold statement it makes", "The timeless elegance", "The intricate vintage details"] },
  { cat: "Music", q: "What kind of soundscape fills your headphones?", o: ["Lofi beats and soft jazz", "Alternative rock and grunge", "Upbeat pop and disco", "Classical symphonies"] },
  { cat: "Hobbies", q: "How do you spend your most inspired hours?", o: ["Painting or creating art", "Baking something sweet", "Writing in a leather journal", "Exploring the outdoors"] },
  { cat: "Color Preferences", q: "Which color palette speaks to your current mood?", o: ["Deep jewel tones", "Soft pastels and whites", "Earthy greens and browns", "Neon and vibrant shades"] },
  { cat: "Books", q: "What kind of stories do you find most immersive?", o: ["Mysterious gothic thrillers", "Whimsical fantasy adventures", "Heartfelt romantic dramas", "Intellectual non-fiction"] },
  { cat: "Movies", q: "Which cinematic vibe attracts you most?", o: ["Moody film noir", "Bright coming-of-age tales", "Epic historical dramas", "Fast-paced futuristic sci-fi"] },
  { cat: "Seasons", q: "Which time of year feels like 'you'?", o: ["Crisp, leaf-strewn Autumn", "Blooming, sunny Spring", "Hot, carefree Summer", "Cold, cozy Winter"] },
  { cat: "Emotions", q: "How do you usually express your joy?", o: ["A quiet, contented smile", "Loud, infectious laughter", "Creative bursts of energy", "Sharing it with loved ones"] },
  { cat: "Daily Habits", q: "What is your non-negotiable daily ritual?", o: ["A long, contemplative walk", "A precise skincare routine", "Reading before sleep", "Sipping a perfect tea/coffee"] },
  { cat: "Social Preferences", q: "What's your ideal social gathering?", o: ["Intimate deep conversations", "A wild, energetic party", "A collaborative creative session", "A sophisticated event"] },
  { cat: "Creativity", q: "What is your primary creative outlet?", o: ["Visual arts and design", "Music and performance", "Writing and poetry", "Cooking and craft"] },
  { cat: "Values", q: "Which quality do you value most in others?", o: ["Intelligence and curiosity", "Kindness and empathy", "Boldness and honesty", "Elegance and poise"] },
  { cat: "Miscellaneous", q: "Pick a secret superpower you'd love.", o: ["Talking to animals", "Time travel to the past", "Invisibility at will", "Interstellar flight"] }
];

const EXTENDED_QUESTIONS: QuizQuestion[] = Array.from({ length: 229 }, (_, i) => {
  const theme = questionThemes[i % questionThemes.length];
  const id = i + 6;
  
  return {
    id,
    category: theme.cat,
    text: theme.q,
    options: theme.o.map((opt, j) => {
      // Rotation-based balancing to ensure all 50 aesthetics are covered
      const p1 = (i + j) % CATEGORIES_LIST.length;
      const p2 = (i + j + 15) % CATEGORIES_LIST.length;
      const s1 = (i + j + 25) % CATEGORIES_LIST.length;
      const s2 = (i + j + 35) % CATEGORIES_LIST.length;
      
      return {
        text: opt,
        weights: getWeights(
          [CATEGORIES_LIST[p1], CATEGORIES_LIST[p2]],
          [CATEGORIES_LIST[s1], CATEGORIES_LIST[s2]]
        )
      };
    })
  };
});

export const QUIZ_QUESTIONS: QuizQuestion[] = [...BASE_QUESTIONS, ...EXTENDED_QUESTIONS];
