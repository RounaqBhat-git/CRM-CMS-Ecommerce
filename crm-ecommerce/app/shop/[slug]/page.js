import { getCollection } from '@/lib/db';
import { notFound } from 'next/navigation';
import ProductDetail from './ProductDetail';

export default function ProductPage({ params }) {
  const { slug } = params;
  const product = getCollection('products').find((p) => p.slug === slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
