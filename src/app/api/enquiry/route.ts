import { NextRequest, NextResponse } from "next/server";
import { validateIndianPhone } from "@/lib/utils";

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

    // In production: save to Sanity
    // const writeClient = createClient({ ...config, token: process.env.SANITY_API_TOKEN });
    // await writeClient.create({
    //   _type: 'enquiry',
    //   name, phone, email, category, message,
    //   createdAt: new Date().toISOString(),
    //   isRead: false,
    // });

    // In production: send email via Resend
    // if (process.env.RESEND_API_KEY) {
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: 'KTB Jewel Palace <noreply@ktbjewelpalace.com>',
    //     to: ['info@ktbjewelpalace.com'],
    //     subject: `New Enquiry from ${name} — ${category || 'General'}`,
    //     html: `<p><strong>Name:</strong> ${name}</p>
    //            <p><strong>Phone:</strong> ${phone}</p>
    //            <p><strong>Email:</strong> ${email || 'Not provided'}</p>
    //            <p><strong>Category:</strong> ${category || 'General'}</p>
    //            <p><strong>Message:</strong> ${message}</p>`,
    //   });
    // }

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
