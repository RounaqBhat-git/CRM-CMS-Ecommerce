import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getCollection, insertOne } from '@/lib/db';

// GET /api/content
export async function GET() {
  const items = getCollection('content');
  return NextResponse.json(items);
}

// POST /api/content
export async function POST(request) {
  const { title, type, body, slug } = await request.json();

  if (!title || !type) {
    return NextResponse.json({ error: 'title and type are required.' }, { status: 400 });
  }

  const item = insertOne('content', {
    id: uuidv4(),
    title,
    type,
    slug: slug ?? title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
    body: body ?? '',
    status: 'draft',
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(item, { status: 201 });
}
