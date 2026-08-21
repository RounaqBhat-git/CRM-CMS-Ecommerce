'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/CartContext';

function ProductImage({ src, alt }) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={400}
        height={192}
        className="w-full h-full object-contain p-4"
      />
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );
}

export default function ShopGrid({ products }) {
  const { addItem, totalItems } = useCart();

  if (products.length === 0) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">No products available yet.</p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shop</h1>
        <span className="text-sm text-gray-500">{products.length} product{products.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md hover:border-blue-200 transition-all flex flex-col"
          >
            {/* Product image */}
            <Link href={`/shop/${p.slug}`}>
              <div className="w-full h-48 bg-white flex items-center justify-center overflow-hidden">
                <ProductImage src={p.image} alt={p.name} />
              </div>
            </Link>

            {/* Info */}
            <div className="p-5 flex flex-col flex-1">
              <Link href={`/shop/${p.slug}`} className="hover:text-blue-600 transition-colors">
                <h2 className="font-semibold text-gray-900 text-lg">{p.name}</h2>
              </Link>
              <p className="text-sm text-gray-500 mt-1 flex-1 line-clamp-2">{p.description}</p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">${p.price.toFixed(2)}</span>
                {p.stock != null && p.stock <= 0 ? (
                  <span className="text-sm text-red-500 font-medium">Out of stock</span>
                ) : (
                  <button
                    onClick={() => addItem(p)}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
                  >
                    Add to Cart
                  </button>
                )}
              </div>

              {p.stock != null && p.stock > 0 && p.stock <= 5 && (
                <p className="text-xs text-orange-500 mt-2 font-medium">Only {p.stock} left in stock</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
