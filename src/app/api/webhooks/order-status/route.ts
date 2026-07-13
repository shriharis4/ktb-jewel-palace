import { NextRequest, NextResponse } from "next/server";
import type { NotificationPayload, OrderStatusKey } from "@/types";

/**
 * Webhook endpoint triggered by Sanity when an order's status changes.
 * 
 * Sanity Webhook Configuration:
 * - URL: https://your-domain.com/api/webhooks/order-status
 * - Trigger: Create/Update on document type "order"
 * - Filter: delta::operation() == "update" && "status" in delta::changedAny()
 * - Projection: { orderId, customerName, phone, status, statusHistory }
 * - Secret: Set in environment variable SANITY_WEBHOOK_SECRET
 * 
 * This endpoint:
 * 1. Validates the webhook payload
 * 2. Constructs a notification message
 * 3. Logs the notification (provider integration point)
 * 4. Returns structured payload for any WhatsApp/SMS provider
 */

const STATUS_MESSAGES: Record<OrderStatusKey, string> = {
  received: "Your order has been received at KTB Jewel Palace. We'll keep you updated on the progress.",
  "in-progress": "Good news! Work has started on your piece. Our artisans are crafting it with care.",
  "quality-check": "Your piece is undergoing final quality inspection. Almost ready!",
  ready: "Great news! Your order is READY FOR PICKUP at KTB Jewel Palace, Station Road, Raichur. Visit us anytime during business hours (10AM-9PM).",
  delivered: "Your order has been successfully delivered. Thank you for choosing KTB Jewel Palace! We hope you love it.",
};

export async function POST(request: NextRequest) {
  try {
    // Verify webhook secret (in production)
    // const secret = request.headers.get('x-sanity-webhook-secret');
    // if (secret !== process.env.SANITY_WEBHOOK_SECRET) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    const body = await request.json();
    const { orderId, customerName, phone, status, statusHistory } = body;

    if (!orderId || !phone || !status) {
      return NextResponse.json(
        { error: "Missing required fields: orderId, phone, status" },
        { status: 400 }
      );
    }

    // Determine previous status from history
    const previousStatus = statusHistory && statusHistory.length > 1
      ? statusHistory[statusHistory.length - 2]?.status
      : undefined;

    // Construct notification payload
    const notification: NotificationPayload = {
      orderId,
      customerName: customerName || "Customer",
      customerPhone: phone,
      newStatus: status,
      previousStatus,
      note: statusHistory?.[statusHistory.length - 1]?.note,
      timestamp: new Date().toISOString(),
    };

    // Construct the WhatsApp message
    const message = [
      `🏆 KTB Jewel Palace — Order Update`,
      ``,
      `Order ID: ${orderId}`,
      `Status: ${STATUS_MESSAGES[status as OrderStatusKey] || `Status updated to: ${status}`}`,
      notification.note ? `\nNote: ${notification.note}` : "",
      ``,
      `Track your order: ${process.env.NEXT_PUBLIC_SITE_URL || "https://ktbjewelpalace.com"}/track`,
      ``,
      `Questions? Reply to this message or call us at +91 8123535300.`,
    ]
      .filter(Boolean)
      .join("\n");

    // === PROVIDER INTEGRATION POINT ===
    // Replace this section with your chosen provider:
    //
    // Option A: Twilio
    // const twilio = require('twilio')(TWILIO_SID, TWILIO_AUTH);
    // await twilio.messages.create({
    //   from: 'whatsapp:+14155238886',
    //   to: `whatsapp:+${phone}`,
    //   body: message,
    // });
    //
    // Option B: WhatsApp Business Cloud API (Meta)
    // await fetch(`https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
    //   method: 'POST',
    //   headers: { Authorization: `Bearer ${ACCESS_TOKEN}`, 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     messaging_product: 'whatsapp',
    //     to: phone,
    //     type: 'template',
    //     template: { name: 'order_update', language: { code: 'en' }, components: [...] },
    //   }),
    // });
    //
    // Option C: Indian provider (Interakt, Wati, AiSensy)
    // await fetch('https://api.interakt.ai/v1/public/message/', { ... });

    console.log("[Order Status Webhook] Notification queued:", {
      orderId,
      phone,
      status,
      message: message.slice(0, 100) + "...",
    });

    return NextResponse.json({
      success: true,
      notification,
      message: "Notification queued",
      whatsappMessage: message,
    });
  } catch (error) {
    console.error("[Order Webhook Error]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
