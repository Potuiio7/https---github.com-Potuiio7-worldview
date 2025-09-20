
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
};

export const products: Product[] = [
  {
    id: 'paris-scarf',
    name: 'Chic Parisian Scarf',
    description: 'A stylish silk scarf, perfect for a stroll by the Seine.',
    price: 45.0,
    imageId: 'prod_scarf',
  },
  {
    id: 'ghana-beads',
    name: 'Handmade Kente Beads',
    description: 'Vibrant, handcrafted beads from Ghanaian artisans.',
    price: 25.0,
    imageId: 'prod_beads',
  },
  {
    id: 'china-fan',
    name: 'Traditional Chinese Fan',
    description: 'An elegant hand-painted fan, a symbol of Chinese culture.',
    price: 30.0,
    imageId: 'prod_fan',
  },
  {
    id: 'peru-poncho',
    name: 'Alpaca Wool Poncho',
    description: 'A warm and soft poncho made from authentic Peruvian alpaca wool.',
    price: 120.0,
    imageId: 'prod_poncho',
  },
  {
    id: 'egypt-cartouche',
    name: 'Silver Cartouche Necklace',
    description: 'A personalized silver necklace with your name in hieroglyphs.',
    price: 75.0,
    imageId: 'prod_necklace',
  },
  {
    id: 'india-bangles',
    name: 'Set of Lac Bangles',
    description: 'Colorful and ornate bangles, a staple of Indian fashion.',
    price: 35.0,
    imageId: 'prod_bangles',
  },
  {
    id: 'rome-sandals',
    name: 'Roman Gladiator Sandals',
    description: 'Leather sandals inspired by ancient Roman gladiators.',
    price: 95.0,
    imageId: 'prod_sandals',
  },
  {
    id: 'greece-amulet',
    name: 'Greek Evil Eye Amulet',
    description: 'A traditional amulet to ward off evil.',
    price: 20.0,
    imageId: 'prod_amulet',
  },
  {
    id: 'brazil-hammock',
    name: 'Brazilian Hammock',
    description: 'A comfortable and colorful hammock, perfect for relaxing.',
    price: 85.0,
    imageId: 'prod_hammock',
  },
];
