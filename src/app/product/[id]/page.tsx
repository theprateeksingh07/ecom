import { PRODUCTS } from '@/data/products';
import { ProductClientPage } from '@/components/product/ProductClientPage';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({
    id: p.slug,
  }));
}

export default async function ProductPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = PRODUCTS.find((p) => p.slug === resolvedParams.id);

  if (!product) {
    notFound();
  }

  return <ProductClientPage product={product} />;
}
