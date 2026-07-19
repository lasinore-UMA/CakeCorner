import { Resend } from 'resend'
import { Order } from '@/lib/types'

const resend = new Resend(process.env.RESEND_API_KEY)

const BRAND = {
  pink: '#F4A7B9',
  gold: '#C9A84C',
  cream: '#FFF8F5',
  dark: '#2C1A1A',
  muted: '#8C6B6B',
}

function baseTemplate(content: string) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background:${BRAND.cream};font-family:'Inter',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.cream};padding:40px 0;">
    <tr>
      <td align="center">
        <table width="580" cellpadding="0" cellspacing="0" style="max-width:580px;width:100%;">
          <!-- Header -->
          <tr>
            <td style="background:${BRAND.dark};padding:28px 40px;border-radius:16px 16px 0 0;text-align:center;">
              <p style="margin:0;color:white;font-size:20px;font-weight:700;font-family:Georgia,serif;">
                🎂 The Cake Corner by Himaya
              </p>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td style="background:white;padding:40px;border-radius:0 0 16px 16px;">
              ${content}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px;text-align:center;">
              <p style="margin:0;color:${BRAND.muted};font-size:12px;">
                The Cake Corner by Himaya · Baked with love, delivered with care.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function orderRow(label: string, value: string) {
  return `
  <tr>
    <td style="padding:8px 0;color:${BRAND.muted};font-size:13px;width:140px;vertical-align:top;">${label}</td>
    <td style="padding:8px 0;color:${BRAND.dark};font-size:13px;font-weight:500;vertical-align:top;">${value}</td>
  </tr>`
}

// ─── Customer confirmation email ───────────────────────────────────────────
export async function sendCustomerConfirmation(order: Order) {
  const content = `
    <h1 style="margin:0 0 8px;color:${BRAND.dark};font-size:26px;font-family:Georgia,serif;font-weight:700;">
      Your order is confirmed! 🎉
    </h1>
    <p style="margin:0 0 28px;color:${BRAND.muted};font-size:15px;line-height:1.6;">
      Hi <strong style="color:${BRAND.dark};">${order.customer_name}</strong>, thank you for choosing The Cake Corner.
      Himaya will be in touch within 24 hours to confirm the details of your order.
    </p>

    <!-- Order summary box -->
    <div style="background:${BRAND.cream};border-radius:12px;padding:24px 28px;margin-bottom:28px;">
      <p style="margin:0 0 16px;color:${BRAND.gold};font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">
        Order Summary
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${orderRow('Cake', order.cake_type)}
        ${orderRow('Occasion', order.occasion)}
        ${orderRow('Delivery Date', new Date(order.delivery_date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}
        ${order.message ? orderRow('Your Note', order.message) : ''}
      </table>
    </div>

    <p style="margin:0 0 8px;color:${BRAND.muted};font-size:13px;line-height:1.6;">
      Have questions? Reply to this email or reach us on WhatsApp.
    </p>
    <p style="margin:0;color:${BRAND.muted};font-size:13px;">
      We can't wait to bake something beautiful for you. 🌸
    </p>
  `

  return resend.emails.send({
    from: 'The Cake Corner <orders@yourcustomdomain.com>',
    to: order.email,
    subject: `Order confirmed — ${order.cake_type} for ${order.occasion} 🎂`,
    html: baseTemplate(content),
  })
}

// ─── Admin notification email ──────────────────────────────────────────────
export async function sendAdminNotification(order: Order) {
  const content = `
    <h1 style="margin:0 0 8px;color:${BRAND.dark};font-size:24px;font-family:Georgia,serif;font-weight:700;">
      New Order Received! 🎂
    </h1>
    <p style="margin:0 0 28px;color:${BRAND.muted};font-size:15px;">
      A new order has just been placed. Here are the details:
    </p>

    <!-- Customer details -->
    <div style="background:${BRAND.cream};border-radius:12px;padding:24px 28px;margin-bottom:20px;">
      <p style="margin:0 0 16px;color:${BRAND.gold};font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">
        Customer
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${orderRow('Name', order.customer_name)}
        ${orderRow('Email', order.email)}
        ${orderRow('Phone', order.phone)}
      </table>
    </div>

    <!-- Order details -->
    <div style="background:${BRAND.cream};border-radius:12px;padding:24px 28px;margin-bottom:28px;">
      <p style="margin:0 0 16px;color:${BRAND.gold};font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">
        Order Details
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${orderRow('Cake', order.cake_type)}
        ${orderRow('Occasion', order.occasion)}
        ${orderRow('Delivery Date', new Date(order.delivery_date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}
        ${order.message ? orderRow('Customer Note', order.message) : ''}
      </table>
    </div>

    <a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin/orders"
       style="display:inline-block;background:${BRAND.pink};color:white;padding:12px 28px;border-radius:999px;text-decoration:none;font-weight:600;font-size:14px;">
      View Order in Dashboard →
    </a>
  `

  return resend.emails.send({
    from: 'The Cake Corner <orders@yourcustomdomain.com>',
    to: process.env.HIMAYA_EMAIL!,
    subject: `🎂 New Order from ${order.customer_name} — ${order.cake_type}`,
    html: baseTemplate(content),
  })
}
