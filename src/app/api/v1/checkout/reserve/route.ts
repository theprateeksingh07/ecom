import { NextResponse } from 'next/server';
import { InventoryReservationEngine } from '@/services/inventory/reservationEngine';

export async function POST(request: Request) {
  try {
    const { sku, quantity } = await request.json();
    if (!sku || !quantity) {
      return NextResponse.json(
        { success: false, error: { message: 'SKU and quantity are required.' } },
        { status: 400 }
      );
    }

    const reservation = InventoryReservationEngine.reserve(sku, quantity, 15);
    return NextResponse.json({ success: true, data: reservation });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: { message: 'Inventory reservation failed.' } },
      { status: 500 }
    );
  }
}
