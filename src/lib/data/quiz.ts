import { QuizQuestion, AestheticCategory } from '../types';

const getWeights = (primary: AestheticCategory[], secondary: AestheticCategory[]) => {
  const weights: Partial<Record<AestheticCategory, number>> = {};
  primary.forEach(cat => weights[cat] = 10);
  secondary.forEach(cat => weights[cat] = 5);
  return weights;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 1. Color Preferences
  {
    id: 1,
    category: 'Color Preferences',
    text: "Which palette speaks to your current soul's mood?",
    options: [
      { text: "Pastels, creams, and soft pinks", weights: getWeights(['Coquette', 'Soft Girl', 'Balletcore', 'Princesscore'], ['Angelcore', 'Vanilla Girl', 'Twee']) },
      { text: "Deep emeralds, mossy greens, and earth tones", weights: getWeights(['Cottagecore', 'Goblincore', 'Forestcore', 'Naturecore'], ['Froggycore', 'Fairy Grunge']) },
      { text: "Inky blacks, deep purples, and midnight blues", weights: getWeights(['Gothic', 'Dark Academia', 'Witchcore', 'Vampirecore'], ['Mooncore', 'Emo']) },
      { text: "Neon pinks, electric blues, and vibrant chrome", weights: getWeights(['Y2K', 'Cybercore', 'Scene', 'Baddie'], ['McBling', 'E-Girl']) }
    ]
  },
  // 2. Fashion Style
  {
    id: 2,
    category: 'Fashion Style',
    text: "What is your absolute must-have wardrobe staple?",
    options: [
      { text: "A delicate lace dress or silk ribbons", weights: getWeights(['Coquette', 'Balletcore', 'Regencycore'], ['Princesscore', 'Lovecore']) },
      { text: "An oversized vintage knit or linen overalls", weights: getWeights(['Cottagecore', 'Grandmacore', 'Naturecore'], ['Goblincore', 'Vintage']) },
      { text: "A sharp tailored blazer or dark wool coat", weights: getWeights(['Dark Academia', 'Old Money', 'Victorian'], ['Royalcore', 'Light Academia']) },
      { text: "Combat boots and layered distressed denim", weights: getWeights(['Grunge', 'Grunge', 'Fairy Grunge'], ['Punk', 'Emo']) }
    ]
  },
  // 3. Dream Destination
  {
    id: 3,
    category: 'Dream Destination',
    text: "If you could teleport anywhere right now, where would you go?",
    options: [
      { text: "A misty ancient library in Oxford", weights: getWeights(['Dark Academia', 'Light Academia', 'Victorian'], ['Steampunk', 'Vintage']) },
      { text: "A secluded cottage in the rolling hills", weights: getWeights(['Cottagecore', 'Forestcore', 'Grandmacore'], ['Bloomcore', 'Naturecore']) },
      { text: "A high-rise luxury penthouse in Tokyo", weights: getWeights(['Cybercore', 'Baddie', 'Clean Girl'], ['Minimalism', 'Y2K']) },
      { text: "A hidden cove with bioluminescent water", weights: getWeights(['Mermaidcore', 'Oceancore', 'Fairycore'], ['Dreamcore', 'Spacecore']) }
    ]
  },
  // 4. Home & Room Decor
  {
    id: 4,
    category: 'Home & Room Decor',
    text: "How would you describe your dream bedroom vibe?",
    options: [
      { text: "Minimalist with beige linen and warm sunlight", weights: getWeights(['Vanilla Girl', 'Clean Girl', 'Minimalism'], ['Light Academia', 'Zen']) },
      { text: "Cluttered with vintage books, candles, and plants", weights: getWeights(['Dark Academia', 'Witchcore', 'Goblincore'], ['Cottagecore', 'Vintage']) },
      { text: "Surreal with neon lights and glitchy posters", weights: getWeights(['Cybercore', 'Weirdcore', 'Dreamcore'], ['Scene', 'E-Girl']) },
      { text: "Ethereal with canopy beds and flowing silk", weights: getWeights(['Angelcore', 'Princesscore', 'Royalcore'], ['Balletcore', 'Regencycore']) }
    ]
  },
  // 5. Food & Drinks
  {
    id: 5,
    category: 'Food & Drinks',
    text: "What is your signature comfort indulgence?",
    options: [
      { text: "Herbal tea with local honey and shortbread", weights: getWeights(['Cottagecore', 'Grandmacore', 'Light Academia'], ['Naturecore', 'Vintage']) },
      { text: "An iced matcha latte or sparkling water", weights: getWeights(['Clean Girl', 'Vanilla Girl', 'Balletcore'], ['Minimalism', 'Soft Girl']) },
      { text: "A glass of deep red wine or black coffee", weights: getWeights(['Dark Academia', 'Vampirecore', 'Mob Wife'], ['Gothic', 'Old Money']) },
      { text: "Colorful bubble tea or a neon energy drink", weights: getWeights(['Y2K', 'Cybercore', 'Scene'], ['Kawaii', 'E-Girl']) }
    ]
  },
  // 6. Music Taste
  {
    id: 6,
    category: 'Music Taste',
    text: "What kind of soundscape feels like home?",
    options: [
      { text: "Indie folk with acoustic guitars and rain", weights: getWeights(['Cottagecore', 'Naturecore', 'Grunge'], ['Forestcore', 'Bloomcore']) },
      { text: "Classical piano and dramatic orchestral scores", weights: getWeights(['Dark Academia', 'Royalcore', 'Victorian'], ['Regencycore', 'Light Academia']) },
      { text: "Lo-fi beats, synthwave, or vaporwave", weights: getWeights(['Dreamcore', 'Cybercore', 'Spacecore'], ['Weirdcore', 'Soft Girl']) },
      { text: "Early 2000s pop or heavy rock anthems", weights: getWeights(['Y2K', 'McBling', 'Emo'], ['Scene', 'Baddie']) }
    ]
  },
  // 7. Books & Reading
  {
    id: 7,
    category: 'Books & Reading',
    text: "What genre of story do you lose yourself in?",
    options: [
      { text: "Classic literature and tragic philosophy", weights: getWeights(['Dark Academia', 'Light Academia', 'Victorian'], ['Gothic', 'Vintage']) },
      { text: "Whimsical fantasy and fairy tales", weights: getWeights(['Fairycore', 'Princesscore', 'Witchcore'], ['Regencycore', 'Bloomcore']) },
      { text: "Contemporary thrillers or high-tech sci-fi", weights: getWeights(['Cybercore', 'Steampunk', 'Minimalism'], ['Baddie', 'Clean Girl']) },
      { text: "Poetry books filled with pressed flowers", weights: getWeights(['Coquette', 'Cottagecore', 'Angelcore'], ['Soft Girl', 'Balletcore']) }
    ]
  },
  // 8. Entertainment
  {
    id: 8,
    category: 'Entertainment',
    text: "Which visual style in movies captivates you most?",
    options: [
      { text: "Gritty, moody, and shadowed cinematography", weights: getWeights(['Gothic', 'Vampirecore', 'Grunge'], ['Dark Academia', 'Noir']) },
      { text: "Vibrant, nostalgic, and fast-paced editing", weights: getWeights(['Y2K', 'McBling', 'Scene'], ['Cybercore', 'Pop Art']) },
      { text: "Soft-focused, dreamy, and sun-drenched", weights: getWeights(['Soft Girl', 'Dreamcore', 'Bloomcore'], ['Cottagecore', 'Naturecore']) },
      { text: "Grand, sweeping historical set pieces", weights: getWeights(['Old Money', 'Royalcore', 'Victorian'], ['Regencycore', 'Victorian']) }
    ]
  },
  // 9. Nature
  {
    id: 9,
    category: 'Nature',
    text: "Where do you feel the strongest connection to the earth?",
    options: [
      { text: "In a deep, mossy forest with ancient trees", weights: getWeights(['Forestcore', 'Goblincore', 'Naturecore'], ['Fairy Grunge', 'Witchcore']) },
      { text: "Under the vast, silent stars in the desert", weights: getWeights(['Spacecore', 'Stargazercore', 'Celestialcore'], ['Mooncore', 'Dreamcore']) },
      { text: "In a blooming garden during a light spring rain", weights: getWeights(['Bloomcore', 'Cottagecore', 'Fairycore'], ['Princesscore', 'Soft Girl']) },
      { text: "By the crashing waves of a stormy ocean", weights: getWeights(['Oceancore', 'Mermaidcore', 'Gothic'], ['Piratecore', 'Vampirecore']) }
    ]
  },
  // 10. Animals
  {
    id: 10,
    category: 'Animals',
    text: "Which creature do you feel a kinship with?",
    options: [
      { text: "A clever crow or a mysterious black cat", weights: getWeights(['Crowcore', 'Witchcore', 'Gothic'], ['Dark Academia', 'Vampirecore']) },
      { text: "A graceful swan or a white rabbit", weights: getWeights(['Balletcore', 'Coquette', 'Angelcore'], ['Princesscore', 'Regencycore']) },
      { text: "A loyal woodland fox or a tiny tree frog", weights: getWeights(['Naturecore', 'Froggycore', 'Goblincore'], ['Forestcore', 'Cottagecore']) },
      { text: "A majestic dragon or a mythical phoenix", weights: getWeights(['Royalcore', 'Celestialcore', 'Steampunk'], ['Dragoncore', 'Spacecore']) }
    ]
  },
  // 11. Personality
  {
    id: 11,
    category: 'Personality',
    text: "How do your friends most often describe you?",
    options: [
      { text: "Inquisitive, intellectual, and observant", weights: getWeights(['Dark Academia', 'Light Academia', 'Old Money'], ['Vintage', 'Steampunk']) },
      { text: "Nurturing, kind-hearted, and grounded", weights: getWeights(['Cottagecore', 'Grandmacore', 'Naturecore'], ['Bloomcore', 'Soft Girl']) },
      { text: "Confident, ambitious, and charismatic", weights: getWeights(['Baddie', 'Mob Wife', 'Old Money'], ['Clean Girl', 'Y2K']) },
      { text: "Dreamy, eccentric, and imaginative", weights: getWeights(['Dreamcore', 'Weirdcore', 'Fairycore'], ['Witchcore', 'Spacecore']) }
    ]
  },
  // 12. Daily Lifestyle
  {
    id: 12,
    category: 'Daily Lifestyle',
    text: "What does your ideal productive morning look like?",
    options: [
      { text: "A rigorous routine of wellness and planning", weights: getWeights(['Clean Girl', 'Minimalism', 'Old Money'], ['Light Academia', 'Vanilla Girl']) },
      { text: "Waking up naturally to birdsong and baking", weights: getWeights(['Cottagecore', 'Grandmacore', 'Bloomcore'], ['Naturecore', 'Soft Girl']) },
      { text: "Working late into the night under a single lamp", weights: getWeights(['Dark Academia', 'Gothic', 'Cybercore'], ['Witchcore', 'Spacecore']) },
      { text: "Browsing thrift stores and sipping coffee", weights: getWeights(['Vintage', 'Grunge', 'Twee'], ['Grandmacore', 'Light Academia']) }
    ]
  },
  // 13. Creativity
  {
    id: 13,
    category: 'Creativity',
    text: "How do you most often express your creative spark?",
    options: [
      { text: "Writing poetry or journaling by candlelight", weights: getWeights(['Dark Academia', 'Witchcore', 'Coquette'], ['Victorian', 'Vintage']) },
      { text: "Painting landscapes or pressing flowers", weights: getWeights(['Bloomcore', 'Fairycore', 'Naturecore'], ['Cottagecore', 'Dreamcore']) },
      { text: "Graphic design, coding, or digital art", weights: getWeights(['Cybercore', 'Y2K', 'Weirdcore'], ['Spacecore', 'E-Girl']) },
      { text: "Fashion styling and taking self-portraits", weights: getWeights(['Baddie', 'McBling', 'Clean Girl'], ['Soft Girl', 'Balletcore']) }
    ]
  },
  // 14. Social Preferences
  {
    id: 14,
    category: 'Social Preferences',
    text: "What is your preferred social atmosphere?",
    options: [
      { text: "A small, quiet gathering with deep conversations", weights: getWeights(['Dark Academia', 'Light Academia', 'Cottagecore'], ['Vintage', 'Minimalism']) },
      { text: "Dancing all night at a high-energy club", weights: getWeights(['Baddie', 'Y2K', 'Cybercore'], ['McBling', 'Scene']) },
      { text: "A solo walk in nature or a peaceful library", weights: getWeights(['Forestcore', 'Goblincore', 'Spacecore'], ['Witchcore', 'Dark Academia']) },
      { text: "Hosting a themed tea party or picnic", weights: getWeights(['Coquette', 'Princesscore', 'Bloomcore'], ['Regencycore', 'Twee']) }
    ]
  },
  // 15. Atmosphere & Mood
  {
    id: 15,
    category: 'Atmosphere & Mood',
    text: "Which lighting most accurately captures your vibe?",
    options: [
      { text: "Golden hour sunlight through a window", weights: getWeights(['Light Academia', 'Cottagecore', 'Bloomcore'], ['Soft Girl', 'Vanilla Girl']) },
      { text: "Cold moonlight and flickering silver candles", weights: getWeights(['Gothic', 'Mooncore', 'Vampirecore'], ['Celestialcore', 'Witchcore']) },
      { text: "Fuzzy neon glows and static-filled screens", weights: getWeights(['Cybercore', 'Dreamcore', 'Weirdcore'], ['Y2K', 'Scene']) },
      { text: "Warm, amber-lit rooms with dark wood", weights: getWeights(['Dark Academia', 'Vintage', 'Victorian'], ['Old Money', 'Steampunk']) }
    ]
  },
  // 16. Values & Mindset
  {
    id: 16,
    category: 'Values & Mindset',
    text: "What is the core value that guides your life?",
    options: [
      { text: "Knowledge, wisdom, and the search for truth", weights: getWeights(['Dark Academia', 'Light Academia', 'Old Money'], ['Vintage', 'Spacecore']) },
      { text: "Freedom, adventure, and living without rules", weights: getWeights(['Grunge', 'Gorpcore', 'Scene'], ['Cybercore', 'Punk']) },
      { text: "Beauty, elegance, and refined expression", weights: getWeights(['Royalcore', 'Old Money', 'Balletcore'], ['Victorian', 'Regencycore']) },
      { text: "Peace, kindness, and connection to nature", weights: getWeights(['Cottagecore', 'Naturecore', 'Soft Girl'], ['Bloomcore', 'Angelcore']) }
    ]
  },
  // 17. Dream Possessions
  {
    id: 17,
    category: 'Dream Possessions',
    text: "Which item would you treasure most in your collection?",
    options: [
      { text: "A vintage locket with a faded photograph", weights: getWeights(['Vintage', 'Coquette', 'Victorian'], ['Victorian', 'Grandmacore']) },
      { text: "A telescope for observing distant galaxies", weights: getWeights(['Spacecore', 'Stargazercore', 'Celestialcore'], ['Steampunk', 'Dark Academia']) },
      { text: "A high-end analog camera or designer bag", weights: getWeights(['Old Money', 'Clean Girl', 'Baddie'], ['Minimalism', 'Vintage']) },
      { text: "A hand-bound book of spells or herbology", weights: getWeights(['Witchcore', 'Goblincore', 'Forestcore'], ['Dark Academia', 'Fairycore']) }
    ]
  },
  // 18. Architecture & Places
  {
    id: 18,
    category: 'Architecture & Places',
    text: "Where would you feel most inspired to live?",
    options: [
      { text: "A gothic castle with hidden passageways", weights: getWeights(['Gothic', 'Vampirecore', 'Dark Academia'], ['Victorian', 'Dark Academia']) },
      { text: "A glass-walled modern house in the woods", weights: getWeights(['Minimalism', 'Forestcore', 'Clean Girl'], ['Zen', 'Naturecore']) },
      { text: "A charming thatched cottage with a garden", weights: getWeights(['Cottagecore', 'Bloomcore', 'Grandmacore'], ['Fairycore', 'Twee']) },
      { text: "A futuristic loft in a bustling neon city", weights: getWeights(['Cybercore', 'Y2K', 'Baddie'], ['Spacecore', 'E-Girl']) }
    ]
  },
  // 19. Fantasy & Imagination
  {
    id: 19,
    category: 'Fantasy & Imagination',
    text: "If you could have any supernatural ability, which would it be?",
    options: [
      { text: "Talking to animals and plants", weights: getWeights(['Cottagecore', 'Fairycore', 'Naturecore'], ['Froggycore', 'Forestcore']) },
      { text: "Time travel to any historical era", weights: getWeights(['Vintage', 'Victorian', 'Old Money'], ['Dark Academia', 'Steampunk']) },
      { text: "Manipulating digital data and technology", weights: getWeights(['Cybercore', 'Y2K', 'Scene'], ['E-Girl', 'Spacecore']) },
      { text: "Wandering through dreams and parallel worlds", weights: getWeights(['Dreamcore', 'Weirdcore', 'Spacecore'], ['Angelcore', 'Mooncore']) }
    ]
  },
  // 20. "This or That"
  {
    id: 20,
    category: '"This or That"',
    text: "Choose the vibe that resonates most right now:",
    options: [
      { text: "Sunrise, fresh fruit, and morning mist", weights: getWeights(['Cottagecore', 'Bloomcore', 'Light Academia'], ['Soft Girl', 'Vanilla Girl']) },
      { text: "Sunset, dark chocolate, and candlelight", weights: getWeights(['Dark Academia', 'Vampirecore', 'Gothic'], ['Victorian', 'Old Money']) },
      { text: "Midnight rain, neon lights, and wet asphalt", weights: getWeights(['Cybercore', 'Grunge', 'Spacecore'], ['Emo', 'Scene']) },
      { text: "Moonlight, silk sheets, and silver jewelry", weights: getWeights(['Angelcore', 'Coquette', 'Mooncore'], ['Balletcore', 'Regencycore']) }
    ]
  },
  // --- Additional Pool for variety (categories repeat but questions are unique) ---
  {
    id: 21,
    category: 'Color Preferences',
    text: "Which artistic era's palette inspires you?",
    options: [
      { text: "Impressionist pastels and light", weights: getWeights(['Soft Girl', 'Balletcore', 'Regencycore'], ['Princesscore', 'Bloomcore']) },
      { text: "Renaissance deep golds and rich reds", weights: getWeights(['Victorian', 'Old Money', 'Royalcore'], ['Dark Academia', 'Vampirecore']) },
      { text: "90s grunge muted greys and browns", weights: getWeights(['Grunge', 'Fairy Grunge', 'Goblincore'], ['Forestcore', 'Crowcore']) },
      { text: "Pop Art neon and primary colors", weights: getWeights(['Y2K', 'Scene', 'Cybercore'], ['Baddie', 'McBling']) }
    ]
  },
  {
    id: 22,
    category: 'Fashion Style',
    text: "How do you choose your daily jewelry?",
    options: [
      { text: "Dainty gold pieces and pearls", weights: getWeights(['Old Money', 'Coquette', 'Regencycore'], ['Clean Girl', 'Vanilla Girl']) },
      { text: "Chunky silver chains and spikes", weights: getWeights(['Grunge', 'Gothic', 'Punk'], ['Scene', 'Emo']) },
      { text: "Handmade clay beads and crystal pendants", weights: getWeights(['Fairycore', 'Witchcore', 'Goblincore'], ['Naturecore', 'Cottagecore']) },
      { text: "None, I prefer a completely clean look", weights: getWeights(['Minimalism', 'Zen', 'Clean Girl'], ['Light Academia', 'Vanilla Girl']) }
    ]
  }
  // ... more questions can be added here following the same pattern ...
];
