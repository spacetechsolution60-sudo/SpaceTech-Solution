import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const phone = String(body?.phone ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const service = String(body?.service ?? '').trim();
    const budget = String(body?.budget ?? '').trim();
    const message = String(body?.message ?? '').trim();

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your name and phone number.' },
        { status: 400 }
      );
    }

    const referenceId = `ST-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: { name, phone, email, service, budget, message }
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid enquiry payload.' },
      { status: 400 }
    );
  }
}
