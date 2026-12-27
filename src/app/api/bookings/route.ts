import { NextResponse } from 'next/server';
import { createBookingFormSchema } from '@/lib/booking';
import { getAdminApiUrl, getBookingOptions } from '@/lib/booking-options';

export const runtime = 'nodejs';

async function geocodeBookingAddress(values: {
  address: string;
  city: string;
  state: string;
  zip: string;
}) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return null;

  try {
    const query = [values.address, values.city, values.state, values.zip].filter(Boolean).join(', ');
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`,
      { signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return null;
    const data = await response.json() as { status?: string; results?: Array<{ geometry?: { location?: { lat?: number; lng?: number } } }> };
    const location = data.status === 'OK' ? data.results?.[0]?.geometry?.location : undefined;
    return typeof location?.lat === 'number' && typeof location.lng === 'number'
      ? location
      : null;
  } catch {
    return null;
  }
}

async function reportWebsiteFailure(apiKey: string | undefined, requestId: string, statusCode: number, message: string) {
  if (!apiKey) {
    console.error('Online booking configuration error:', message);
    return;
  }
  try {
    const response = await fetch(`${getAdminApiUrl()}/public/bookings/diagnostics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Public-Booking-Key': apiKey },
      body: JSON.stringify({ requestId, statusCode, message }),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) console.error('Could not report online booking failure:', response.status, message);
  } catch (error) {
    console.error('Could not report online booking failure:', message, error);
  }
}

export async function POST(req: Request) {
  const apiKey = process.env.PUBLIC_BOOKING_API_KEY;
  if (!apiKey) {
    console.error('Online booking service is not configured: PUBLIC_BOOKING_API_KEY is missing');
    return NextResponse.json({ message: 'Booking service is not configured.' }, { status: 503 });
  }

  const idempotencyKey = req.headers.get('Idempotency-Key');
  const requestId = idempotencyKey || crypto.randomUUID();
  const options = await getBookingOptions();
  const parsed = createBookingFormSchema(options).safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map(issue => issue.path.join('.')).filter(Boolean))].join(', ');
    await reportWebsiteFailure(apiKey, requestId, 400, `Website validation failed: ${fields || 'invalid request'}`);
    return NextResponse.json({ message: 'Please check all required booking details.' }, { status: 400 });
  }

  if (!idempotencyKey) {
    await reportWebsiteFailure(apiKey, requestId, 400, 'Missing Idempotency-Key');
    return NextResponse.json({ message: 'Please try submitting again.' }, { status: 400 });
  }

  try {
    const coordinates = await geocodeBookingAddress(parsed.data);
    const response = await fetch(`${getAdminApiUrl()}/public/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Public-Booking-Key': apiKey,
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        serviceType: parsed.data.service,
        applianceType: parsed.data.appliance,
        applianceBrand: parsed.data.brand,
        applianceModel: parsed.data.model,
        address: parsed.data.address,
        unitOrApt: parsed.data.unitOrApt,
        city: parsed.data.city,
        state: parsed.data.state,
        zip: parsed.data.zip,
        lat: coordinates?.lat,
        lng: coordinates?.lng,
        message: parsed.data.message,
        technicianId: parsed.data.technicianId,
        scheduledDate: parsed.data.scheduledDate,
        timeRange: parsed.data.timeRange,
      }),
      signal: AbortSignal.timeout(20000),
    });
    const body = await response.json().catch(() => ({ message: 'Booking service error.' }));
    return NextResponse.json(body, { status: response.status });
  } catch (error) {
    await reportWebsiteFailure(apiKey, requestId, 502,
      error instanceof Error && error.name === 'TimeoutError' ? 'Admin API timed out' : 'Admin API unavailable');
    return NextResponse.json({ message: 'Booking service is temporarily unavailable.' }, { status: 502 });
  }
}

export async function GET(req: Request) {
  const apiKey = process.env.PUBLIC_BOOKING_API_KEY;
  const date = new URL(req.url).searchParams.get('date');
  if (!apiKey || !date) return NextResponse.json({ message: 'Date is required.' }, { status: 400 });
  try {
    const response = await fetch(`${getAdminApiUrl()}/public/bookings/availability?date=${encodeURIComponent(date)}`, {
      headers: { 'X-Public-Booking-Key': apiKey },
      signal: AbortSignal.timeout(10000),
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ message: 'Availability service is temporarily unavailable.' }, { status: 502 });
  }
}
