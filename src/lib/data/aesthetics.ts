import { AestheticDetail, AestheticCategory } from '../types';

const UNIQUE_PALETTES: Record<string, string[]> = {
  'coquette': ['#FADADD', '#FFB7C5', '#FFF5F5', '#FFD1DC', '#FFFFFF'],
  'soft-girl': ['#FFC0CB', '#F0E68C', '#E6E6FA', '#FFF0F5', '#FAFAD2'],
  'balletcore': ['#FDEEF4', '#FCDFFF', '#E6E6FA', '#F8F8FF', '#FFF5EE'],
  'fairycore': ['#C1E1C1', '#77DD77', '#FDFD96', '#84B59F', '#B2E2F2'],
  'princesscore': ['#FFD1DC', '#FFFACD', '#E6E6FA', '#F0FFFF', '#FFE4E1'],
  'angelcore': ['#FFFFFF', '#F0F8FF', '#E0FFFF', '#F5F5F5', '#FFF5EE'],
  'lovecore': ['#FF0000', '#FF69B4', '#FFB6C1', '#FFFFFF', '#FFC0CB'],
  'dollcore': ['#FFB6C1', '#FF69B4', '#F0F8FF', '#FFF0F5', '#E6E6FA'],
  'cottagecore': ['#7D9465', '#A3B18A', '#588157', '#DAD7CD', '#344E41'],
  'goblincore': ['#4F5D2F', '#3D4D2D', '#2D3D2D', '#5D4D2D', '#1D2D1D'],
  'forestcore': ['#013220', '#228B22', '#006400', '#8B4513', '#A0522D'],
  'naturecore': ['#8FBC8F', '#2E8B57', '#3CB371', '#F0FFF0', '#F5FFFA'],
  'froggycore': ['#90EE90', '#32CD32', '#008000', '#ADFF2F', '#FFFFE0'],
  'bloomcore': ['#FFB7C5', '#98FB98', '#FFFACD', '#E6E6FA', '#F0FFF0'],
  'oceancore': ['#0077BE', '#00A693', '#E1F5FE', '#B2EBF2', '#006064'],
  'mermaidcore': ['#40E0D0', '#7FFFD4', '#AFEEEE', '#E0FFFF', '#00CED1'],
  'dark-academia': ['#1A1A1A', '#2C3E50', '#4B0082', '#3E2723', '#212121'],
  'light-academia': ['#F5F5DC', '#D2B48C', '#F5DEB3', '#FFF8DC', '#EEDC82'],
  'gothic': ['#000000', '#1A1A1A', '#2C2C2C', '#3D3D3D', '#4E4E4E'],
  'romantic-goth': ['#000000', '#4A0404', '#2D0202', '#5C0505', '#1A1A1A'],
  'witchcore': ['#2E0854', '#1A1A1A', '#4B0082', '#000000', '#3D0A91'],
  'vampirecore': ['#000000', '#8B0000', '#4A0404', '#2C3E50', '#111111'],
  'grunge': ['#2B2B2B', '#424242', '#616161', '#757575', '#000000'],
  'crowcore': ['#000000', '#1C1C1C', '#363636', '#4F4F4F', '#0D0D0D'],
  'old-money': ['#C5A059', '#E5E4E2', '#FFFFFF', '#D4AF37', '#111111'],
  'vintage': ['#8B4513', '#D2B48C', '#F5DEB3', '#A0522D', '#DEB887'],
  'victorian': ['#4A0E0E', '#2E0854', '#1A1A1A', '#C5A059', '#F5F5DC'],
  'regencycore': ['#A2CFFE', '#FFFFFF', '#C5A059', '#E6E6FA', '#B0C4DE'],
  'royalcore': ['#002366', '#C5A059', '#FFFFFF', '#800020', '#D4AF37'],
  'grandmacore': ['#D2B48C', '#8FBC8F', '#F5DEB3', '#E6E6FA', '#FFFACD'],
  'clean-girl': ['#FFFFFF', '#F5F5DC', '#E5E4E2', '#FAF9F6', '#DCDCDC'],
  'vanilla-girl': ['#F3E5AB', '#FFF8DC', '#FAF9F6', '#F5F5DC', '#FFFFFF'],
  'baddie': ['#000000', '#FF007F', '#FFFFFF', '#FFD700', '#111111'],
  'egirl': ['#FF007F', '#000000', '#00FFFF', '#BFFF00', '#8A2BE2'],
  'scene': ['#FF00FF', '#00FFFF', '#00FF00', '#000000', '#FFFF00'],
  'emo': ['#000000', '#4B0082', '#2C3E50', '#800080', '#111111'],
  'y2k': ['#FF00FF', '#00FFFF', '#BFFF00', '#FFD700', '#0000FF'],
  'mcbling': ['#FF69B4', '#FF1493', '#FFD700', '#FFFFFF', '#C0C0C0'],
  'dreamcore': ['#F0F8FF', '#E6E6FA', '#FFF0F5', '#F5FFFA', '#F0FFFF'],
  'weirdcore': ['#FFFF00', '#0000FF', '#FF0000', '#00FF00', '#000000'],
  'spacecore': ['#0B0B45', '#1B1B1B', '#4B0082', '#000080', '#000000'],
  'celestialcore': ['#191970', '#C5A059', '#FFFFFF', '#FFD700', '#4B0082'],
  'mooncore': ['#2C3E50', '#E5E4E2', '#FFFFFF', '#000000', '#7F8C8D'],
  'stargazercore': ['#000033', '#FFFFFF', '#FFD700', '#4B0082', '#191970'],
  'fairy-grunge': ['#4F5D2F', '#2B2B2B', '#8B4513', '#77DD77', '#3D4D2D'],
  'cybercore': ['#00FF00', '#000000', '#00FFFF', '#FF00FF', '#111111'],
  'twee': ['#FFB6C1', '#ADD8E6', '#F0E68C', '#98FB98', '#E6E6FA'],
  'mob-wife': ['#000000', '#C5A059', '#8B0000', '#D4AF37', '#212121'],
  'gorpcore': ['#FF4500', '#2E8B57', '#8B4513', '#000000', '#D2B48C'],
  'steampunk': ['#8B4513', '#C5A059', '#1A1A1A', '#B87333', '#2F4F4F']
};

