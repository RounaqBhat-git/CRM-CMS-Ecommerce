'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/CartContext';

export default function ProductDetail({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const outOfStock = product.stock != null && product.stock <= 0;

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
        <Link href="/shop" className="hover:text-blue-600 transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-gray-600">{product.name}</span>
      </nav>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Image */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-8 min-h-64">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              className="w-full h-auto max-h-80 object-contain drop-shadow-sm"
            />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          )}
        </div>

        {/* Details */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>
            <p className="text-3xl font-extrabold text-blue-600 mb-6">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>

            {/* Stock indicator */}
            <div className="mt-6">
              {outOfStock ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500">
                  <span className="h-2 w-2 rounded-full bg-red-500 inline-block" />
                  Out of stock
                </span>
              ) : product.stock != null && product.stock <= 5 ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-500">
                  <span className="h-2 w-2 rounded-full bg-orange-500 inline-block" />
                  Only {product.stock} left
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-500 inline-block" />
                  In stock
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              disabled={outOfStock}
              className={`w-full py-3 rounded-lg font-semibold text-base transition-all active:scale-95 ${
                outOfStock
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : added
                  ? 'bg-green-500 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {outOfStock ? 'Out of Stock' : added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
            <Link
              href="/cart"
              className="w-full py-3 text-center border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
