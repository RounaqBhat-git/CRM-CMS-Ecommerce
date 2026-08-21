'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/auth/me');
      if (!res.ok) {
        router.push('/login?from=/account');
        return;
      }
      const { user } = await res.json();
      setUser(user);

      // Fetch this user's orders — server reads identity from JWT cookie, no userId param needed
      const ordRes = await fetch('/api/orders');
      if (ordRes.ok) {
        const data = await ordRes.json();
        setOrders(data);
      }
      setLoading(false);
    }
    load();
  }, [router]);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  }

  if (loading) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400">Loading your account…</p>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">

      {/* ── Header card ───────────────────────────────────────────────── */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 flex items-center gap-5">
        {/* Initials avatar */}
        <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-lg tracking-wide">{getInitials(user.name)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-gray-900 truncate">{user.name}</h1>
          <p className="text-sm text-gray-500 mt-0.5 truncate">{user.email}</p>
          <span className="inline-block mt-1.5 text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-full capitalize">
            {user.role}
          </span>
        </div>
      </div>

      {/* ── Quick links ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Link
          href="/shop"
          className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-blue-200 transition-all flex flex-col items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <p className="font-semibold text-gray-900 text-sm">Browse Shop</p>
        </Link>
        <Link
          href="/cart"
          className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-blue-200 transition-all flex flex-col items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <p className="font-semibold text-gray-900 text-sm">View Cart</p>
        </Link>
      </div>

      {/* ── Orders ────────────────────────────────────────────────────── */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Order History</h2>
        {orders.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm">No orders yet.</p>
            <Link href="/shop" className="mt-3 inline-flex items-center gap-1 text-sm text-blue-600 font-medium hover:underline">
              Start shopping
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="border border-gray-100 rounded-xl p-4 hover:border-blue-100 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-mono text-gray-400">#{o.id.slice(0, 8)}</p>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${
                        o.status === 'delivered' ? 'bg-green-50 text-green-600' :
                        o.status === 'shipped'   ? 'bg-blue-50 text-blue-600' :
                        o.status === 'cancelled' ? 'bg-red-50 text-red-600' :
                                                   'bg-amber-50 text-amber-600'
                      }`}>
                        {o.status}
                      </span>
                    </div>
                    {/* Item names */}
                    <p className="text-sm text-gray-700 font-medium truncate">
                      {o.items.map((i) => i.name).join(', ')}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {o.items.length} item{o.items.length !== 1 ? 's' : ''} · {new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <p className="font-bold text-gray-900 shrink-0">${o.total.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Sign out ──────────────────────────────────────────────────── */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-700">Signed in as</p>
          <p className="text-xs text-gray-400 mt-0.5">{user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors border border-gray-200 rounded-lg px-4 py-2 hover:border-red-200"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign out
        </button>
      </div>

    </main>
  );
}
