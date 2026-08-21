import { NextResponse } from 'next/server';
import { findById, updateOne } from '@/lib/db';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';

// GET /api/customers/[id]/notes
// Looks up the customer from the 'users' collection (role === 'customer')
export async function GET(request, { params }) {
  const customer = findById('users', params.id);
  if (!customer) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json({ customer, notes: customer.notes ?? [] });
}

// POST /api/customers/[id]/notes
export async function POST(request, { params }) {
  const customer = findById('users', params.id);
  if (!customer) return NextResponse.json({ error: 'Not found.' }, { status: 404 });

  const { note } = await request.json();
  if (!note) return NextResponse.json({ error: 'note is required.' }, { status: 400 });

  // Resolve the author's name from the JWT so notes record who wrote them
  const token = getTokenFromRequest(request);
  const payload = token ? verifyToken(token) : null;
  const authorUser = payload?.id ? findById('users', payload.id) : null;
  const authorName = authorUser?.name ?? 'Staff';

  const notes = [
    ...(customer.notes ?? []),
    { text: note, createdAt: new Date().toISOString(), authorName },
  ];
  const updated = updateOne('users', params.id, { notes });
  return NextResponse.json({ customer: updated, notes });
}
