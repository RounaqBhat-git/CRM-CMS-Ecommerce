import { getCollection } from '@/lib/db';
import ShopGrid from './ShopGrid';

export default function ShopPage() {
  const products = getCollection('products');
  return <ShopGrid products={products} />;
}
