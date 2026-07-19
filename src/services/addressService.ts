export interface AddressSuggestion {
  id: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  formatted: string;
}

export interface AddressAutocompleteProvider {
  searchAddress(query: string): Promise<AddressSuggestion[]>;
}

// Simulated Provider (Ready to swap with Google Places API or Mapbox)
class SimulatedAddressProvider implements AddressAutocompleteProvider {
  private sampleAddresses: AddressSuggestion[] = [
    {
      id: 'addr-1',
      addressLine1: '124 Horizon Towers, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400050',
      country: 'India',
      formatted: '124 Horizon Towers, Bandra West, Mumbai, MH 400050',
    },
    {
      id: 'addr-2',
      addressLine1: '45 Indiranagar 100ft Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560038',
      country: 'India',
      formatted: '45 Indiranagar 100ft Road, Bengaluru, KA 560038',
    },
    {
      id: 'addr-3',
      addressLine1: '88 Golf Links Promenade',
      city: 'New Delhi',
      state: 'Delhi',
      postalCode: '110003',
      country: 'India',
      formatted: '88 Golf Links Promenade, New Delhi, DL 110003',
    },
    {
      id: 'addr-4',
      addressLine1: '12 Park Street Avenue',
      city: 'Kolkata',
      state: 'West Bengal',
      postalCode: '700016',
      country: 'India',
      formatted: '12 Park Street Avenue, Kolkata, WB 700016',
    },
    {
      id: 'addr-5',
      addressLine1: '56 Jubilee Hills Road No. 36',
      city: 'Hyderabad',
      state: 'Telangana',
      postalCode: '500033',
      country: 'India',
      formatted: '56 Jubilee Hills Road No. 36, Hyderabad, TS 500033',
    },
  ];

  async searchAddress(query: string): Promise<AddressSuggestion[]> {
    if (!query || query.trim().length < 2) return [];
    const q = query.toLowerCase();
    // Simulate minor network delay
    await new Promise((resolve) => setTimeout(resolve, 150));
    return this.sampleAddresses.filter(
      (addr) =>
        addr.formatted.toLowerCase().includes(q) ||
        addr.city.toLowerCase().includes(q) ||
        addr.postalCode.includes(q)
    );
  }
}

export const addressAutocompleteService: AddressAutocompleteProvider = new SimulatedAddressProvider();
