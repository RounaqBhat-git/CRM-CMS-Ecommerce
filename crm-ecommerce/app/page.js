import Link from 'next/link';
import Image from 'next/image';
import { getCollection } from '@/lib/db';
import FeaturedProducts from '@/app/FeaturedProducts';
import NewsletterStrip from '@/app/NewsletterStrip';
import ProductTabs from '@/app/ProductTabs';
import AnnouncementBar from '@/app/AnnouncementBar';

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

export default function HomePage() {
  const allProducts = getCollection('products');
  const products = allProducts.slice(0, 4);

  // Tab sets — best sellers by reviewCount, new arrivals by createdAt
  const bestSellers = [...allProducts].sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0)).slice(0, 4);
  const newArrivals = [...allProducts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);

  const allPosts = getCollection('content').filter((c) => c.type === 'blog' && c.status === 'published');
  const posts = allPosts.slice(0, 2);
  const featuredPost = allPosts[0] ?? null;

  return (
    <div className="bg-white">

      {/* ── 6. Announcement Bar ──────────────────────────────────────────── */}
      <AnnouncementBar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="border-b border-gray-100 overflow-hidden">
        <div className="flex h-[460px]">

          {/* Left — white, text centred vertically with left padding */}
          <div className="w-1/2 bg-white flex flex-col justify-center gap-5 pl-20 pr-10">
            <span className="inline-block self-start border border-blue-300 text-blue-600 text-[11px] font-medium px-3 py-0.5 rounded-full tracking-widest uppercase">
              New Arrivals Every Week
            </span>
            <h1 className="text-[2.75rem] font-extrabold text-gray-900 leading-tight">
              Premium Tech Accessories,<br />Delivered Fast.
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Headphones, keyboards, hubs and more — carefully selected for people<br />who care about their setup.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/shop"
                className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Shop Now
              </Link>
              <Link
                href="/blog"
                className="px-6 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                Read the Blog
              </Link>
            </div>
          </div>

          {/* Right — blue-gray, image fills and anchors to bottom */}
          <div className="w-1/2 relative bg-[#e8edf5]">
            <Image
              src="/images/hero.png"
              alt="Premium tech accessories — keyboard, headphones, mouse and hub"
              fill
              className="object-cover object-bottom"
              priority
            />
          </div>

        </div>
      </section>

      {/* ── Trust bar ────────────────────────────────────────────────── */}
      <section className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-200">
            <div className="flex items-center justify-center gap-2.5 px-4 py-1">
              <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zM1 3h11v13H1V3zm11 2h3l3 4v5h-6V5z" />
              </svg>
              <span className="text-sm text-gray-600 font-medium">Free Shipping over $50</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 px-4 py-1">
              <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-gray-600 font-medium">30-Day Returns</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 px-4 py-1">
              <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm text-gray-600 font-medium">2-Year Warranty</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 px-4 py-1">
              <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-sm text-gray-600 font-medium">Secure Checkout</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Social Proof Stats ─────────────────────────────────────── */}
      <section className="border-b border-gray-100 bg-[#f7f9ff]">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '12,000+', label: 'Happy Customers' },
              { value: '4.8★', label: 'Average Rating' },
              { value: '500+', label: 'Products' },
              { value: '< 48h', label: 'Average Dispatch' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl font-extrabold text-blue-600">{value}</p>
                <p className="text-sm text-gray-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 1. Categories ────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: 'Headphones',
              href: '/shop?category=headphones',
              icon: (
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6.5a3 3 0 016 0V19M3 14a2 2 0 012-2h2a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3zm12 0a2 2 0 012-2h2a2 2 0 012 2v3a2 2 0 01-2 2h-2a2 2 0 01-2-2v-3z" />
                </svg>
              ),
            },
            {
              label: 'Keyboards',
              href: '/shop?category=keyboards',
              icon: (
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4h.01M8 4h.01M16 4h.01M4 8h16M4 12h16M4 16h16M8 20h.01M12 20h.01M16 20h.01M3 4a1 1 0 011-1h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                </svg>
              ),
            },
            {
              label: 'Mice',
              href: '/shop?category=mice',
              icon: (
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3C9.239 3 7 5.239 7 8v8c0 2.761 2.239 5 5 5s5-2.239 5-5V8c0-2.761-2.239-5-5-5zm0 0v5m0 0h.01" />
                </svg>
              ),
            },
            {
              label: 'Hubs & Stands',
              href: '/shop?category=hubs',
              icon: (
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              ),
            },
          ].map(({ label, href, icon }) => (
            <Link
              key={label}
              href={href}
              className="group flex flex-col items-center gap-3 border border-gray-200 rounded-xl py-7 px-4 hover:border-blue-300 hover:bg-blue-50 transition-all"
            >
              {icon}
              <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 5. Product Tabs ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-4 pb-12">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Our Products</h2>
          <Link href="/shop" className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline">
            View all
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </Link>
        </div>
        <ProductTabs featured={products} bestSellers={bestSellers} newArrivals={newArrivals} />
      </section>

      {/* ── 2. Why Choose Us ─────────────────────────────────────────── */}
      <section className="border-t border-gray-100 bg-[#f7f9ff]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Why Peripheral Co.?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ),
                title: 'Expert Curation',
                desc: 'Every product is hand-picked by our team. We only carry gear we\'d use ourselves — no filler, no compromises.',
              },
              {
                icon: (
                  <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: 'Fast Dispatch',
                desc: 'Orders placed before 2 PM ship the same day. Most UK customers receive their gear within 24–48 hours.',
              },
              {
                icon: (
                  <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                ),
                title: 'Real Reviews',
                desc: 'All ratings come from verified purchasers. We never fake reviews — honest feedback helps everyone buy smarter.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center gap-4 bg-white border border-gray-200 rounded-xl p-8">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-50">
                  {icon}
                </div>
                <h3 className="text-base font-bold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Newsletter ────────────────────────────────────────────── */}
      <NewsletterStrip />

      {/* ── 7. Testimonials ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">What Our Customers Say</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              name: 'Sarah M.',
              role: 'Designer',
              rating: 5,
              quote: 'The mechanical keyboard completely transformed my workflow. Best purchase I\'ve made for my desk setup — worth every penny.',
            },
            {
              name: 'James K.',
              role: 'Software Engineer',
              rating: 5,
              quote: 'Ordered on Tuesday, arrived Wednesday morning. The USB-C hub is rock solid — powers my laptop and drives two monitors without a hitch.',
            },
            {
              name: 'Priya T.',
              role: 'Content Creator',
              rating: 5,
              quote: 'The wireless headphones are outstanding for the price. Noise cancellation is genuinely impressive and the 30-hour battery is no exaggeration.',
            },
          ].map(({ name, rating, quote }) => (
            <div key={name} className="border border-gray-200 rounded-xl p-6 flex flex-col gap-4 bg-white hover:border-blue-200 hover:shadow-sm transition-all">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-gray-900">{name}</p>
                <div className="flex gap-1">
                  {Array.from({ length: rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 8. Featured Blog Post ────────────────────────────────────── */}
      {featuredPost && (
        <section className="border-t border-gray-100 bg-[#f7f9ff]">
          <div className="max-w-6xl mx-auto px-6 py-14">
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">From The Blog</h2>
              <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline">
                View all posts
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
              </Link>
            </div>
            <Link href={`/blog/${featuredPost.slug}`} className="group block bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid grid-cols-1 sm:grid-cols-5">
                {/* Blog image panel */}
                <div className="sm:col-span-2 relative min-h-[220px] overflow-hidden">
                  <Image
                    src="/images/blog.png"
                    alt="From the blog"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Content */}
                <div className="sm:col-span-3 flex flex-col justify-center p-8 gap-4">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    {featuredPost.category || 'Blog'}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {featuredPost.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400 mt-2">
                    <span>
                      {new Date(featuredPost.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span>•</span>
                    <span>{featuredPost.readTime || 4} min read</span>
                    <svg className="w-4 h-4 text-blue-600 ml-1 group-hover:translate-x-1 transition-transform" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
                  </div>
                </div>
              </div>
            </Link>

            {/* Remaining posts strip */}
            {posts.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 mt-8 border border-gray-200 rounded-xl bg-white overflow-hidden">
                {posts.slice(1).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col gap-3 px-8 py-6 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{post.category || 'Blog'}</span>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">{post.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed flex-1">{post.excerpt}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      <span>•</span>
                      <span>{post.readTime || 4} min read</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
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
          <div className="flex gap-6">
            <Link href="/shop" className="hover:text-gray-600 transition-colors">Shop</Link>
            <Link href="/blog" className="hover:text-gray-600 transition-colors">Blog</Link>
            <Link href="/about" className="hover:text-gray-600 transition-colors">About</Link>
          </div>
          <span>© {new Date().getFullYear()} Peripheral Co.</span>
        </div>
      </footer>

    </div>
  );
}
