/**
 * Local bundled images (work fully offline).
 * Sources & licenses: assets/images/CREDITS.md
 */
export const images = {
  orchard: require('../../assets/images/orchard.jpg'),
  tree_fruits: require('../../assets/images/tree_fruits.jpg'),
  fruits_on_tree: require('../../assets/images/fruits_on_tree.jpg'),
  leaves_healthy: require('../../assets/images/leaves_healthy.jpg'),
  leaves_tender: require('../../assets/images/leaves_tender.jpg'),
  anthracnose: require('../../assets/images/anthracnose.jpg'),
  powdery_mildew: require('../../assets/images/powdery_mildew.jpg'),
  powdery_flowers: require('../../assets/images/powdery_flowers.jpg'),
  bacterial_canker: require('../../assets/images/bacterial_canker.jpg'),
  sooty_mould: require('../../assets/images/sooty_mould.jpg'),
  gall_midge: require('../../assets/images/gall_midge.jpg'),
  flower: require('../../assets/images/flower.jpg'),
  bloom_tree: require('../../assets/images/bloom_tree.jpg'),
  alphonso: require('../../assets/images/alphonso.jpg'),
  kesar: require('../../assets/images/kesar.jpg'),
  totapuri: require('../../assets/images/totapuri.jpg'),
  langra: require('../../assets/images/langra.jpg'),
  dasheri: require('../../assets/images/dasheri.jpg'),
  fruit_fly: require('../../assets/images/fruit_fly.jpg'),
  harvest: require('../../assets/images/harvest.jpg'),
  sprayer: require('../../assets/images/sprayer.jpg'),
  seedling: require('../../assets/images/seedling.jpg'),
  nashik_farm: require('../../assets/images/nashik_farm.jpg'),
  fertilizer: require('../../assets/images/fertilizer.jpg'),
} as const;

export type ImageKey = keyof typeof images;
