export interface InventoryReservation {
  reservationId: string;
  sku: string;
  quantity: number;
  expiresAt: string;
}

export class InventoryReservationEngine {
  private static reservations: Map<string, InventoryReservation> = new Map();

  static reserve(sku: string, quantity: number, holdMinutes: number = 15): InventoryReservation {
    const reservationId = `RES-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    const expiresAt = new Date(Date.now() + holdMinutes * 60 * 1000).toISOString();

    const reservation: InventoryReservation = {
      reservationId,
      sku,
      quantity,
      expiresAt,
    };

    this.reservations.set(reservationId, reservation);
    return reservation;
  }

  static release(reservationId: string): boolean {
    return this.reservations.delete(reservationId);
  }

  static isExpired(reservation: InventoryReservation): boolean {
    return new Date(reservation.expiresAt).getTime() < Date.now();
  }
}
