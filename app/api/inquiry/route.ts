import { NextRequest, NextResponse } from 'next/server';
import { sendNotification } from '@/lib/notify';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? body?.company ?? '').trim();
    const phone = String(body?.phone ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const message = String(body?.message ?? '').trim();
    const source = String(body?.source ?? 'contact_form').trim();

    if (!name || (source === 'hero_quote' ? !phone : (!email || !message))) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    const notification = await sendNotification({
      to: process.env.INQUIRY_EMAIL || 'hongsheng_parts@outlook.com',
      subject: source === 'hero_quote' ? 'HS Website Quote Request' : 'HS Website Inquiry',
      text: [
        `Name: ${name}`,
        `Phone: ${phone || 'Not provided'}`,
        `Email: ${email || 'Not provided'}`,
        `Source: ${source}`,
        message ? `Message: ${message}` : '',
        `Language: ${String(body?.lang ?? 'en')}`,
      ].filter(Boolean).join('\n'),
    });

    if (!notification.sent) {
      return NextResponse.json(
        { success: false, message: 'Notification service unavailable' },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Inquiry received successfully' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to process inquiry' },
      { status: 500 }
    );
  }
}
