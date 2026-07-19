export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  series: 'Craftsmanship' | 'Materials' | 'Design Notes' | 'Behind the Collection' | 'Atelier Journal';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readingTimeMinutes: number;
  heroImage: string;
  excerpt: string;
  content: string[];
  taggedProductSlugs: string[];
}

export const JOURNAL_SERIES = [
  'All Series',
  'Craftsmanship',
  'Materials',
  'Design Notes',
  'Behind the Collection',
  'Atelier Journal',
] as const;

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'j1',
    slug: 'architecture-of-480gsm-cotton',
    title: 'The Architecture of Heavyweight 480gsm Cotton',
    subtitle: 'An exploration into tension, drape, and structural permanence in minimal fleece tailoring.',
    series: 'Materials',
    author: {
      name: 'Alexander Vance',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300',
    },
    publishedAt: 'July 14, 2026',
    readingTimeMinutes: 5,
    heroImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200',
    excerpt: 'True luxury relies on structural gravity. When fabric achieves sufficient density, garment lines maintain their shape independently of body movement.',
    content: [
      'In traditional athletic wear, fleece is treated as a disposable layer designed for utility. At NOVAIRE Atelier, we approach 480gsm organic French terry cotton with the rigor of architectural masonry.',
      'By selecting long-staple organic fibers spun tightly into dense loopbacks, we achieve a fabric weight that resists sag, retains crisp shoulder drops, and drapes with undeniable authority.',
      'The result is a silhouette that looks tailored even in relaxed shapes—a testament to tension and structural permanence.',
    ],
    taggedProductSlugs: ['heavyweight-fleece-hoodie', 'premium-heavyweight-tee'],
  },
  {
    id: 'j2',
    slug: 'japanese-selvedge-denim-weaving',
    title: 'Mastering the Shuttle Loom: Okayama Selvedge',
    subtitle: 'Why slow-speed vintage weaving produces raw denim with unmatchable character.',
    series: 'Craftsmanship',
    author: {
      name: 'Kenji Takahashi',
      role: 'Master Weaver & Textile Researcher',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300',
    },
    publishedAt: 'June 28, 2026',
    readingTimeMinutes: 7,
    heroImage: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1200',
    excerpt: 'Modern projectile looms run at 1,000 RPM. Vintage Toyoda shuttle looms hum along at 130 RPM. That difference produces soul.',
    content: [
      'On a modern industrial loom, yarn is fed under tight uniform tension, removing any natural variation in fiber thickness. The resulting fabric is smooth, flat, and sterile.',
      'Our selvedge denim is woven in Kurashiki, Okayama on vintage shuttle looms restored from the 1950s. The low tension allows the cotton threads to breathe and chatter as they interlock.',
      'This creates subtle surface slubbing—irregularities that age gracefully into high-contrast fade lines after months of wear.',
    ],
    taggedProductSlugs: ['structured-japanese-denim-overshirt'],
  },
  {
    id: 'j3',
    slug: 'monochrome-tailoring-notes',
    title: 'Design Notes: The Geometry of Monochrome Tailoring',
    subtitle: 'Eliminating excess color to focus purely on shadow, texture, and silhouette proportion.',
    series: 'Design Notes',
    author: {
      name: 'Elena Rostova',
      role: 'Head of Pattern Making',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300',
    },
    publishedAt: 'June 10, 2026',
    readingTimeMinutes: 4,
    heroImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200',
    excerpt: 'When color is stripped away, every stitch, seam angle, and button placement must earn its presence.',
    content: [
      'Working strictly in monochromatic palettes forces an obsession with proportion and shadow dynamics. In our Obsidian Black and Raw Alabaster editions, light catches texture rather than pigment.',
      'By adjusting sleeve pitch by 2 degrees and widening trouser cuffs by 1.5 centimeters, we establish a stance that is calm, confident, and timeless.',
    ],
    taggedProductSlugs: ['tailored-wool-pants'],
  },
];
