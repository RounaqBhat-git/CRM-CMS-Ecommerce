import { getCollection } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default function BlogPostPage({ params }) {
  const { slug } = params;
  const post = getCollection('content').find(
    (c) => c.slug === slug && c.type === 'blog' && c.status === 'published'
  );

  if (!post) notFound();

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
        <Link href="/blog" className="hover:text-blue-600 transition-colors">Blog</Link>
        <span>/</span>
        <span className="text-gray-600 truncate">{post.title}</span>
      </nav>

      <article className="bg-white border border-gray-200 rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">{post.title}</h1>
        <p className="text-sm text-gray-400 mb-8">
          {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric',
          })}
        </p>

        {/* Body rendered as plain text — no markdown library per project rules */}
        <div className="text-gray-700 leading-relaxed whitespace-pre-line text-base">
          {post.body}
        </div>
      </article>

      <div className="mt-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blog
        </Link>
      </div>
    </main>
  );
}
