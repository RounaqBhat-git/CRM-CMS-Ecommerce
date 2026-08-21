import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { comparePassword, signToken } from '@/lib/auth';

export async function POST(request) {
  const { email, password } = await request.json();

  const users = getCollection('users');
  const admin = users.find((u) => u.email === email && u.role === 'admin');

  if (!admin || !comparePassword(password, admin.password)) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  const token = signToken({ id: admin.id, email: admin.email, role: 'admin' });

  const res = NextResponse.json({ id: admin.id, email: admin.email, role: 'admin' });
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return res;
}
