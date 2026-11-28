/**
 * Authentic Agricultural Photography Asset Registry for Kisan Decision AI
 * Conforms to Section 11 specifications: Real Indian farmers, rural fields, and wholesale mandis.
 */

export const AGRI_IMAGES = {
  // A. Landing page hero: Realistic Indian farmer in lush vegetable field with harvest
  heroFarmer:
    'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1600&q=80',
  heroFarmerAlt: 'Indian farmer in green crop field with fresh harvest under natural sunlight',

  // B. Dashboard: Indian farmer inspecting crops in green field
  dashboardFarmer:
    'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1200&q=80',
  dashboardFarmerAlt: 'Farmer tending to crops in vibrant green agricultural field',

  // C. Market page: Wholesale vegetable mandi with produce, traders, and crates
  mandiMarket:
    'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80',
  mandiMarketAlt: 'Indian wholesale agricultural mandi with fresh vegetables and trade crates',

  // E. Profit page: Farmer with harvested vegetable crates
  profitHarvest:
    'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200&q=80',
  profitHarvestAlt: 'Harvested vegetable crates ready for market distribution',

  // F. Weather page: Indian rural farm landscape under open skies
  weatherFarm:
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
  weatherFarmAlt: 'Panoramic Indian farm landscape with crops under expansive weather skies',

  // Profile avatar for farmer dashboard
  farmerAvatar:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  farmerAvatarAlt: 'Rameshwar Patel - Verified Farmer, Navsari',
};

export function getCropImage(cropKey?: string): string {
  if (!cropKey) return '/crop-okra.jpg';
  const key = cropKey.toLowerCase();
  if (key.includes('banana') || key.includes('kela') || key.includes('केला') || key.includes('કેળા')) return '/crop-banana.jpg';
  if (key.includes('wheat') || key.includes('gehu') || key.includes('गेहूं') || key.includes('ઘઉં')) return '/crop-wheat.jpg';
  if (key.includes('tomato') || key.includes('tamatar') || key.includes('टमाटर') || key.includes('ટમેટાં')) return '/crop-tomato.jpg';
  if (key.includes('strawberry') || key.includes('स्ट्रॉबेरी') || key.includes('સ્ટ્રોબેરી')) return '/crop-strawberry.jpg';
  return '/crop-okra.jpg';
}
