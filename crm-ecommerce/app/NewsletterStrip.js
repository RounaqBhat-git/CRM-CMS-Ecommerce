'use client';

import { useState } from 'react';

export default function NewsletterStrip() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <section className="bg-blue-600">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-white text-center sm:text-left">
          <h2 className="text-xl font-bold">Get deals &amp; new arrivals in your inbox</h2>
          <p className="text-blue-200 text-sm mt-1">No spam. Unsubscribe any time.</p>
        </div>

        {submitted ? (
          <p className="text-white font-semibold text-sm bg-blue-500 px-6 py-3 rounded-lg">
            ✓ You&apos;re on the list!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full sm:w-auto gap-2">
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 sm:w-64 px-4 py-2.5 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-white text-blue-600 font-semibold text-sm rounded-lg hover:bg-blue-50 transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
