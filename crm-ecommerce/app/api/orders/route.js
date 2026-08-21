import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getCollection, insertOne } from '@/lib/db';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';

// GET /api/orders
// - Admins/employees: return all orders
// - Customers: return only their own orders (identity from JWT, never from query string)
// - Unauthenticated: 401
export async function GET(request) {
  const token = getTokenFromRequest(request);
  const payload = token ? verifyToken(token) : null;

  if (!payload) {
    return NextResponse.json({ error: 'Unauthorised.' }, { status: 401 });
  }

  let orders = getCollection('orders');

  if (payload.role === 'customer') {
    // Always use the verified identity from the JWT — never trust the query string
    orders = orders.filter((o) => o.customerId === payload.id);
  }
  // admin and employee roles see all orders

  return NextResponse.json(orders);
}

// POST /api/orders
export async function POST(request) {
  const { customerId, customerEmail, items, total } = await request.json();

  if (!items || !total) {
    return NextResponse.json({ error: 'items and total are required.' }, { status: 400 });
  }

  const order = insertOne('orders', {
    id: uuidv4(),
    customerId: customerId ?? null,
    customerEmail: customerEmail ?? '',
    items,
    total: Number(total),
    status: 'pending',
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(order, { status: 201 });
}
