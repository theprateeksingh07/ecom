import { NextResponse } from 'next/server';
import { activeOrderRepository } from '@/services/orders';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email') || 'alexander@novaire-studios.com';
  const orders = await activeOrderRepository.getOrdersForCustomer(email);
  return NextResponse.json({
    success: true,
    data: orders,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newOrder = await activeOrderRepository.createOrder(body);
    return NextResponse.json({ success: true, data: newOrder }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: { message: 'Invalid order creation request.' } },
      { status: 400 }
    );
  }
}
