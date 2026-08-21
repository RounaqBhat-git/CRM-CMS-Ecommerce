import { NextResponse } from 'next/server';
import { findById, updateOne } from '@/lib/db';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';

// PUT /api/orders/[id] — admin/employee only
export async function PUT(request, { params }) {
  const token = getTokenFromRequest(request);
  const payload = token ? verifyToken(token) : null;

  if (!payload || (payload.role !== 'admin' && payload.role !== 'employee')) {
    return NextResponse.json({ error: 'Unauthorised.' }, { status: 401 });
  }

  const body = await request.json();
  const updated = updateOne('orders', params.id, { status: body.status });
  if (!updated) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json(updated);
}
