export const BUSINESS_ID = 'https://www.proapplianceexpress.com/#localbusiness';

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
