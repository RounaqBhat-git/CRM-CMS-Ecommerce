'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/CartContext';

const FREE_SHIPPING_THRESHOLD = 50;

function ProductThumb({ src, alt }) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={64}
        height={64}
        className="w-full h-full object-contain p-1"
      />
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );
}

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, clearCart, totalPrice, totalItems, hydrated } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState('');
  const [removingId, setRemovingId] = useState(null);
  // Map of slug -> image URL fetched from the products API (fixes items in
  // localStorage that were saved before the image field was added)
  const [imageMap, setImageMap] = useState({});

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => {
        const products = Array.isArray(data) ? data : (data.products ?? []);
        const map = {};
        products.forEach((p) => { if (p.slug && p.image) map[p.slug] = p.image; });
        setImageMap(map);
      })
      .catch(() => {});
  }, []);

  // Resolve image: prefer the stored field, fall back to the fetched map
  function getImage(item) {
    return item.image || imageMap[item.slug] || null;
  }

  if (!hydrated) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400">Loading cart…</p>
      </main>
    );
  }

  async function handleCheckout() {
    setError('');
    setCheckingOut(true);

    const meRes = await fetch('/api/auth/me');
    if (!meRes.ok) {
      setCheckingOut(false);
      router.push('/login?from=/cart');
      return;
    }

    const { user } = await meRes.json();

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: user.id,
        customerEmail: user.email,
        items: items.map((i) => ({
          productId: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
        total: totalPrice,
      }),
    });

    setCheckingOut(false);

    if (res.ok) {
      clearCart();
      router.push('/account');
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error ?? 'Checkout failed. Please try again.');
    }
  }

  function handleRemove(id) {
    setRemovingId(id);
    setTimeout(() => {
      removeItem(id);
      setRemovingId(null);
    }, 280);
  }

  // Free shipping progress
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);
  const progress = Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingQualified = totalPrice >= FREE_SHIPPING_THRESHOLD;

  if (items.length === 0) {
    return (
      <main className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-gray-200 rounded-2xl p-12">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
          <p className="text-gray-500 text-sm mb-6">Add some products to get started.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Shop
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">

      {/* Heading with item count */}
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Your Cart
        <span className="ml-3 text-lg font-medium text-gray-400">({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">

        {/* ── Left: Cart items ─────────────────────────────────────────── */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

          {/* Column headers */}
          <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-gray-100 bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            <span className="w-16">Item</span>
            <span>Product</span>
            <span className="text-center w-28">Quantity</span>
            <span className="text-right w-20">Price</span>
            <span className="w-6" />
          </div>

          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`flex sm:grid sm:grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-5 py-4 transition-all duration-280 ${
                idx !== items.length - 1 ? 'border-b border-gray-100' : ''
              } ${removingId === item.id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
            >
              {/* Product image */}
              <Link href={`/shop/${item.slug}`} className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden hover:border-blue-200 transition-colors">
                <ProductThumb src={getImage(item)} alt={item.name} />
              </Link>

              {/* Name + unit price */}
              <div className="flex-1 min-w-0">
                <Link href={`/shop/${item.slug}`} className="font-semibold text-gray-900 hover:text-blue-600 transition-colors truncate block">
                  {item.name}
                </Link>
                <p className="text-sm text-gray-400 mt-0.5">${item.price.toFixed(2)} each</p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg overflow-hidden w-28 justify-center">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-blue-600 transition-colors font-bold text-base"
                  aria-label="Decrease quantity"
                >−</button>
                <span className="w-6 text-center text-sm font-semibold text-gray-900">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-blue-600 transition-colors font-bold text-base"
                  aria-label="Increase quantity"
                >+</button>
              </div>

              {/* Line total */}
              <p className="w-20 text-right font-bold text-gray-900 tabular-nums">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              {/* Remove */}
              <button
                onClick={() => handleRemove(item.id)}
                className="w-6 flex items-center justify-center text-gray-300 hover:text-red-500 transition-colors"
                aria-label="Remove item"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* ── Right: Order summary (sticky) ────────────────────────────── */}
        <div className="lg:sticky lg:top-24 flex flex-col gap-4">

          {/* Free shipping bar */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                {shippingQualified ? '🎉 You qualify for free shipping!' : `$${remaining.toFixed(2)} away from free shipping`}
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${shippingQualified ? 'bg-green-500' : 'bg-blue-500'}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            {!shippingQualified && (
              <p className="text-xs text-gray-400 mt-1.5">Free shipping on orders over ${FREE_SHIPPING_THRESHOLD}</p>
            )}
          </div>

          {/* Summary panel */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Order Summary</h2>

            <div className="space-y-2.5 text-sm mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                <span className="font-medium text-gray-900 tabular-nums">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={shippingQualified ? 'text-green-600 font-medium' : 'text-gray-900 font-medium'}>
                  {shippingQualified ? 'Free' : `$${(FREE_SHIPPING_THRESHOLD - totalPrice).toFixed(2)} to unlock`}
                </span>
              </div>
              <div className="flex justify-between text-gray-400 text-xs">
                <span>Taxes</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <span className="text-base font-bold text-gray-900">Total</span>
              <span className="text-lg font-extrabold text-blue-600 tabular-nums">${totalPrice.toFixed(2)}</span>
            </div>

            {error && (
              <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              onClick={handleCheckout}
              disabled={checkingOut}
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-base"
            >
              {checkingOut ? 'Placing order…' : 'Checkout'}
            </button>

            <Link
              href="/shop"
              className="mt-3 w-full py-2.5 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm text-center flex items-center justify-center gap-1.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3L6 8l4 5"/></svg>
              Continue Shopping
            </Link>

            {/* Trust badges */}
            <div className="mt-5 pt-5 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
              {[
                {
                  icon: <svg className="w-4 h-4 mx-auto mb-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
                  label: 'Secure Checkout',
                },
                {
                  icon: <svg className="w-4 h-4 mx-auto mb-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                  label: '30-Day Returns',
                },
                {
                  icon: <svg className="w-4 h-4 mx-auto mb-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                  label: '2-Year Warranty',
                },
              ].map(({ icon, label }) => (
                <div key={label}>
                  {icon}
                  <p className="text-[10px] text-gray-400 leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
