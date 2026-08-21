import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { comparePassword, signToken } from '@/lib/auth';

export async function POST(request) {
  const { email, password } = await request.json();

  const users = getCollection('users');
  const user = users.find((u) => u.email === email);

  if (!user || !comparePassword(password, user.password)) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role });

  const res = NextResponse.json({ id: user.id, name: user.name, email: user.email });
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return res;
}
