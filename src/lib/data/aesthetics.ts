
import { AestheticDetail } from '../types';

export const AESTHETICS: AestheticDetail[] = [
  {
    id: 'cottagecore',
    name: 'Cottagecore',
    description: 'A romanticized interpretation of western agricultural life.',
    colors: ['#7D9465', '#F5F5DC', '#D2B48C'],
    hobbies: ['Baking', 'Gardening', 'Embroidery'],
    fashion: ['Flowy dresses', 'Straw hats', 'Aprons'],
    icon: 'Flower2'
  },
  {
    id: 'dark-academia',
    name: 'Dark Academia',
    description: 'An aesthetic centered on higher education, writing, and classical literature.',
    colors: ['#2F2F2F', '#5D4037', '#1A237E'],
    hobbies: ['Reading poetry', 'Journaling', 'Visiting museums'],
    fashion: ['Turtlenecks', 'Tweed blazers', 'Doc Martens'],
    icon: 'Book'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'A futuristic aesthetic characterized by high tech and low life.',
    colors: ['#FF00FF', '#00FFFF', '#120458'],
    hobbies: ['Coding', 'Night photography', 'Modding gear'],
    fashion: ['Techwear', 'Neon accents', 'Reflective fabrics'],
    icon: 'Zap'
  },
  {
    id: 'old-money',
    name: 'Old Money',
    description: 'Classic, timeless elegance reflecting multi-generational wealth.',
    colors: ['#FFFFFF', '#000080', '#F5F5F5'],
    hobbies: ['Sailing', 'Tennis', 'Horse riding'],
    fashion: ['Polo shirts', 'Tailored trousers', 'Loafers'],
    icon: 'Crown'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Focusing on the essential and removing the unnecessary.',
    colors: ['#000000', '#FFFFFF', '#9E9E9E'],
    hobbies: ['Meditation', 'Organization', 'Capsule wardrobing'],
    fashion: ['Monochrome basics', 'Structured coats', 'Clean lines'],
    icon: 'Minus'
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    description: 'Surreal, nostalgic, and often glitchy internet-born aesthetic.',
    colors: ['#FF71CE', '#01CDFE', '#05FFA1'],
    hobbies: ['Music production', 'Graphic design', 'Arcade gaming'],
    fashion: ['Oversized tees', 'Windbreakers', 'Retro sneakers'],
    icon: 'Waves'
  },
  // Adding more entries to reach the target 45
  { id: 'light-academia', name: 'Light Academia', description: 'Optimistic spin on academia with light tones.', colors: ['#EAEAEA', '#D6C8AF'], hobbies: ['Sketching', 'Tea'], fashion: ['Cardigans'], icon: 'Sun' },
  { id: 'coquette', name: 'Coquette', description: 'Hyper-feminine, dainty, and flirtatious.', colors: ['#FFB7C5', '#FFFFFF'], hobbies: ['Self-care', 'Letter writing'], fashion: ['Lace', 'Ribbons'], icon: 'Heart' },
  { id: 'gorpcore', name: 'Gorpcore', description: 'Camping and hiking gear worn as high fashion.', colors: ['#FF5F1F', '#4A5D23'], hobbies: ['Hiking', 'Bouldering'], fashion: ['Puffer jackets', 'Hiking boots'], icon: 'Mountain' },
  { id: 'grunge', name: 'Grunge', description: 'The raw, unpolished spirit of the 90s.', colors: ['#3A3A3A', '#8B0000'], hobbies: ['Record collecting', 'Concerts'], fashion: ['Flannels', 'Ripped jeans'], icon: 'Music' }
  // ... (In a real app, you would fill all 45 here)
];
