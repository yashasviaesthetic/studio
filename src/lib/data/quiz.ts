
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
      { text: "Arranging a perfectly aesthetic moodboard", weights: getWeights(['Clean Girl', 'Baddie'], ['Cybercore', 'Dreamcore', 'Minimalist' as any]) }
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
      { text: "A sleek, minimalist glass penthouse", weights: getWeights(['Clean Girl', 'Old Money'], ['Minimalist' as any, 'Mob Wife', 'Baddie']) },
      { text: "A colorful, maximalist apartment with posters", weights: getWeights(['Y2K', 'Indiecore' as any], ['Scene', 'Weirdcore', 'Grunge']) }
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
  // Expanded pool to 234 questions total (adding 224 more)
  ...Array.from({ length: 224 }, (_, i) => {
    const id = i + 11;
    const themes = [
      { t: "Pick a secret superpower you'd love to possess.", o: ["Time manipulation", "Talking to plants", "Total invisibility", "Effortless flight"] },
      { t: "What's in your everyday carry bag right now?", o: ["A vintage film camera", "Pressed dried flowers", "A classic worn novel", "Emergency rose gold glitter"] },
      { t: "Choose a dream hobby for a slow weekend.", o: ["Ancient falconry", "Hyper-realistic digital art", "Antique furniture restoration", "Stargazing via telescope"] },
      { t: "Which flower defines your inner energy today?", o: ["Mysterious Black Dahlia", "Delicate Baby's Breath", "Wild Field Poppy", "Elegant White Orchid"] },
      { t: "What is your absolute favorite sky color?", o: ["Deep inky midnight blue", "Soft cotton candy pink", "Crystal clear azure", "Moody storm grey"] },
      { t: "Pick a sound that instantly relaxes your mind.", o: ["Vinyl record static", "Crickets in a night meadow", "Subtle city traffic hum", "Sound of pages turning"] },
      { t: "If you could inhabit any era for a day, which one?", o: ["Victorian England", "A cyberpunk future", "The Roaring 20s", "A mythical fantasy age"] },
      { t: "What is your preferred mode of transportation?", o: ["A vintage steam train", "A sleek electric supercar", "A bicycle with a basket", "Walking barefoot in grass"] },
      { t: "Choose a gemstone that calls to you.", o: ["Deep violet Amethyst", "Clear and cold Diamond", "Warm earthy Amber", "Iridescent Moonstone"] },
      { t: "What's your go-to weekend outfit style?", o: ["Oversized cozy knits", "Tailored monochrome pieces", "Layered thrifted grunge", "Flowy floral patterns"] },
      { t: "Pick a dream job you've secretly wanted.", o: ["Librarian of ancient myths", "Perfume alchemist", "Sustainable forest ranger", "Virtual reality architect"] },
      { t: "What kind of art move your soul the most?", o: ["Impressionist oil paintings", "Sharp street photography", "Classic marble sculptures", "Surreal digital collages"] },
      { t: "Which animal do you feel is your spirit guide?", o: ["A wise old owl", "A sleek mountain panther", "A playful field rabbit", "A mysterious deep-sea whale"] },
      { t: "How do you prefer to receive affection?", o: ["Thoughtful handwritten notes", "Engaging in deep conversation", "A warm, silent embrace", "Small, unexpected gifts"] },
      { t: "What's your favorite texture to touch?", o: ["Rough aged paper", "Soft cool silk", "Weathered natural wood", "Coarse knitted wool"] },
      { t: "Pick a legendary lost city to explore.", o: ["Sunken Atlantis", "Gold-paved El Dorado", "The library of Alexandria", "A hidden Himalayan valley"] },
      { t: "What is your favorite way to learn something new?", o: ["Observing a master at work", "Reading every book available", "Hands-on trial and error", "Discussing ideas with others"] },
      { t: "Choose a signature scent for your home.", o: ["Sandalwood and old books", "Fresh linen and jasmine", "Pine needles and rain", "Vanilla and warm sugar"] },
      { t: "What's your relationship with your technology?", o: ["Minimal and functional only", "Cutting-edge and immersive", "A mix of analog and digital", "Something I try to escape from"] },
      { t: "Pick a flavor profile for your life journey.", o: ["Bitter and deeply complex", "Sweet and lighthearted", "Spicy and adventurous", "Fresh and invigorating"] }
    ];
    const theme = themes[i % themes.length];
    return {
      id,
      text: `${theme.t}`,
      type: 'text' as const,
      options: theme.o.map((opt, j) => {
        // Rotate through categories to ensure every aesthetic is represented multiple times
        const primaryIdx = (i + j) % CATEGORIES.length;
        const primaryIdx2 = (i + j + 15) % CATEGORIES.length;
        const secondaryIdx = (i + j + 25) % CATEGORIES.length;
        const secondaryIdx2 = (i + j + 35) % CATEGORIES.length;
        
        const primary = [CATEGORIES[primaryIdx], CATEGORIES[primaryIdx2]];
        const secondary = [CATEGORIES[secondaryIdx], CATEGORIES[secondaryIdx2]];
        
        return { text: opt, weights: getWeights(primary, secondary) };
      })
    };
  })
];
