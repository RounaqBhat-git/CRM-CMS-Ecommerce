import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getCollection, insertOne } from '@/lib/db';

// GET /api/products
export async function GET() {
  const products = getCollection('products');
  return NextResponse.json(products);
}

// POST /api/products
export async function POST(request) {
  const body = await request.json();
  const { name, slug, price, description, stock } = body;

  if (!name || !slug || price == null) {
    return NextResponse.json({ error: 'name, slug and price are required.' }, { status: 400 });
  }

  const product = insertOne('products', {
    id: uuidv4(),
    name,
    slug,
    price: Number(price),
    description: description ?? '',
    stock: stock != null ? Number(stock) : null,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(product, { status: 201 });
}
