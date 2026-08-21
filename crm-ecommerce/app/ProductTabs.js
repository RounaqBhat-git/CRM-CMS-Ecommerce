'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useCart } from '@/components/CartContext';

function ProductImage({ src, alt }) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={400}
        height={160}
        className="w-full h-full object-contain p-4"
      />
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );
}

function StarRating({ rating, reviewCount }) {
  return (
    <div className="flex items-center gap-1 mt-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <svg key={star} className="w-3.5 h-3.5" viewBox="0 0 20 20">
            {half ? (
              <>
                <defs>
                  <linearGradient id={`tab-h${star}`}>
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#d1d5db" />
                  </linearGradient>
                </defs>
                <path fill={`url(#tab-h${star})`} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </>
            ) : (
              <path fill={filled ? '#f59e0b' : '#d1d5db'} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            )}
          </svg>
        );
      })}
      <span className="text-xs text-gray-400 ml-0.5">({reviewCount})</span>
    </div>
  );
}

function ProductCard({ p }) {
  const { addItem, items, updateQuantity, removeItem } = useCart();
  const cartItem = items.find((i) => i.id === p.id);
  const qty = cartItem ? cartItem.quantity : 0;

  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md hover:border-blue-200 transition-all flex flex-col">
      <Link href={`/shop/${p.slug}`}>
        <div className="w-full h-44 bg-white flex items-center justify-center overflow-hidden border-b border-gray-100">
          <ProductImage src={p.image} alt={p.name} />
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link href={`/shop/${p.slug}`}>
          <h3 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors line-clamp-2">
            {p.name}
          </h3>
        </Link>
        {p.rating != null && (
          <StarRating rating={p.rating} reviewCount={p.reviewCount ?? 0} />
        )}
        <div className="mt-auto pt-3 flex items-center justify-between">
          <p className="text-lg font-bold text-blue-600">${p.price.toFixed(2)}</p>
          {qty === 0 ? (
            <button
              onClick={() => addItem(p)}
              className="w-9 h-9 flex items-center justify-center border border-gray-200 rounded-lg text-gray-500 hover:border-blue-600 hover:text-blue-600 transition-colors"
              aria-label="Add to cart"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          ) : (
            <div className="flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => qty === 1 ? removeItem(p.id) : updateQuantity(p.id, qty - 1)}
                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors text-base font-medium"
                aria-label="Decrease quantity"
              >−</button>
              <span className="w-6 text-center text-sm font-semibold text-gray-900">{qty}</span>
              <button
                onClick={() => updateQuantity(p.id, qty + 1)}
                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors text-base font-medium"
                aria-label="Increase quantity"
              >+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const TABS = ['Featured', 'Best Sellers', 'New Arrivals'];

export default function ProductTabs({ featured, bestSellers, newArrivals }) {
  const [active, setActive] = useState('Featured');

  const sets = { Featured: featured, 'Best Sellers': bestSellers, 'New Arrivals': newArrivals };
  const current = sets[active] || [];

  return (
    <div>
      {/* Tab bar */}
      <div className="flex items-center gap-1 border-b border-gray-200 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-5 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${
              active === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {current.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
