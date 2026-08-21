import { NextResponse } from 'next/server';
import { generateBlogContent } from '@/lib/ai';

export async function POST(request) {
  const { title, outline } = await request.json();

  if (!title) {
    return NextResponse.json({ error: 'title is required.' }, { status: 400 });
  }

  try {
    const content = await generateBlogContent(title, outline);
    return NextResponse.json({ content });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
