import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getCollection, insertOne } from '@/lib/db';
import { hashPassword, signToken } from '@/lib/auth';

export async function POST(request) {
  const { name, email, password } = await request.json();

  if (!name || !email || !password) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  const users = getCollection('users');
  if (users.find((u) => u.email === email)) {
    return NextResponse.json({ error: 'Email already in use.' }, { status: 409 });
  }

  const user = insertOne('users', {
    id: uuidv4(),
    name,
    email,
    password: hashPassword(password),
    role: 'customer',
    createdAt: new Date().toISOString(),
  });

  const token = signToken({ id: user.id, email: user.email, role: user.role });

  const res = NextResponse.json({ id: user.id, name: user.name, email: user.email }, { status: 201 });
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return res;
}
