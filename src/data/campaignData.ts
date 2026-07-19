export interface Campaign {
  id: string;
  slug: string;
  title: string;
  season: string;
  collection: string;
  tagline: string;
  description: string;
  status: 'active' | 'archived';
  heroImage: string;
  galleryImages: string[];
  featuredProductSlugs: string[];
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    slug: 'autumn-winter-heavyweight',
    title: 'Architectural Silence',
    season: 'Autumn / Winter',
    collection: 'Monochrome Outerwear',
    tagline: 'Heavyweight loopback fleeces & wool trousers engineered for thermal balance.',
    description: 'Designed around shadow lines and zero extra color. Autumn/Winter explores high-density cotton weaving and cold-weather layering without physical bulk.',
    status: 'active',
    heroImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200',
    galleryImages: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800',
    ],
    featuredProductSlugs: ['heavyweight-fleece-hoodie', 'tailored-wool-pants'],
  },
  {
    id: 'c2',
    slug: 'summer-organic-denim',
    title: 'Structure & Breathability',
    season: 'Spring / Summer',
    collection: 'Okayama Selvedge Series',
    tagline: 'Low-tension Japanese denim and lightweight organic slub tees.',
    description: 'A study in natural textures. Summer explores unwashed raw selvedge denim, organic cotton mesh, and understated tailoring for humid climates.',
    status: 'active',
    heroImage: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1200',
    galleryImages: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800',
    ],
    featuredProductSlugs: ['structured-japanese-denim-overshirt', 'premium-heavyweight-tee'],
  },
];
