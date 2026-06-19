
import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Where would your dream Saturday morning take place?",
    options: [
      { text: "A misty meadow with a basket of fresh bread", weights: { 'Cottagecore': 10, 'Bloomcore': 5, 'Indie': 2 } },
      { text: "A bustling neon city with hidden technology", weights: { 'Cyberpunk': 10, 'Y2K': 3, 'Streetwear': 5 } },
      { text: "A silent, wood-paneled library with old books", weights: { 'Dark Academia': 10, 'Light Academia': 5, 'Dark Romanticism': 4 } },
      { text: "A sleek, white modern gallery with minimal art", weights: { 'Minimalist': 10, 'Quiet Luxury': 7, 'Normcore': 3 } }
    ]
  },
  {
    id: 2,
    text: "Choose a palette that speaks to your soul.",
    options: [
      { text: "Earthy greens, warm creams, and wood tones", weights: { 'Cottagecore': 8, 'Boho': 5, 'Gorpcore': 3 } },
      { text: "Neon pink, electric blue, and deep black", weights: { 'Cyberpunk': 10, 'Vaporwave': 8, 'Glitchcore': 5 } },
      { text: "Navy blue, crisp white, and gold accents", weights: { 'Old Money': 10, 'Quiet Luxury': 8, 'Preppy': 6 } },
      { text: "Dusty rose, lavender, and soft grey", weights: { 'Coquette': 10, 'Soft Girl': 8, 'Balletcore': 7 } }
    ]
  },
  {
    id: 3,
    text: "Which activity sounds most relaxing?",
    options: [
      { text: "Pressing flowers into a heavy leather journal", weights: { 'Dark Academia': 8, 'Cottagecore': 8, 'Vintage': 4 } },
      { text: "Exploring a vintage thrift store for hidden gems", weights: { 'Indie Sleaze': 10, 'Retro': 8, 'Grunge': 5 } },
      { text: "Curating a perfectly organized digital workspace", weights: { 'Minimalist': 10, 'Cyberpunk': 4, 'Normcore': 6 } },
      { text: "A slow sunset picnic on a private coastal cliff", weights: { 'Coastal Grandmother': 10, 'Old Money': 7, 'Quiet Luxury': 8 } }
    ]
  },
  {
    id: 4,
    text: "Your ideal outfit consists of...",
    options: [
      { text: "Layered lace, ribbons, and dainty pearls", weights: { 'Coquette': 10, 'Balletcore': 8, 'Angelcore': 6 } },
      { text: "Baggy denim, chunky sneakers, and a vintage tee", weights: { 'Y2K': 8, 'Streetwear': 10, 'Baddie': 4 } },
      { text: "A tailored wool coat and perfectly polished boots", weights: { 'Dark Academia': 8, 'Old Money': 8, 'Minimalist': 6 } },
      { text: "Technically advanced rainwear and mountain gear", weights: { 'Gorpcore': 10, 'Normcore': 4, 'Streetwear': 3 } }
    ]
  },
  {
    id: 5,
    text: "What kind of music is playing in your background?",
    options: [
      { text: "Whimsical folk or acoustic instrumentals", weights: { 'Cottagecore': 10, 'Bloomcore': 6, 'Indie': 4 } },
      { text: "Lofi beats or experimental electronic synthesizers", weights: { 'Vaporwave': 10, 'Cyberpunk': 8, 'Glitchcore': 5 } },
      { text: "Classical piano or dramatic opera", weights: { 'Dark Academia': 10, 'Royalcore': 8, 'Dark Romanticism': 6 } },
      { text: "Modern jazz or sophisticated ambient pop", weights: { 'Quiet Luxury': 10, 'Minimalist': 7, 'Indie Sleaze': 4 } }
    ]
  }
];
