export const COMMODITY_EMOJIS: Record<string, string> = {
  Bhindi: '🌿',
  'Bhindi(Ladies Finger)': '🌿',
  'Ladies Finger': '🌿',
  Okra: '🌿',
  Wheat: '🌾',
  Gehu: '🌾',
  Banana: '🍌',
  Kela: '🍌',
  Strawberry: '🍓',
  Tomato: '🍅',
  Onion: '🧅',
  Potato: '🥔',
  Cabbage: '🥬',
  Cauliflower: '🥦',
  Brinjal: '🍆',
  Chilli: '🌶️',
  'Green Chilli': '🌶️',
  'Bottle gourd': '🥒',
  'Bitter gourd': '🥒',
  'Coriander(Leaves)': '🌿',
  'Methi(Leaves)': '🌿',
  'Methi Seeds': '🌱',
  Cotton: '⚪',
  'Bajra(Pearl Millet/Cumbu)': '🌾',
  'Bengal Gram(Gram)(Whole)': '🫘',
  'Sesamum(Sesame,Gingelly,Til)': '🌾',
  Groundnut: '🥜',
  Garlic: '🧄',
  'Ginger(Green)': '🫚',
  Ginger: '🫚',
  Maize: '🌽',
  Paddy: '🌾',
  Rice: '🍚',
  Mustard: '🌼',
  Soyabean: '🌱',
};

export const COMMODITY_HINDI_NAMES: Record<string, string> = {
  Bhindi: 'भिंडी (Okra)',
  'Bhindi(Ladies Finger)': 'भिंडी (Okra)',
  'Ladies Finger': 'भिंडी (Okra)',
  Okra: 'भिंडी (Okra)',
  Wheat: 'गेहूं (Wheat)',
  Banana: 'केला (Banana)',
  Strawberry: 'स्ट्रॉबेरी (Strawberry)',
  Tomato: 'टमाटर (Tomato)',
  Onion: 'प्याज (Onion)',
  Potato: 'आलू (Potato)',
  Cabbage: 'पत्तागोभी (Cabbage)',
  Cauliflower: 'फूलगोभी (Cauliflower)',
  Brinjal: 'बैंगन (Brinjal)',
  Chilli: 'हरी मिर्च (Chilli)',
  'Green Chilli': 'हरी मिर्च (Green Chilli)',
  'Bottle gourd': 'लौकी (Bottle Gourd)',
  'Bitter gourd': 'करेला (Bitter Gourd)',
  'Coriander(Leaves)': 'धनिया (Coriander)',
  'Methi(Leaves)': 'हरी मेथी (Fenugreek)',
  'Methi Seeds': 'मेथी दाना (Fenugreek Seeds)',
  Cotton: 'कपास (Cotton)',
  'Bajra(Pearl Millet/Cumbu)': 'बाजरा (Bajra / Pearl Millet)',
  'Bengal Gram(Gram)(Whole)': 'चना (Gram / Chana)',
  'Sesamum(Sesame,Gingelly,Til)': 'तिल (Sesame / Til)',
  Groundnut: 'मूंगफली (Groundnut)',
  Garlic: 'लहसुन (Garlic)',
  'Ginger(Green)': 'अदरक (Fresh Ginger)',
  Ginger: 'अदरक (Ginger)',
  Maize: 'मक्का (Maize)',
  Paddy: 'धान (Paddy)',
  Rice: 'चावल (Rice)',
  Mustard: 'सरसों (Mustard)',
  Soyabean: 'सोयाबीन (Soyabean)',
};

export function resolveAgmarknetCommodity(query: string): string {
  const q = query.toLowerCase().trim();
  if (q.includes('bhindi') || q.includes('okra') || q.includes('भिंडी')) return 'Bhindi(Ladies Finger)';
  if (q.includes('wheat') || q.includes('gehu') || q.includes('गेहूं')) return 'Wheat';
  if (q.includes('banana') || q.includes('kela') || q.includes('केला')) return 'Banana';
  if (q.includes('tomato') || q.includes('tamatar') || q.includes('टमाटर')) return 'Tomato';
  if (q.includes('onion') || q.includes('pyaz') || q.includes('प्याज')) return 'Onion';
  if (q.includes('potato') || q.includes('aloo') || q.includes('आलू')) return 'Potato';
  return query;
}