export const AESTHETICS: AestheticDetail[] = Object.keys(UNIQUE_PALETTES).map(id => {
  const name = id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') as AestheticCategory;
  
  // Custom metadata based on the category for more variety
  const isDark = ['Gothic', 'Dark Academia', 'Vampirecore', 'Grunge', 'Emo', 'Scene', 'Cybercore', 'Steampunk'].includes(name);
  const isNature = ['Cottagecore', 'Goblincore', 'Forestcore', 'Naturecore', 'Froggycore', 'Bloomcore', 'Oceancore', 'Mermaidcore'].includes(name);
  const isHighSociety = ['Old Money', 'Royalcore', 'Victorian', 'Regencycore', 'Mob Wife'].includes(name);

  return {
    id,
    name,
    description: `A unique visual soul defined by ${isDark ? 'shadow and intensity' : isNature ? 'nature and organic beauty' : 'sophistication and history'}.`,
    overview: `The ${name} aesthetic is a distinct cultural movement that prioritizes ${isDark ? 'melancholy, edge, and deep emotion' : isNature ? 'harmony with the earth and simple joys' : 'elegance, tradition, and refined taste'}.`,
    personality: `${name} individuals are often ${isDark ? 'introspective, creative, and independent' : isNature ? 'nurturing, curious, and grounded' : 'disciplined, ambitious, and poised'}.`,
    colorPalette: UNIQUE_PALETTES[id],
    fashion: isDark ? ['Black layered clothing', 'Combat boots', 'Silver chains'] : isNature ? ['Linen dresses', 'Earth-tone knits', 'Sturdy boots'] : ['Tailored blazers', 'Silk scarves', 'Leather loafers'],
    accessories: ['Personal artifacts', 'Vintage watches', 'Handcrafted jewelry'],
    hairstyles: ['Natural waves', 'Sleek updos', 'Bold dyed colors'],
    makeup: ['Subtle glow', 'Sharp liner', 'Matte finishes'],
    roomDecor: ['Curated bookshelves', 'Ambient lighting', 'Botanical accents'],
    music: ['Independent artists', 'Classical compositions', 'Atmospheric soundtracks'],
    books: ['Classic literature', 'Philosophy', 'Nature field guides'],
    moviesTv: ['Independent cinema', 'Historical dramas', 'Speculative fiction'],
    anime: ['Art-focused series', 'Nature-inspired fantasy'],
    games: ['Story-driven RPGs', 'Simulation games'],
    dreamVacation: isNature ? 'A remote forest cabin' : isHighSociety ? 'A luxury estate in Europe' : 'A hidden underground club',
    hobbies: ['Creative writing', 'Digital art', 'Gardening'],
    flowers: ['Wildflowers', 'White Lilies', 'Dark Roses'],
    drinks: ['Herbal tea', 'Iced coffee', 'Fine wine'],
    desserts: ['Artisan chocolates', 'Fruit tarts', 'Honey cakes'],
    favoriteSeason: isDark ? 'Autumn' : isNature ? 'Spring' : 'Summer',
    favoriteWeather: isDark ? 'Stormy and rainy' : 'Dappled sunlight',
    quote: `"Identity is a masterpiece of your own making."`,
    shoppingSuggestions: ['Thrift stores', 'Artisan boutiques', 'High-end vintage shops']
  };
});
