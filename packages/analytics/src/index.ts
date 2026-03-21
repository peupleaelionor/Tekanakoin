export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, unknown>;
  userId?: string;
  timestamp?: Date;
}

export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;
  console.log(`[Analytics] ${event.name}`, event.properties);
}

export function trackPageView(path: string, userId?: string): void {
  trackEvent({
    name: "page_view",
    properties: { path },
    userId,
  });
}

export function trackListingView(listingId: string, userId?: string): void {
  trackEvent({
    name: "listing_view",
    properties: { listingId },
    userId,
  });
}

export function trackSearch(query: string, resultsCount: number, userId?: string): void {
  trackEvent({
    name: "search",
    properties: { query, resultsCount },
    userId,
  });
}

export function trackPurchase(orderId: string, amount: number, currency: string): void {
  trackEvent({
    name: "purchase",
    properties: { orderId, amount, currency },
  });
}

export function trackListingCreated(listingId: string, category: string): void {
  trackEvent({
    name: "listing_created",
    properties: { listingId, category },
  });
}
