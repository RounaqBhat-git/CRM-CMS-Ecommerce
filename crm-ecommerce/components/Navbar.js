'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/components/CartContext';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();

  // Don't render on admin routes — AdminLayout provides its own chrome
  if (pathname.startsWith('/admin')) return null;

  const navLink = (href, label) => (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors hover:text-blue-600 ${
        pathname === href ? 'text-blue-600' : 'text-gray-600'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left: back button + logo */}
        <div className="flex items-center gap-3">
          {pathname !== '/' && (
            <button
              onClick={() => router.back()}
              className="text-gray-500 hover:text-blue-600 transition-colors"
              aria-label="Go back"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <Link href="/" className="flex items-center gap-0">
            <Image
              src="/images/logo.png"
              alt="Peripheral Co."
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="text-xl font-bold text-blue-600 tracking-tight -ml-2">eripheral Co.</span>
          </Link>
        </div>

        {/* Center nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLink('/shop', 'Shop')}
          {navLink('/blog', 'Blog')}
          {navLink('/about', 'About')}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link href="/cart" className="relative text-gray-600 hover:text-blue-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </Link>

          {/* Account / Login */}
          <Link
            href="/account"
            className="text-gray-600 hover:text-blue-600 transition-colors"
            aria-label="Account"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>

          {/* Mobile menu links */}
          <nav className="flex md:hidden items-center gap-3">
            {navLink('/shop', 'Shop')}
            {navLink('/blog', 'Blog')}
          </nav>
        </div>
      </div>
    </header>
  );
}
