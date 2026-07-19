export interface ShippingRateRequest {
  destinationPostalCode: string;
  weightGrams: number;
}

export interface ShippingRateResponse {
  carrier: string;
  speedName: string;
  cost: number; // in INR
  estimatedDays: number;
}

export interface ShippingService {
  calculateRates(request: ShippingRateRequest): Promise<ShippingRateResponse[]>;
}

export class BlueDartShiprocketShippingService implements ShippingService {
  async calculateRates(request: ShippingRateRequest): Promise<ShippingRateResponse[]> {
    return [
      {
        carrier: 'BlueDart Express Air',
        speedName: 'Complimentary Standard Express',
        cost: 0,
        estimatedDays: 3,
      },
      {
        carrier: 'BlueDart Priority One',
        speedName: 'Priority Next-Day Air',
        cost: 250,
        estimatedDays: 1,
      },
    ];
  }
}

export const activeShippingService: ShippingService = new BlueDartShiprocketShippingService();
