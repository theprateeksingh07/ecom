import { Product } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'heavyweight-fleece-hoodie',
    name: 'Heavyweight Fleece Hoodie',
    price: 125.00,
    description: 'Timeless oversized heavy fleece hoodie built for architectural draping. Designed with dropped shoulders and a double-layered structured hood.',
    details: [
      '450GSM Organic Cotton Fleece',
      'Double-layered spacious hood (no drawcords for a clean aesthetic)',
      'Spacious double-stitched kangaroo pocket',
      'Heavy-duty ribbed cuffs and waistband',
      'Pre-shrunk to retain fit'
    ],
    images: [
      '/images/products/hoodie_charcoal_front.png',
      '/images/products/hoodie_charcoal_back.png',
      '/images/products/hoodie_beige_front.png',
      '/images/products/hoodie_white_front.png',
    ],
    colors: [
      { name: 'Warm Charcoal', value: '#2A2A2B', imageIndex: 0 },
      { name: 'Warm Beige', value: '#D8CCBC', imageIndex: 2 },
      { name: 'Off-White', value: '#ECEAE6', imageIndex: 3 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'Sweaters',
    badge: 'new',
    fabric: '100% Organic Heavyweight Cotton Fleece',
    care: [
      'Machine wash cold, inside out with like colors',
      'Do not bleach',
      'Lay flat to dry to maintain shape',
      'Iron low heat if necessary'
    ],
    rating: 4.8,
    reviewCount: 142,
    reviews: [
      {
        id: 'rev-1-1',
        userName: 'Alexander V.',
        rating: 5,
        comment: 'The weight of this hoodie is incredible. It drapes perfectly and the lack of drawstrings keeps it looking super clean and elevated.',
        date: '2026-07-02'
      },
      {
        id: 'rev-1-2',
        userName: 'Daniel K.',
        rating: 4,
        comment: 'Warm, cozy, and very thick. Definitely runs oversized so size down if you want a standard fit.',
        date: '2026-06-28'
      }
    ],
    fit: 'Oversized Fit',
    inStock: true,
    stockCount: 18,
  },
  {
    id: 'prod-2',
    slug: 'premium-heavyweight-tee',
    name: 'Premium Heavyweight Tee',
    price: 70.00,
    originalPrice: 85.00,
    description: 'A structured, boxy silhouette t-shirt designed from heavy combed cotton. The dense weave provides a clean, rigid drape that holds its shape.',
    details: [
      '280GSM Heavyweight cotton jersey',
      'Thick 1.2-inch rib knit collar',
      'Boxy drop-shoulder silhouette',
      'Blind stitched hems for a seamless finish',
      'Garment dyed for a soft hand-feel'
    ],
    images: [
      '/images/products/tee_white_front.png',
      '/images/products/tee_black_front.png',
      '/images/products/tee_sage_front.png',
    ],
    colors: [
      { name: 'Off-White', value: '#ECEAE6', imageIndex: 0 },
      { name: 'Soft Black', value: '#171717', imageIndex: 1 },
      { name: 'Sage Green', value: '#8A9286', imageIndex: 2 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'T-Shirts',
    badge: 'sale',
    fabric: '100% Organic Combed Cotton',
    care: [
      'Machine wash cold with like colors',
      'Tumble dry low',
      'Medium iron'
    ],
    rating: 4.9,
    reviewCount: 96,
    reviews: [
      {
        id: 'rev-2-1',
        userName: 'Marcus L.',
        rating: 5,
        comment: 'Hands down the best t-shirt I own. The collar doesn\'t stretch out and it feels heavy and durable.',
        date: '2026-07-10'
      }
    ],
    fit: 'Oversized Fit',
    inStock: true,
    stockCount: 45,
  },
  {
    id: 'prod-3',
    slug: 'tailored-wool-pants',
    name: 'Tailored Wool Trousers',
    price: 165.00,
    description: 'Minimalist tailored trousers in a refined wool blend. Designed with a clean waistband, hook-and-bar closure, and a subtle taper for a modern architectural silhouette.',
    details: [
      'Midweight Wool-Tencel blend fabric',
      'Extended tab waistband with concealed hook and bar closure',
      'Slanted side pockets and rear welt pockets',
      'Pressed creases front and back',
      'Tapered fit'
    ],
    images: [
      '/images/products/pants_charcoal_front.png',
      '/images/products/pants_charcoal_back.png',
      '/images/products/pants_olive_front.png',
    ],
    colors: [
      { name: 'Warm Charcoal', value: '#2A2A2B', imageIndex: 0 },
      { name: 'Olive Green', value: '#4E534C', imageIndex: 2 }
    ],
    sizes: ['28', '30', '32', '34', '36'],
    category: 'Pants',
    badge: 'limited',
    fabric: '55% Organic Wool, 45% Tencel Lyocell',
    care: [
      'Dry clean only',
      'Cool iron with press cloth'
    ],
    rating: 4.7,
    reviewCount: 38,
    reviews: [
      {
        id: 'rev-3-1',
        userName: 'Julian P.',
        rating: 5,
        comment: 'Beautiful drape. The fabric feels luxurious and breathable. Ideal for dressing up or down.',
        date: '2026-07-05'
      }
    ],
    fit: 'Regular Fit',
    inStock: true,
    stockCount: 8,
  },
  {
    id: 'prod-4',
    slug: 'organic-cotton-linen-shirt',
    name: 'Organic Linen Shirt',
    price: 95.00,
    description: 'An airy linen-cotton button-up shirt featuring a classic resort collar and structured relaxed drape. Breathable and perfect for warm climates.',
    details: [
      '180GSM breathable linen-cotton blend',
      'Resort camp collar',
      'Genuine mother-of-pearl buttons',
      'Clean French seams throughout',
      'Straight hem with side slits'
    ],
    images: [
      '/images/products/shirt_white_front.png',
      '/images/products/shirt_sage_front.png',
    ],
    colors: [
      { name: 'Off-White', value: '#ECEAE6', imageIndex: 0 },
      { name: 'Sage Green', value: '#8A9286', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Shirts',
    badge: 'new',
    fabric: '55% Organic Linen, 45% Combed Cotton',
    care: [
      'Machine wash cold gentle cycle',
      'Line dry in shade',
      'Warm iron'
    ],
    rating: 4.6,
    reviewCount: 52,
    reviews: [
      {
        id: 'rev-4-1',
        userName: 'Lucas M.',
        rating: 5,
        comment: 'Super light and breathable. The cotton blend makes it less scratchy than pure linen, which I love.',
        date: '2026-07-12'
      }
    ],
    fit: 'Regular Fit',
    inStock: true,
    stockCount: 15,
  },
  {
    id: 'prod-5',
    slug: 'architectural-knit-sweater',
    name: 'Architectural Knit Sweater',
    price: 145.00,
    description: 'A heavyweight textured knit sweater designed with architectural ribbing and structured seams. Engineered with organic wool and cotton for a soft yet substantial feel.',
    details: [
      '7-gauge heavy knit construction',
      'Structured seam detailing along the shoulders and spine',
      'Ribbed mock neck collar, cuffs, and hem',
      'Engineered knit texture'
    ],
    images: [
      '/images/products/knit_beige_front.png',
      '/images/products/knit_black_front.png',
    ],
    colors: [
      { name: 'Warm Beige', value: '#D8CCBC', imageIndex: 0 },
      { name: 'Soft Black', value: '#171717', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Sweaters',
    badge: 'limited',
    fabric: '60% Organic Cotton, 40% Merino Wool',
    care: [
      'Hand wash cold only',
      'Do not wring, press with towel',
      'Lay flat to dry',
      'Steam iron only'
    ],
    rating: 4.9,
    reviewCount: 64,
    reviews: [],
    fit: 'Regular Fit',
    inStock: true,
    stockCount: 5,
  },
  {
    id: 'prod-6',
    slug: 'minimalist-pleated-shorts',
    name: 'Pleated Linen Shorts',
    price: 85.00,
    description: 'Minimalist pleated shorts featuring a comfortable partially elasticated waistband and double front pleats for a refined structure.',
    details: [
      '220GSM Linen-cotton blend',
      'Double front pleats',
      'Partially elasticated waistband with internal drawcord',
      'Concealed zip fly with horn button closure'
    ],
    images: [
      '/images/products/shorts_beige_front.png',
      '/images/products/shorts_charcoal_front.png',
    ],
    colors: [
      { name: 'Warm Beige', value: '#D8CCBC', imageIndex: 0 },
      { name: 'Warm Charcoal', value: '#2A2A2B', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Pants',
    badge: 'sold-out',
    fabric: '60% Linen, 40% Organic Cotton',
    care: [
      'Machine wash cold, gentle cycle',
      'Hang dry',
      'Iron warm'
    ],
    rating: 4.5,
    reviewCount: 22,
    reviews: [],
    fit: 'Regular Fit',
    inStock: false,
    stockCount: 0,
  }
];

export const CATEGORIES = ['All', 'T-Shirts', 'Sweaters', 'Shirts', 'Pants'];
export const FIT_GUIDE_TEXT = {
  'Slim Fit': 'Designed to sit close to the body, creating a sharp, modern line. Cut with narrower shoulders, tapered waist, and fitted sleeves.',
  'Regular Fit': 'Our classic, timeless cut. Fits true to size with comfortable room through the chest, shoulders, and waist. Neither too loose nor too tight.',
  'Oversized Fit': 'Designed with a deliberately relaxed, boxy shape. Cut with dropped shoulders, wider sleeves, and a generous body width to drape structural folds.'
};
export const SIZE_CHART = {
  tops: [
    { size: 'XS', chest: '34-36"', waist: '28-30"', sleeve: '32.5"' },
    { size: 'S', chest: '36-38"', waist: '30-32"', sleeve: '33"' },
    { size: 'M', chest: '38-40"', waist: '32-34"', sleeve: '34"' },
    { size: 'L', chest: '40-42"', waist: '34-36"', sleeve: '35"' },
    { size: 'XL', chest: '42-44"', waist: '36-38"', sleeve: '35.5"' },
  ],
  pants: [
    { size: '28', waist: '28"', hip: '34"', inseam: '30"' },
    { size: '30', waist: '30"', hip: '36"', inseam: '30"' },
    { size: '32', waist: '32"', hip: '38"', inseam: '32"' },
    { size: '34', waist: '34"', hip: '40"', inseam: '32"' },
    { size: '36', waist: '36"', hip: '42"', inseam: '32"' },
  ]
};
