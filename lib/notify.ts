type NotifyPayload = {
  to?: string;
  subject: string;
  text: string;
};

export async function sendNotification(payload: NotifyPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = payload.to || process.env.INQUIRY_EMAIL || 'hongsheng_parts@outlook.com';

  if (!apiKey || !from) {
    return { sent: false, reason: 'missing_resend_config' as const };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: payload.subject,
        text: payload.text,
      }),
    });

    return { sent: res.ok, reason: res.ok ? 'ok' : 'resend_failed' as const };
  } catch {
    return { sent: false, reason: 'resend_error' as const };
  }
}
