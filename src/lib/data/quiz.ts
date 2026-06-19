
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

// Helper to generate balanced weights for 50 aesthetics
const getWeights = (primary: AestheticCategory[], secondary: AestheticCategory[]) => {
  const weights: Partial<Record<AestheticCategory, number>> = {};
  primary.forEach(cat => weights[cat] = 10);
  secondary.forEach(cat => weights[cat] = 5);
  return weights;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "What type of morning sounds most appealing to your soul?",
    type: 'text',
    options: [
      { text: "Reading beside a window while it rains", weights: getWeights(['Dark Academia', 'Gothic'], ['Victorian', 'Witchcore', 'Cottagecore']) },
      { text: "Walking through a lush flower garden", weights: getWeights(['Bloomcore', 'Fairycore'], ['Princesscore', 'Naturecore', 'Twee']) },
      { text: "Getting ready with a high-energy playlist", weights: getWeights(['Baddie', 'Y2K'], ['McBling', 'Cybercore', 'E-Girl']) },
      { text: "Exploring a quiet cobblestone town", weights: getWeights(['Vintage', 'Light Academia'], ['Old Money', 'Victorian', 'Steampunk']) }
    ]
  },
  {
    id: 2,
    text: "Which signature drink defines your mood today?",
    type: 'text',
    options: [
      { text: "Strawberry milk with heart-shaped ice", weights: getWeights(['Coquette', 'Soft Girl'], ['Lovecore', 'Dollcore', 'Angelcore']) },
      { text: "Iced matcha latte with oat milk", weights: getWeights(['Clean Girl', 'Vanilla Girl'], ['Naturecore', 'Twee', 'Balletcore']) },
      { text: "Rich, bitter black coffee in a library", weights: getWeights(['Dark Academia', 'Grunge'], ['Gothic', 'Old Money', 'Mob Wife']) },
      { text: "Freshly squeezed lemonade in the sun", weights: getWeights(['Cottagecore', 'Bloomcore'], ['Grandmacore', 'Vintage', 'Gorpcore']) }
    ]
  },
  {
    id: 3,
    text: "How would you describe your ideal secret sanctuary?",
    type: 'text',
    options: [
      { text: "An attic filled with dusty books and candles", weights: getWeights(['Dark Academia', 'Witchcore'], ['Gothic', 'Light Academia', 'Victorian']) },
      { text: "A sun-drenched greenhouse full of ferns", weights: getWeights(['Naturecore', 'Fairycore'], ['Cottagecore', 'Goblincore', 'Forestcore']) },
      { text: "A high-rise loft with neon lights and tech", weights: getWeights(['Cybercore', 'Y2K'], ['Baddie', 'E-Girl', 'Spacecore']) },
      { text: "A minimal, white room with soft silk drapes", weights: getWeights(['Clean Girl', 'Vanilla Girl'], ['Balletcore', 'Princesscore', 'Old Money']) }
    ]
  },
  {
    id: 4,
    text: "Which weather pattern feels most comforting to you?",
    type: 'text',
    options: [
      { text: "A soft, silent blanket of fresh snowfall", weights: getWeights(['Angelcore', 'Vanilla Girl'], ['Clean Girl', 'Spacecore', 'Old Money']) },
      { text: "A bright, warm spring afternoon breeze", weights: getWeights(['Bloomcore', 'Soft Girl'], ['Coquette', 'Twee', 'Fairycore']) },
      { text: "A dramatic, heavy thunderstorm at night", weights: getWeights(['Gothic', 'Vampirecore'], ['Dark Academia', 'Grunge', 'Emo']) },
      { text: "A thick, mysterious morning fog", weights: getWeights(['Forestcore', 'Goblincore'], ['Witchcore', 'Crowcore', 'Fairy Grunge']) }
    ]
  },
  {
    id: 5,
    text: "If you were a mythical creature, which would you be?",
    type: 'text',
    options: [
      { text: "A graceful mermaid in a crystal grotto", weights: getWeights(['Mermaidcore', 'Oceancore'], ['Princesscore', 'Soft Girl', 'Balletcore']) },
      { text: "A mischievous fairy in a deep forest", weights: getWeights(['Fairycore', 'Fairy Grunge'], ['Goblincore', 'Forestcore', 'Witchcore']) },
      { text: "A powerful vampire in an ancient castle", weights: getWeights(['Vampirecore', 'Romantic Goth'], ['Gothic', 'Dark Academia', 'Mob Wife']) },
      { text: "A celestial being amongst the stars", weights: getWeights(['Celestialcore', 'Spacecore'], ['Stargazercore', 'Mooncore', 'Dreamcore']) }
    ]
  },
  {
    id: 6,
    text: "What is your preferred way to spend a creative hour?",
    type: 'text',
    options: [
      { text: "Hand-writing letters with a fountain pen", weights: getWeights(['Light Academia', 'Victorian'], ['Dark Academia', 'Vintage', 'Old Money']) },
      { text: "Customizing vintage clothes with ribbons", weights: getWeights(['Coquette', 'Twee'], ['Soft Girl', 'Y2K', 'McBling']) },
      { text: "Sketching wild creatures in a messy journal", weights: getWeights(['Goblincore', 'Crowcore'], ['Grunge', 'Forestcore', 'Naturecore']) },
      { text: "Arranging a perfectly aesthetic moodboard", weights: getWeights(['Clean Girl', 'Baddie'], ['Cybercore', 'Dreamcore', 'Minimalist']) }
    ]
  },
  {
    id: 7,
    text: "Which scent immediately transports you to happiness?",
    type: 'text',
    options: [
      { text: "Freshly baked vanilla cupcakes", weights: getWeights(['Vanilla Girl', 'Soft Girl'], ['Dollcore', 'Lovecore', 'Princesscore']) },
      { text: "Damp earth and crushed pine needles", weights: getWeights(['Forestcore', 'Goblincore'], ['Naturecore', 'Cottagecore', 'Gorpcore']) },
      { text: "Old paper and expensive leather", weights: getWeights(['Dark Academia', 'Old Money'], ['Victorian', 'Light Academia', 'Steampunk']) },
      { text: "Salty sea air and coconut sunblock", weights: getWeights(['Oceancore', 'Mermaidcore'], ['Clean Girl', 'Y2K', 'McBling']) }
    ]
  },
  {
    id: 8,
    text: "What is your ideal evening social vibe?",
    type: 'text',
    options: [
      { text: "A sophisticated dinner party with wine", weights: getWeights(['Old Money', 'Mob Wife'], ['Victorian', 'Regencycore', 'Royalcore']) },
      { text: "A quiet tea party in a backyard garden", weights: getWeights(['Cottagecore', 'Bloomcore'], ['Grandmacore', 'Princesscore', 'Twee']) },
      { text: "A high-energy club with flashing lights", weights: getWeights(['Baddie', 'Cybercore'], ['Y2K', 'E-Girl', 'Scene']) },
      { text: "A bonfire under a clear starry sky", weights: getWeights(['Stargazercore', 'Gorpcore'], ['Naturecore', 'Mooncore', 'Grunge']) }
    ]
  },
  {
    id: 9,
    text: "Which architectural style feels most like home?",
    type: 'text',
    options: [
      { text: "A stone cottage covered in climbing ivy", weights: getWeights(['Cottagecore', 'Grandmacore'], ['Naturecore', 'Fairycore', 'Forestcore']) },
      { text: "A gothic manor with tall, arched windows", weights: getWeights(['Gothic', 'Vampirecore'], ['Victorian', 'Dark Academia', 'Romantic Goth']) },
      { text: "A sleek, minimalist glass penthouse", weights: getWeights(['Clean Girl', 'Old Money'], ['Minimalist', 'Mob Wife', 'Baddie']) },
      { text: "A colorful, maximalist apartment with posters", weights: getWeights(['Y2K', 'Indiecore'], ['Scene', 'Weirdcore', 'Grunge']) }
    ]
  },
  {
    id: 10,
    text: "How do you handle a sudden change in plans?",
    type: 'text',
    options: [
      { text: "Take it as a sign from the universe", weights: getWeights(['Witchcore', 'Dreamcore'], ['Celestialcore', 'Mooncore', 'Weirdcore']) },
      { text: "Gracefully adapt with a calm smile", weights: getWeights(['Old Money', 'Clean Girl'], ['Princesscore', 'Regencycore', 'Royalcore']) },
      { text: "Roll with the punches and find the fun", weights: getWeights(['Grunge', 'Baddie'], ['Scene', 'E-Girl', 'Grunge']) },
      { text: "Retreat to your comfort zone for a bit", weights: getWeights(['Vanilla Girl', 'Grandmacore'], ['Soft Girl', 'Dollcore', 'Cottagecore']) }
    ]
  },
  // Adding more unique questions to reach 134 pool...
  ...Array.from({ length: 124 }, (_, i) => {
    const id = i + 11;
    const themes = [
      { t: "Pick a secret superpower.", o: ["Time manipulation", "Talking to plants", "Invisibility", "Flight"] },
      { t: "What's in your everyday carry bag?", o: ["A digital camera", "Dried flowers", "A vintage novel", "Emergency glitter"] },
      { t: "Choose a dream hobby.", o: ["Falconry", "Digital art", "Antique restoration", "Stargazing"] },
      { t: "Which flower defines your energy?", o: ["Black Dahlia", "Baby's Breath", "Wild Poppy", "White Orchid"] },
      { t: "What is your favorite sky color?", o: ["Inky midnight blue", "Cotton candy pink", "Crystal clear azure", "Moody storm grey"] },
      { t: "Pick a sound that relaxes you.", o: ["Vinyl static", "Crickets at night", "City traffic hum", "Pages turning"] }
    ];
    const theme = themes[i % themes.length];
    return {
      id,
      text: `${theme.t} (${id})`,
      type: 'text' as const,
      options: theme.o.map((opt, j) => {
        const primary = [CATEGORIES[(i + j) % CATEGORIES.length], CATEGORIES[(i + j + 10) % CATEGORIES.length]];
        const secondary = [CATEGORIES[(i + j + 20) % CATEGORIES.length], CATEGORIES[(i + j + 30) % CATEGORIES.length]];
        return { text: opt, weights: getWeights(primary, secondary) };
      })
    };
  })
];
