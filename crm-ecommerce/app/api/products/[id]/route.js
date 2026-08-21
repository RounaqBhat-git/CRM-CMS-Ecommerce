import { NextResponse } from 'next/server';
import { findById, updateOne, deleteOne } from '@/lib/db';

// GET /api/products/[id]
export async function GET(request, { params }) {
  const product = findById('products', params.id);
  if (!product) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json(product);
}

// PUT /api/products/[id]
export async function PUT(request, { params }) {
  const body = await request.json();
  const updated = updateOne('products', params.id, {
    ...body,
    price: body.price != null ? Number(body.price) : undefined,
    stock: body.stock != null ? Number(body.stock) : undefined,
  });
  if (!updated) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json(updated);
}

// DELETE /api/products/[id]
export async function DELETE(request, { params }) {
  deleteOne('products', params.id);
  return NextResponse.json({ message: 'Deleted.' });
}
