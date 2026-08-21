'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminLayout from '@/components/AdminLayout';

export default function EditContentPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({ title: '', type: 'blog', body: '', status: 'draft' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch(`/api/content/${id}`)
      .then((r) => r.json())
      .then((data) => setForm({
        title: data.title ?? '',
        type: data.type ?? 'blog',
        body: data.body ?? '',
        status: data.status ?? 'draft',
      }));
  }, [id]);

  function set(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function generateContent() {
    if (!form.title) { setError('Title is required for AI generation.'); return; }
    setError('');
    setAiLoading(true);
    const res = await fetch('/api/ai/generate-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: form.title, outline: form.body }),
    });
    setAiLoading(false);
    if (res.ok) {
      const data = await res.json();
      set('body', data.content);
    } else {
      const data = await res.json();
      setError(data.error ?? 'AI generation failed.');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await fetch(`/api/content/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (res.ok) {
      router.push('/admin/content');
    } else {
      const data = await res.json();
      setError(data.error ?? 'Failed to update.');
    }
  }

  async function togglePublish() {
    const newStatus = form.status === 'published' ? 'draft' : 'published';
    const res = await fetch(`/api/content/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, status: newStatus }),
    });
    if (res.ok) {
      set('status', newStatus);
    }
  }

  async function handleDelete() {
    if (!confirm('Delete this content? This cannot be undone.')) return;
    setDeleting(true);
    await fetch(`/api/content/${id}`, { method: 'DELETE' });
    router.push('/admin/content');
  }

  return (
    <AdminLayout>
      <div className="p-8 max-w-3xl">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => router.back()} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Edit Content</h1>
          {/* Publish toggle badge */}
          <button onClick={togglePublish}
            className={`ml-auto text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
              form.status === 'published'
                ? 'bg-green-50 text-green-600 border-green-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200'
                : 'bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-green-50 hover:text-green-600 hover:border-green-200'
            }`}>
            {form.status === 'published' ? '● Published — click to unpublish' : '○ Draft — click to publish'}
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input type="text" value={form.title} onChange={(e) => set('title', e.target.value)} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select value={form.type} onChange={(e) => set('type', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="blog">Blog</option>
                  <option value="page">Page</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select value={form.status} onChange={(e) => set('status', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700">Body</label>
                <button type="button" onClick={generateContent} disabled={aiLoading}
                  className="text-xs font-semibold text-purple-600 hover:text-purple-700 disabled:opacity-50 flex items-center gap-1 transition-colors">
                  {aiLoading ? (
                    <><svg className="animate-spin h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>Generating…</>
                  ) : <>✨ Generate with AI</>}
                </button>
              </div>
              <textarea value={form.body} onChange={(e) => set('body', e.target.value)} rows={12}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
            )}

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-3">
                <button type="submit" disabled={loading}
                  className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors">
                  {loading ? 'Saving…' : 'Save Changes'}
                </button>
                <button type="button" onClick={() => router.back()}
                  className="px-6 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
              <button type="button" onClick={handleDelete} disabled={deleting}
                className="px-4 py-2.5 text-red-600 border border-red-200 font-semibold rounded-lg hover:bg-red-50 disabled:opacity-50 transition-colors text-sm">
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
