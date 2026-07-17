import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Heart } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Hero } from '@/components/home/Hero';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  // Get featured products
  const featuredProducts = PRODUCTS.slice(0, 3);
  const newArrivals = PRODUCTS.filter(p => p.badge === 'new' || p.badge === 'limited');
  const bestSellers = PRODUCTS.slice(1, 5); // 4 items for grid

  // Mock blog posts
  const journalPosts = [
    {
      id: 'post-1',
      date: 'June 28, 2026',
      title: 'The Weight of Cotton: Understanding GSM',
      excerpt: 'Explore why we select 450GSM organic fleece for our sweats and how fabric density shapes architectural drapes.',
      readTime: '4 min read'
    },
    {
      id: 'post-2',
      date: 'May 14, 2026',
      title: 'Architectural Lines in Modern Tailoring',
      excerpt: 'Detailing the creation of our hook-and-bar wool trousers. How structural tailoring bridges comfortable fits.',
      readTime: '6 min read'
    }
  ];

  return (
    <div className="w-full flex flex-col bg-bg-primary overflow-x-hidden">
      {/* Hero Banner Section */}
      <Hero />

      {/* Section 1: Curated Staples (Featured Products) */}
      <section className="py-24 px-6 sm:px-12 container-wide font-sans">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-border-muted pb-6 mb-12">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              01 / The Curated Staples
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-text-primary tracking-tight mt-1">
              Core Essentials
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-1 text-xs uppercase tracking-widest font-medium text-text-secondary hover:text-text-primary mt-4 sm:mt-0 transition-colors"
          >
            Explore All Products
            <ArrowRight className="h-3 w-3 -translate-x-1 group-hover:translate-x-0 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 2: Editorial Campaign (Manifesto) */}
      <section className="py-20 bg-bg-card border-y border-border-muted w-full px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image */}
          <div className="lg:col-span-7 aspect-[16/10] relative bg-[#ECEAE6] overflow-hidden border border-border-muted">
            <Image
              src="/images/editorial_campaign.png"
              alt="NOVAIRE Editorial Campaign"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover scale-100"
              unoptimized
            />
          </div>

          {/* Text Manifesto */}
          <div className="lg:col-span-5 flex flex-col items-start lg:pl-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary mb-3">
              Brand Manifesto
            </span>
            <h3 className="text-3xl font-light text-text-primary tracking-tight leading-snug mb-6 text-balance">
              A study in quiet confidence and architectural weight.
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              At NOVAIRE, we reject superficial details. We build garments that speak through weight, silhouette, and tactile presence. Every seam is engineered to emphasize structural lines, using organic cotton and premium wool heavy enough to hold a clean drape.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mb-8">
              We design for those who value breathing room. Minimalist aesthetics, spacious lines, and timeless endurance. No branding, no compromise.
            </p>
            <Link href="/about">
              <Button variant="outline" className="font-sans">
                Read Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: New Arrivals (Horizontal Sliding Row) */}
      <section className="py-24 px-6 sm:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full flex flex-col mb-12">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            02 / Fresh Cut Silhouettes
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-text-primary tracking-tight mt-1">
            New Arrivals
          </h2>
        </div>

        {/* Scrollable list frame */}
        <div className="w-full overflow-x-auto scrollbar-none pb-4 -mx-6 px-6 sm:-mx-12 sm:px-12">
          <div className="flex gap-8 w-max">
            {newArrivals.map((product) => (
              <div key={product.id} className="w-[280px] sm:w-[320px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: The Material Study (Materials & Craftsmanship) */}
      <section className="py-24 px-6 sm:px-12 bg-bg-card border-y border-border-muted w-full font-sans">
        <div className="max-w-7xl mx-auto flex flex-col mb-16 text-center items-center">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            03 / Tactile Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-text-primary tracking-tight mt-1 mb-4">
            The Material Study
          </h2>
          <div className="h-[1px] w-12 bg-text-primary" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Item 1: Cotton Fleece */}
          <div className="flex flex-col group">
            <div className="aspect-[16/10] relative bg-[#ECEAE6] border border-border-muted overflow-hidden mb-6">
              <Image
                src="/images/fabric_cotton.png"
                alt="450GSM Combed Fleece weave detail"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>
            <h3 className="text-sm font-mono uppercase tracking-widest text-text-primary mb-2">
              450GSM Organic Cotton Fleece
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Our sweat garments are crafted from double-combed long-staple organic cotton. This creates an extremely dense fleece weave that resists shrinking and pilling, providing a substantial weight that retains structural drapes after years of wear.
            </p>
          </div>

          {/* Item 2: Packaging */}
          <div className="flex flex-col group">
            <div className="aspect-[16/10] relative bg-[#ECEAE6] border border-border-muted overflow-hidden mb-6">
              <Image
                src="/images/packaging_box.png"
                alt="Minimalist matte black apparel packaging box"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>
            <h3 className="text-sm font-mono uppercase tracking-widest text-text-primary mb-2">
              Architectural Packaging
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Every order arrives in our signature recyclable unboxing box. Built from rigid matte black board and debossed with a subtle brand stamp. Clean lines, zero plastic tapes, and zero waste—an extension of our architectural design philosophy.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Best Sellers (Grid) */}
      <section className="py-24 px-6 sm:px-12 container-wide font-sans">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-border-muted pb-6 mb-12">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              04 / Core Favorites
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-text-primary tracking-tight mt-1">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-1 text-xs uppercase tracking-widest font-medium text-text-secondary hover:text-text-primary mt-4 sm:mt-0 transition-colors"
          >
            Shop Core Collection
            <ArrowRight className="h-3 w-3 -translate-x-1 group-hover:translate-x-0 transition-transform" />
          </Link>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 6: Customer Reviews */}
      <section className="py-24 bg-bg-card border-t border-border-muted w-full px-6 sm:px-12 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col mb-16">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            05 / Verified Feedback
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-text-primary tracking-tight mt-1">
            Customer Reviews
          </h2>
        </div>

        {/* Review Cards List */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-border-muted p-8 flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex gap-1 mb-4 text-text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current stroke-none" />
                ))}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed italic mb-6">
                "The hoodie is incredible. The organic cotton fleece is heavy, warm, and holds its shape beautifully. Worth every penny."
              </p>
            </div>
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-text-secondary">
              <span>Alexander V.</span>
              <span>Verified Buyer</span>
            </div>
          </div>

          <div className="border border-border-muted p-8 flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex gap-1 mb-4 text-text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current stroke-none" />
                ))}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed italic mb-6">
                "Best structured tees on the market. The dense neck ribbing doesn't stretch out and the boxy drop shoulder silhouette sits perfectly."
              </p>
            </div>
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-text-secondary">
              <span>Marcus L.</span>
              <span>Verified Buyer</span>
            </div>
          </div>

          <div className="border border-border-muted p-8 flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex gap-1 mb-4 text-text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current stroke-none" />
                ))}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed italic mb-6">
                "Beautiful tailoring on the wool pants. Concealed waistband hook gives a clean modern finish. Looks extremely premium."
              </p>
            </div>
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-text-secondary">
              <span>Julian P.</span>
              <span>Verified Buyer</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Staggered Instagram/Journal Visual Feed */}
      <section className="py-24 px-6 sm:px-12 max-w-7xl mx-auto w-full font-sans">
        <div className="flex flex-col mb-12">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            06 / Architectural Studies
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-text-primary tracking-tight mt-1">
            Studio Journal
          </h2>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="aspect-[4/5] relative bg-bg-card border border-border-muted overflow-hidden">
            <Image
              src="/images/lifestyle_walking.png"
              alt="Model walking concrete structure"
              fill
              sizes="33vw"
              className="object-cover hover:scale-102 transition-transform duration-500"
              unoptimized
            />
          </div>
          <div className="aspect-[4/5] relative bg-bg-card border border-border-muted overflow-hidden sm:translate-y-8">
            <Image
              src="/images/hero_model.png"
              alt="Model layering details"
              fill
              sizes="33vw"
              className="object-cover hover:scale-102 transition-transform duration-500"
              unoptimized
            />
          </div>
          <div className="aspect-[4/5] relative bg-bg-card border border-border-muted overflow-hidden sm:col-span-2 md:col-span-1">
            <Image
              src="/images/editorial_campaign.png"
              alt="Studio styling editorial"
              fill
              sizes="33vw"
              className="object-cover hover:scale-102 transition-transform duration-500"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* Section 8: Blog / Journal */}
      <section className="py-24 px-6 sm:px-12 bg-bg-card border-t border-border-muted w-full font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              07 / Editorial Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-text-primary tracking-tight mt-1 mb-4">
              The Journal
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed max-w-xs">
              A deeper look into our design methodologies, raw material studies, and structural silhouette campaigns.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-12">
            {journalPosts.map((post) => (
              <article key={post.id} className="border-b border-border-muted pb-8 last:border-0 last:pb-0 flex flex-col items-start">
                <div className="flex items-center gap-4 text-[10px] font-mono uppercase text-text-secondary mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-lg font-medium text-text-primary hover:underline mb-2 cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4 max-w-2xl">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  className="text-xs uppercase font-semibold tracking-wider hover:text-text-secondary transition-colors cursor-pointer"
                >
                  Read Article
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
