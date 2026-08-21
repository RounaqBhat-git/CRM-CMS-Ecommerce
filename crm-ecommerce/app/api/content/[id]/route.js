import { NextResponse } from 'next/server';
import { findById, updateOne, deleteOne } from '@/lib/db';

// GET /api/content/[id]
export async function GET(request, { params }) {
  const item = findById('content', params.id);
  if (!item) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json(item);
}

// PUT /api/content/[id]
export async function PUT(request, { params }) {
  const body = await request.json();
  const updated = updateOne('content', params.id, body);
  if (!updated) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json(updated);
}

// DELETE /api/content/[id]
export async function DELETE(request, { params }) {
  deleteOne('content', params.id);
  return NextResponse.json({ message: 'Deleted.' });
}
