import { NextRequest, NextResponse } from "next/server";
import { validateIndianPhone } from "@/lib/utils";

/**
 * Demo enquiry endpoint.
 *
 * This is a self-contained demo — submissions are validated and logged
 * to the server console only. No database or email provider is connected.
 * To wire this up to a real backend, persist `body` to your data store
 * and/or send a notification (email/WhatsApp/SMS) from here.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, category, message } = body;

    // Validate required fields
    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Name, phone, and message are required" },
        { status: 400 }
      );
    }

    // Validate phone
    if (!validateIndianPhone(phone)) {
      return NextResponse.json(
        { error: "Invalid Indian phone number" },
        { status: 400 }
      );
    }

    console.log("[Enquiry Received]", { name, phone, email, category, message });

    return NextResponse.json(
      { success: true, message: "Enquiry submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Enquiry Error]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
