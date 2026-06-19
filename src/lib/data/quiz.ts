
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

const getWeights = (primary: AestheticCategory[], secondary: AestheticCategory[]) => {
  const weights: Partial<Record<AestheticCategory, number>> = {};
  primary.forEach(cat => weights[cat] = 10);
  secondary.forEach(cat => weights[cat] = 5);
  return weights;
};

// Truly unique question bank
export const QUIZ_QUESTIONS: QuizQuestion[] = [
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
  },
  {
    id: 6,
    category: 'Fashion',
    text: "What is the key element in your dream wardrobe?",
    options: [
      { text: "Vintage lace and delicate silks", weights: getWeights(['Coquette', 'Victorian'], ['Princesscore', 'Angelcore', 'Regencycore']) },
      { text: "Oversized knits and worn-in denim", weights: getWeights(['Grunge', 'Cottagecore'], ['Naturecore', 'Gorpcore', 'Forestcore']) },
      { text: "Tailored blazers and neutral tones", weights: getWeights(['Old Money', 'Clean Girl'], ['Light Academia', 'Dark Academia', 'Vanilla Girl']) },
      { text: "Neon accents and futuristic fabrics", weights: getWeights(['Cybercore', 'Y2K'], ['Scene', 'E-Girl', 'Spacecore']) }
    ]
  },
  {
    id: 7,
    category: 'Travel',
    text: "Where would you disappear to for a quiet getaway?",
    options: [
      { text: "A secluded island with turquoise waters", weights: getWeights(['Oceancore', 'Mermaidcore'], ['Clean Girl', 'Soft Girl', 'Naturecore']) },
      { text: "A historical city with stone cathedrals", weights: getWeights(['Dark Academia', 'Victorian'], ['Royalcore', 'Gothic', 'Steampunk']) },
      { text: "A log cabin in a mossy, deep forest", weights: getWeights(['Forestcore', 'Goblincore'], ['Cottagecore', 'Naturecore', 'Witchcore']) },
      { text: "A vibrant penthouse in a neon city", weights: getWeights(['Cybercore', 'Baddie'], ['Y2K', 'McBling', 'E-Girl']) }
    ]
  },
  {
    id: 8,
    category: 'Music',
    text: "Which musical atmosphere draws you in?",
    options: [
      { text: "Melancholic piano and soft strings", weights: getWeights(['Dark Academia', 'Romantic Goth'], ['Gothic', 'Balletcore', 'Victorian']) },
      { text: "Atmospheric synths and digital beats", weights: getWeights(['Spacecore', 'Cybercore'], ['E-Girl', 'Scene', 'Dreamcore']) },
      { text: "Acoustic folk and nature sounds", weights: getWeights(['Cottagecore', 'Naturecore'], ['Forestcore', 'Goblincore', 'Fairycore']) },
      { text: "Upbeat pop and high-fashion rhythm", weights: getWeights(['Baddie', 'McBling'], ['Y2K', 'Soft Girl', 'Coquette']) }
    ]
  },
  {
    id: 9,
    category: 'Books',
    text: "What genre of literature defines your inner world?",
    options: [
      { text: "Gothic mystery and classic horror", weights: getWeights(['Gothic', 'Dark Academia'], ['Vampirecore', 'Witchcore', 'Victorian']) },
      { text: "Whimsical fantasy and folklore", weights: getWeights(['Fairycore', 'Regencycore'], ['Princesscore', 'Cottagecore', 'Angelcore']) },
      { text: "Modern wellness and sleek self-growth", weights: getWeights(['Clean Girl', 'Vanilla Girl'], ['Light Academia', 'Old Money', 'Naturecore']) },
      { text: "Futuristic sci-fi and digital thrillers", weights: getWeights(['Cybercore', 'Spacecore'], ['Weirdcore', 'E-Girl', 'Steampunk']) }
    ]
  },
  {
    id: 10,
    category: 'Nature',
    text: "Which element of nature feels most powerful to you?",
    options: [
      { text: "The vast, mysterious deep ocean", weights: getWeights(['Oceancore', 'Mermaidcore'], ['Mooncore', 'Spacecore', 'Naturecore']) },
      { text: "The ancient, silent redwood forest", weights: getWeights(['Forestcore', 'Naturecore'], ['Goblincore', 'Dark Academia', 'Cottagecore']) },
      { text: "The bright, blooming mountain meadow", weights: getWeights(['Bloomcore', 'Fairycore'], ['Princesscore', 'Soft Girl', 'Twee']) },
      { text: "The shifting, endless desert dunes", weights: getWeights(['Spacecore', 'Stargazercore'], ['Vintage', 'Old Money', 'Gorpcore']) }
    ]
  },
  {
    id: 11,
    category: 'Emotions',
    text: "How do you typically process your feelings?",
    options: [
      { text: "Through quiet reflection and journaling", weights: getWeights(['Dark Academia', 'Angelcore'], ['Mooncore', 'Vanilla Girl', 'Balletcore']) },
      { text: "Through creative outbursts and art", weights: getWeights(['Grunge', 'Scene'], ['Emo', 'E-Girl', 'Weirdcore']) },
      { text: "By connecting with nature and silence", weights: getWeights(['Forestcore', 'Naturecore'], ['Goblincore', 'Cottagecore', 'Witchcore']) },
      { text: "By seeking vibrant social energy", weights: getWeights(['Baddie', 'Y2K'], ['Soft Girl', 'McBling', 'Twee']) }
    ]
  },
  {
    id: 12,
    category: 'Daily Habits',
    text: "What is your favorite way to start the day?",
    options: [
      { text: "A detailed skincare and wellness routine", weights: getWeights(['Clean Girl', 'Vanilla Girl'], ['Balletcore', 'Old Money', 'Soft Girl']) },
      { text: "Stepping outside to breathe in the fresh air", weights: getWeights(['Naturecore', 'Cottagecore'], ['Forestcore', 'Gorpcore', 'Bloomcore']) },
      { text: "Drinking tea while lost in a complex book", weights: getWeights(['Dark Academia', 'Light Academia'], ['Victorian', 'Witchcore', 'Twee']) },
      { text: "Checking digital trends and news", weights: getWeights(['Cybercore', 'E-Girl'], ['Y2K', 'Baddie', 'McBling']) }
    ]
  },
  {
    id: 13,
    category: 'Values',
    text: "What quality do you strive to embody most?",
    options: [
      { text: "Elegance and refined traditional class", weights: getWeights(['Old Money', 'Royalcore'], ['Victorian', 'Regencycore', 'Princesscore']) },
      { text: "Authenticity and raw, honest expression", weights: getWeights(['Grunge', 'Emo'], ['Scene', 'Goblincore', 'Crowcore']) },
      { text: "Grace and gentle, kind-hearted empathy", weights: getWeights(['Angelcore', 'Soft Girl'], ['Coquette', 'Balletcore', 'Bloomcore']) },
      { text: "Innovation and visionary, bold ideas", weights: getWeights(['Cybercore', 'Spacecore'], ['Steampunk', 'Stargazercore', 'Baddie']) }
    ]
  },
  {
    id: 14,
    category: 'Social Preferences',
    text: "What is your ideal evening with friends?",
    options: [
      { text: "A sophisticated dinner party with fine wine", weights: getWeights(['Old Money', 'Mob Wife'], ['Royalcore', 'Victorian', 'Regencycore']) },
      { text: "A quiet campfire under a starry sky", weights: getWeights(['Naturecore', 'Stargazercore'], ['Forestcore', 'Gorpcore', 'Witchcore']) },
      { text: "A vibrant night out at a high-energy club", weights: getWeights(['Baddie', 'McBling'], ['Y2K', 'Cybercore', 'E-Girl']) },
      { text: "A cozy tea party with vintage board games", weights: getWeights(['Twee', 'Grandmacore'], ['Cottagecore', 'Soft Girl', 'Vintage']) }
    ]
  },
  {
    id: 15,
    category: 'Miscellaneous',
    text: "Choose a secret hideaway you'd love to own.",
    options: [
      { text: "A hidden library with a fireplace", weights: getWeights(['Dark Academia', 'Victorian'], ['Gothic', 'Light Academia', 'Witchcore']) },
      { text: "A glass house surrounded by a forest", weights: getWeights(['Naturecore', 'Forestcore'], ['Clean Girl', 'Fairycore', 'Cottagecore']) },
      { text: "A futuristic bunker with high-tech gear", weights: getWeights(['Cybercore', 'Spacecore'], ['Gorpcore', 'E-Girl', 'Steampunk']) },
      { text: "A candy-colored villa on a pink beach", weights: getWeights(['Soft Girl', 'McBling'], ['Y2K', 'Dollcore', 'Coquette']) }
    ]
  },
  {
    id: 16,
    category: 'Creativity',
    text: "How does your creativity manifest?",
    options: [
      { text: "In precise, beautiful, classical arts", weights: getWeights(['Light Academia', 'Balletcore'], ['Royalcore', 'Victorian', 'Old Money']) },
      { text: "In messy, experimental, and loud media", weights: getWeights(['Grunge', 'Weirdcore'], ['Scene', 'E-Girl', 'Emo']) },
      { text: "In earthy, hand-crafted, natural objects", weights: getWeights(['Cottagecore', 'Goblincore'], ['Forestcore', 'Witchcore', 'Naturecore']) },
      { text: "In sleek, digital, and modern designs", weights: getWeights(['Clean Girl', 'Cybercore'], ['Baddie', 'Y2K', 'Spacecore']) }
    ]
  },
  {
    id: 17,
    category: 'Travel',
    text: "Which souvenir would you bring home from a trip?",
    options: [
      { text: "A pressed flower and a small smooth stone", weights: getWeights(['Bloomcore', 'Goblincore'], ['Naturecore', 'Cottagecore', 'Fairycore']) },
      { text: "A vintage polaroid and an antique book", weights: getWeights(['Vintage', 'Dark Academia'], ['Light Academia', 'Twee', 'Old Money']) },
      { text: "A piece of high-end designer jewelry", weights: getWeights(['Mob Wife', 'Old Money'], ['Royalcore', 'Baddie', 'McBling']) },
      { text: "A unique piece of tech or a neon sign", weights: getWeights(['Cybercore', 'E-Girl'], ['Y2K', 'Scene', 'Spacecore']) }
    ]
  },
  {
    id: 18,
    category: 'Seasons',
    text: "Which time of day feels most magical?",
    options: [
      { text: "Golden hour, when everything glows", weights: getWeights(['Coquette', 'Bloomcore'], ['Light Academia', 'Naturecore', 'Soft Girl']) },
      { text: "The blue hour, just before the stars appear", weights: getWeights(['Mooncore', 'Dreamcore'], ['Spacecore', 'Angelcore', 'Oceancore']) },
      { text: "The dead of night, when the world is silent", weights: getWeights(['Gothic', 'Vampirecore'], ['Dark Academia', 'Witchcore', 'Crowcore']) },
      { text: "High noon, under a brilliant blazing sun", weights: getWeights(['Baddie', 'Clean Girl'], ['Y2K', 'Gorpcore', 'Oceancore']) }
    ]
  },
  {
    id: 19,
    category: 'Hobbies',
    text: "What do you do when you need to escape reality?",
    options: [
      { text: "Lose yourself in a complex tabletop game", weights: getWeights(['Dark Academia', 'Steampunk'], ['Witchcore', 'Victorian', 'Gothic']) },
      { text: "Go for a long run in the countryside", weights: getWeights(['Naturecore', 'Gorpcore'], ['Forestcore', 'Clean Girl', 'Cottagecore']) },
      { text: "Immerse yourself in a virtual digital world", weights: getWeights(['E-Girl', 'Cybercore'], ['Y2K', 'Spacecore', 'Dreamcore']) },
      { text: "Visit a museum or a historical site", weights: getWeights(['Light Academia', 'Old Money'], ['Royalcore', 'Vintage', 'Regencycore']) }
    ]
  },
  {
    id: 20,
    category: 'Food & Drinks',
    text: "What would be on your ideal dessert menu?",
    options: [
      { text: "Exquisite French macarons and petit fours", weights: getWeights(['Coquette', 'Princesscore'], ['Balletcore', 'Old Money', 'Royalcore']) },
      { text: "A warm, rustic berry crumble with cream", weights: getWeights(['Cottagecore', 'Grandmacore'], ['Forestcore', 'Goblincore', 'Naturecore']) },
      { text: "Dark chocolate truffles and espresso", weights: getWeights(['Dark Academia', 'Mob Wife'], ['Gothic', 'Vampirecore', 'Old Money']) },
      { text: "Vibrant boba tea and colorful mochi", weights: getWeights(['Soft Girl', 'Y2K'], ['McBling', 'E-Girl', 'Scene']) }
    ]
  },
  {
    id: 21,
    category: 'Personality',
    text: "How would you describe your personal energy?",
    options: [
      { text: "Gentle, calm, and quietly observant", weights: getWeights(['Angelcore', 'Vanilla Girl'], ['Mooncore', 'Dreamcore', 'Cottagecore']) },
      { text: "Intense, passionate, and deeply driven", weights: getWeights(['Vampirecore', 'Baddie'], ['Gothic', 'Mob Wife', 'Old Money']) },
      { text: "Playful, energetic, and always curious", weights: getWeights(['Froggycore', 'Soft Girl'], ['Twee', 'Fairycore', 'Y2K']) },
      { text: "Structured, efficient, and well-organized", weights: getWeights(['Clean Girl', 'Light Academia'], ['Old Money', 'Gorpcore', 'Victorian']) }
    ]
  },
  {
    id: 22,
    category: 'Fashion',
    text: "Which fabric feels most like 'you'?",
    options: [
      { text: "Soft, flowing silk and ethereal tulle", weights: getWeights(['Balletcore', 'Angelcore'], ['Princesscore', 'Coquette', 'Regencycore']) },
      { text: "Heavy, dark velvet and intricate lace", weights: getWeights(['Gothic', 'Romantic Goth'], ['Vampirecore', 'Victorian', 'Dark Academia']) },
      { text: "Natural linen and cozy, chunky wool", weights: getWeights(['Cottagecore', 'Grandmacore'], ['Forestcore', 'Naturecore', 'Gorpcore']) },
      { text: "Sleek, tech-focused synthetics and leather", weights: getWeights(['Cybercore', 'Baddie'], ['Grunge', 'E-Girl', 'Y2K']) }
    ]
  },
  {
    id: 23,
    category: 'Travel',
    text: "What kind of architecture inspires you most?",
    options: [
      { text: "Gothic spires and stained glass windows", weights: getWeights(['Gothic', 'Dark Academia'], ['Victorian', 'Vampirecore', 'Romantic Goth']) },
      { text: "Minimalist, modern glass and steel", weights: getWeights(['Clean Girl', 'Cybercore'], ['Baddie', 'Old Money', 'Spacecore']) },
      { text: "Rustic cottages with thatched roofs", weights: getWeights(['Cottagecore', 'Grandmacore'], ['Naturecore', 'Forestcore', 'Goblincore']) },
      { text: "Regal palaces with grand marble halls", weights: getWeights(['Royalcore', 'Princesscore'], ['Old Money', 'Regencycore', 'Victorian']) }
    ]
  },
  {
    id: 24,
    category: 'Nature',
    text: "Which plant would you choose to take care of?",
    options: [
      { text: "A rare, dark orchid in a glass case", weights: getWeights(['Gothic', 'Vampirecore'], ['Dark Academia', 'Victorian', 'Mob Wife']) },
      { text: "A wild, sprawling collection of ferns", weights: getWeights(['Naturecore', 'Forestcore'], ['Goblincore', 'Cottagecore', 'Fairycore']) },
      { text: "A perfectly pruned white rose bush", weights: getWeights(['Princesscore', 'Old Money'], ['Balletcore', 'Clean Girl', 'Angelcore']) },
      { text: "A quirky, bright neon-green cactus", weights: getWeights(['E-Girl', 'Froggycore'], ['Y2K', 'Soft Girl', 'Scene']) }
    ]
  },
  {
    id: 25,
    category: 'Lifestyle',
    text: "What is your idea of a perfect weekend morning?",
    options: [
      { text: "Going to a farmers' market for fresh flowers", weights: getWeights(['Bloomcore', 'Cottagecore'], ['Clean Girl', 'Naturecore', 'Soft Girl']) },
      { text: "Sleeping in until noon in a dark room", weights: getWeights(['Gothic', 'Grunge'], ['Vampirecore', 'Emo', 'Weirdcore']) },
      { text: "Waking up early for a meditation session", weights: getWeights(['Angelcore', 'Vanilla Girl'], ['Clean Girl', 'Mooncore', 'Dreamcore']) },
      { text: "Planning a complex project or a big event", weights: getWeights(['Old Money', 'Mob Wife'], ['Light Academia', 'Royalcore', 'Baddie']) }
    ]
  }
];
