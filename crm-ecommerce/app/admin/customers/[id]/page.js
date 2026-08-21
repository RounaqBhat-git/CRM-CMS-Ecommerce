'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import AdminLayout from '@/components/AdminLayout';
import Link from 'next/link';

export default function CustomerDetailPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [orders, setOrders] = useState([]);
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState('');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        // Load customer + notes in one request
        const notesRes = await fetch(`/api/customers/${id}/notes`);
        if (!notesRes.ok) throw new Error(`Failed to load customer (${notesRes.status})`);
        const notesData = await notesRes.json();
        setCustomer(notesData.customer);
        setNotes(notesData.notes ?? []);

        // Load orders — admin JWT allows seeing all; filter client-side by this customer
        const ordersRes = await fetch('/api/orders');
        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setOrders(Array.isArray(ordersData) ? ordersData.filter((o) => o.customerId === id) : []);
        }
      } catch (err) {
        setError(err.message || 'Failed to load customer data.');
      }
    }
    load();
  }, [id]);

  async function addNote(e) {
    e.preventDefault();
    setAdding(true);
    const res = await fetch(`/api/customers/${id}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note }),
    });
    setAdding(false);
    if (res.ok) {
      const data = await res.json();
      setNotes(data.notes);
      setNote('');
    }
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="p-8">
          <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
          <Link href="/admin/customers" className="inline-block mt-4 text-sm text-blue-600 hover:underline">
            ← Back to Customers
          </Link>
        </div>
      </AdminLayout>
    );
  }

  if (!customer) {
    return (
      <AdminLayout>
        <div className="p-8 text-gray-400">Loading…</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-8 max-w-3xl">
        {/* Back */}
        <Link href="/admin/customers" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-6 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          All Customers
        </Link>

        {/* Profile card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{customer.name}</h1>
          <p className="text-gray-500 mt-1">{customer.email}</p>
          <p className="text-xs text-gray-400 mt-1">
            Customer since {new Date(customer.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Orders */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <h2 className="font-bold text-gray-900 mb-4">Order History</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-gray-400">No orders placed yet.</p>
          ) : (
            <div className="space-y-2">
              {orders.map((o) => (
                <div key={o.id} className="flex items-center justify-between border border-gray-100 rounded-lg p-3">
                  <div>
                    <p className="text-xs font-mono text-gray-400">#{o.id.slice(0, 8)}</p>
                    <p className="text-sm text-gray-600">{o.items.length} item{o.items.length !== 1 ? 's' : ''}</p>
                    <p className="text-xs text-gray-400">{new Date(o.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${o.total.toFixed(2)}</p>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${
                      o.status === 'delivered' ? 'bg-green-50 text-green-600' :
                      o.status === 'shipped'   ? 'bg-blue-50 text-blue-600' :
                      o.status === 'cancelled' ? 'bg-red-50 text-red-600' :
                                                 'bg-yellow-50 text-yellow-600'
                    }`}>{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CRM Notes */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-gray-900 mb-4">CRM Notes</h2>
          {notes.length === 0 ? (
            <p className="text-sm text-gray-400 mb-4">No notes yet.</p>
          ) : (
            <ul className="space-y-2 mb-4">
              {notes.map((n, i) => (
                <li key={i} className="border border-gray-100 rounded-lg p-3 text-sm text-gray-700">
                  {n.text}
                  <span className="text-gray-400 text-xs ml-2">
                    {n.authorName && <>{n.authorName} · </>}
                    {new Date(n.createdAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <form onSubmit={addNote} className="flex gap-2">
            <input
              type="text"
              placeholder="Add a note…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              required
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" disabled={adding}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors">
              {adding ? '…' : 'Add'}
            </button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
