import { NextResponse } from 'next/server';
import { generateProductDescription } from '@/lib/ai';

export async function POST(request) {
  const { productName, details } = await request.json();

  if (!productName) {
    return NextResponse.json({ error: 'productName is required.' }, { status: 400 });
  }

  try {
    const description = await generateProductDescription(productName, details);
    return NextResponse.json({ description });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
