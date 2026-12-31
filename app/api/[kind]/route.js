import { NextResponse } from 'next/server';

export async function POST(request, { params }) {
  const { kind } = await params;
  if (!['subscribe', 'consultation'].includes(kind)) {
    return NextResponse.json({ error: 'Unknown form.' }, { status: 404 });
  }
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please submit valid form data.' }, { status: 400 });
  }
  const email = typeof data?.email === 'string' ? data.email.trim() : '';
  const name = typeof data?.name === 'string' ? data.name.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }
  if (kind === 'consultation' && (!name || name.length > 100)) {
    return NextResponse.json({ error: 'Enter your name (up to 100 characters).' }, { status: 400 });
  }
  // This demo validates submissions. The browser stores the receipt locally.
  return NextResponse.json({ ok: true, mode: 'local-demo' });
}
