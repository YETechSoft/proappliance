import { NextResponse } from 'next/server';
import { getAdminApiUrl } from '@/lib/booking-options';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const response = await fetch(`${getAdminApiUrl()}/public/booking-promotion`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    const data = await response.json().catch(() => ({ enabled: true, discountAmount: 20 }));
    return NextResponse.json(data, {
      status: response.ok ? 200 : response.status,
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch {
    return NextResponse.json(
      { enabled: true, discountAmount: 20 },
      { status: 200, headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
  }
}
