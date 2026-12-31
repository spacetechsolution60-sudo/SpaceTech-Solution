import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? '').trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      email,
      message: 'Thanks! We will reach out to you shortly.'
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not process subscription.' },
      { status: 400 }
    );
  }
}
