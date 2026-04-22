import { NextRequest } from "next/server";

interface LeadPayload {
  name: string;
  email: string;
  phone: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LeadPayload = await request.json();
    const { name, email, phone } = body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !phone?.trim()) {
      return Response.json(
        { success: false, error: "name, email, and phone are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate phone format (basic)
    const phoneRegex = /^\+?[\d\s\-()]{7,15}$/;
    if (!phoneRegex.test(phone)) {
      return Response.json(
        { success: false, error: "Invalid phone format" },
        { status: 400 }
      );
    }

    // In production: persist to DB or forward to CRM
    const lead = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
      source: "enterprise-website",
    };

    console.log("[Leads API] New lead captured:", lead);

    return Response.json(
      { success: true, message: "Lead captured successfully", leadId: lead.id },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Leads API] Error:", err);
    return Response.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json(
    { error: "Method not allowed. Use POST to submit a lead." },
    { status: 405 }
  );
}
