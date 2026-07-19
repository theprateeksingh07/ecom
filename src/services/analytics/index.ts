export type AnalyticsEventName =
  | 'page_view'
  | 'product_view'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'begin_checkout'
  | 'purchase'
  | 'search'
  | 'wishlist_toggle';

export interface AnalyticsEventPayload {
  productId?: string;
  productName?: string;
  price?: number;
  currency?: string;
  category?: string;
  quantity?: number;
  orderId?: string;
  total?: number;
  query?: string;
  [key: string]: any;
}

export interface AnalyticsAdapter {
  name: string;
  track(event: AnalyticsEventName, payload?: AnalyticsEventPayload): void;
}

// Development Console Logger Adapter
class ConsoleAnalyticsAdapter implements AnalyticsAdapter {
  name = 'ConsoleLogger';
  track(event: AnalyticsEventName, payload?: AnalyticsEventPayload): void {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[Analytics Event - ${event}]`, payload || {});
    }
  }
}

// GA4 Adapter Placeholder
class GA4Adapter implements AnalyticsAdapter {
  name = 'GA4';
  track(event: AnalyticsEventName, payload?: AnalyticsEventPayload): void {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', event, payload);
    }
  }
}

// Meta Pixel Adapter Placeholder
class MetaPixelAdapter implements AnalyticsAdapter {
  name = 'MetaPixel';
  track(event: AnalyticsEventName, payload?: AnalyticsEventPayload): void {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', event, payload);
    }
  }
}

class AnalyticsService {
  private adapters: AnalyticsAdapter[] = [];

  constructor() {
    this.adapters.push(new ConsoleAnalyticsAdapter());
    this.adapters.push(new GA4Adapter());
    this.adapters.push(new MetaPixelAdapter());
  }

  registerAdapter(adapter: AnalyticsAdapter) {
    this.adapters.push(adapter);
  }

  track(event: AnalyticsEventName, payload?: AnalyticsEventPayload) {
    this.adapters.forEach((adapter) => {
      try {
        adapter.track(event, payload);
      } catch (err) {
        // Silently capture adapter errors
      }
    });
  }
}

export const analytics = new AnalyticsService();
