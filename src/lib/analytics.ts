type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

export function trackAnalyticsEvent(event: string, payload: AnalyticsPayload = {}) {
  if (typeof window === 'undefined') return;
  const dataLayer = ((window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer ??= []);
  dataLayer.push({ event, ...payload });
}
