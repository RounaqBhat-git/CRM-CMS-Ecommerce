'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const OFFERS = [
  {
    text: 'Summer Sale — 15% off all keyboards & mice this week.',
    cta: 'Shop the deal',
    href: '/shop',
  },
  {
    text: 'Free shipping on all orders over $50 — no code needed.',
    cta: 'Browse products',
    href: '/shop',
  },
  {
    text: 'New arrivals just dropped — headphones, stands & more.',
    cta: 'See new arrivals',
    href: '/shop',
  },
];

export default function AnnouncementBar() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState('up'); // 'up' slides next in from bottom

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection('up');
      setAnimating(true);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % OFFERS.length);
        setAnimating(false);
      }, 320);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  function goTo(idx) {
    if (idx === current) return;
    setDirection(idx > current ? 'up' : 'down');
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 320);
  }

  const offer = OFFERS[current];

  return (
    <div className="bg-blue-600 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">

        {/* Prev arrow */}
        <button
          onClick={() => goTo((current - 1 + OFFERS.length) % OFFERS.length)}
          className="shrink-0 opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Previous offer"
        >
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 3L6 8l4 5" />
          </svg>
        </button>

        {/* Animated text */}
        <div className="flex-1 overflow-hidden h-5 flex items-center justify-center">
          <p
            key={current}
            className="text-xs font-medium tracking-wide text-center whitespace-nowrap flex items-center gap-2"
            style={{
              animation: animating
                ? direction === 'up'
                  ? 'slideOutUp 0.32s ease forwards'
                  : 'slideOutDown 0.32s ease forwards'
                : 'slideInUp 0.32s ease forwards',
            }}
          >
            {offer.text}&nbsp;
            <Link
              href={offer.href}
              className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-blue-100 transition-colors font-semibold"
            >
              {offer.cta}
              <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </p>
        </div>

        {/* Next arrow */}
        <button
          onClick={() => goTo((current + 1) % OFFERS.length)}
          className="shrink-0 opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Next offer"
        >
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3l4 5-4 5" />
          </svg>
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-1.5 shrink-0">
          {OFFERS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Offer ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideOutUp {
          from { opacity: 1; transform: translateY(0); }
          to   { opacity: 0; transform: translateY(-8px); }
        }
        @keyframes slideOutDown {
          from { opacity: 1; transform: translateY(0); }
          to   { opacity: 0; transform: translateY(8px); }
        }
      `}</style>
    </div>
  );
}
