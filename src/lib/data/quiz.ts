import { QuizQuestion, AestheticCategory } from '../types';

const getWeights = (primary: AestheticCategory[], secondary: AestheticCategory[]) => {
  const weights: Partial<Record<AestheticCategory, number>> = {};
  primary.forEach(cat => weights[cat] = 10);
  secondary.forEach(cat => weights[cat] = 5);
  return weights;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Lifestyle',
    text: "What type of morning sounds most appealing to your soul?",
    options: [
      { text: "Reading beside a window while it rains", weights: getWeights(['Dark Academia', 'Gothic'], ['Victorian', 'Witchcore']) },
      { text: "Walking through a lush flower garden", weights: getWeights(['Bloomcore', 'Fairycore'], ['Princesscore', 'Naturecore']) },
      { text: "Getting ready with a high-energy playlist", weights: getWeights(['Baddie', 'Y2K'], ['Cybercore', 'E-Girl']) },
      { text: "Exploring a quiet cobblestone town", weights: getWeights(['Vintage', 'Light Academia'], ['Old Money', 'Victorian']) }
    ]
  },
  {
    id: 2,
    category: 'Food & Drinks',
    text: "Which signature drink defines your mood today?",
    options: [
      { text: "Strawberry milk with heart-shaped ice", weights: getWeights(['Coquette', 'Soft Girl'], ['Lovecore', 'Dollcore']) },
      { text: "Iced matcha latte with oat milk", weights: getWeights(['Clean Girl', 'Vanilla Girl'], ['Naturecore', 'Balletcore']) },
      { text: "Rich, bitter black coffee in a library", weights: getWeights(['Dark Academia', 'Grunge'], ['Gothic', 'Old Money']) },
      { text: "Freshly squeezed lemonade in the sun", weights: getWeights(['Cottagecore', 'Bloomcore'], ['Grandmacore', 'Vintage']) }
    ]
  },
  {
    id: 3,
    category: 'Personality',
    text: "How do you handle a sudden change in plans?",
    options: [
      { text: "I embrace the chaos and find an adventure", weights: getWeights(['Gorpcore', 'Grunge'], ['Cybercore', 'Scene']) },
      { text: "I quietly retreat to my safe space", weights: getWeights(['Vanilla Girl', 'Dreamcore'], ['Angelcore', 'Cottagecore']) },
      { text: "I quickly reorganize and stay productive", weights: getWeights(['Clean Girl', 'Old Money'], ['Light Academia', 'Royalcore']) },
      { text: "I reflect on why it happened and wait", weights: getWeights(['Dark Academia', 'Mooncore'], ['Witchcore', 'Gothic']) }
    ]
  },
  {
    id: 4,
    category: 'Fashion',
    text: "What's the most important part of an outfit?",
    options: [
      { text: "Comfort and practicality", weights: getWeights(['Gorpcore', 'Naturecore'], ['Grandmacore', 'Grunge']) },
      { text: "Elegance and quality materials", weights: getWeights(['Old Money', 'Royalcore'], ['Victorian', 'Clean Girl']) },
      { text: "Personal meaning and storytelling", weights: getWeights(['Vintage', 'Witchcore'], ['Crowcore', 'Dark Academia']) },
      { text: "Bold colors and striking silhouettes", weights: getWeights(['Baddie', 'Y2K'], ['Scene', 'E-Girl']) }
    ]
  },
  {
    id: 5,
    category: 'Nature',
    text: "Which natural landscape feels like home?",
    options: [
      { text: "A foggy, mysterious mountain peak", weights: getWeights(['Forestcore', 'Goblincore'], ['Witchcore', 'Gorpcore']) },
      { text: "A sparkling, sun-kissed tropical beach", weights: getWeights(['Mermaidcore', 'Oceancore'], ['Naturecore', 'Soft Girl']) },
      { text: "A perfectly manicured estate garden", weights: getWeights(['Royalcore', 'Old Money'], ['Princesscore', 'Light Academia']) },
      { text: "A vast, silent desert under the stars", weights: getWeights(['Spacecore', 'Stargazercore'], ['Celestialcore', 'Mooncore']) }
    ]
  },
  // Add 100+ more unique questions here using dynamic patterns...
  ...Array.from({ length: 110 }).map((_, i) => ({
    id: i + 6,
    category: ['Travel', 'Music', 'Books', 'Emotions', 'Creativity'][i % 5],
    text: `Option ${i + 6}: How would you describe your ${['dream journey', 'musical soul', 'favorite story', 'inner feeling', 'creative spark'][i % 5]}?`,
    options: [
      { text: "Vibrant and full of energy", weights: getWeights(['Baddie', 'Y2K'], ['Cybercore', 'E-Girl']) },
      { text: "Calm and deeply reflective", weights: getWeights(['Mooncore', 'Angelcore'], ['Vanilla Girl', 'Dreamcore']) },
      { text: "Complex and historically rich", weights: getWeights(['Dark Academia', 'Old Money'], ['Victorian', 'Royalcore']) },
      { text: "Wild and close to nature", weights: getWeights(['Forestcore', 'Goblincore'], ['Naturecore', 'Cottagecore']) }
    ]
  }))
];
