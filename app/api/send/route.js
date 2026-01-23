import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request) {
  let body = null;
  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { email, name, orderId, source, platform, createdAt } = body || {};
  const apiKey = process.env.RESEND_API_KEY;
  const fromAddress = process.env.RESEND_FROM || 'no-reply@notifications.pektaco.com';
  const toList = process.env.RESEND_TO
    ? process.env.RESEND_TO.split(',').map((value) => value.trim()).filter(Boolean)
    : (email ? [email] : []);

  if (!apiKey) {
    return NextResponse.json({ error: 'Missing RESEND_API_KEY' }, { status: 500 });
  }

  if (!toList.length) {
    return NextResponse.json({ error: 'Missing recipient email' }, { status: 400 });
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: `Pektaco <${fromAddress}>`,
      to: toList,
      subject: 'Warranty Activation',
      html: `
        <h2>Warranty Activation</h2>
        <p><strong>Name:</strong> ${name || '-'}</p>
        <p><strong>Email:</strong> ${email || '-'}</p>
        <p><strong>Order ID:</strong> ${orderId || '-'}</p>
        <p><strong>Source:</strong> ${source || '-'}</p>
        <p><strong>Platform:</strong> ${platform || '-'}</p>
        <p><strong>Created At:</strong> ${createdAt || '-'}</p>
      `,
    });

    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
