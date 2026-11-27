import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation/contact";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sendEnquiryEmail } from "@/lib/email/send-enquiry";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`contact:${ip}`);

    if (!limit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many enquiries sent from your network recently. Please wait a few minutes or contact us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as unknown;
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!errors[key]) {
          errors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json(
        { ok: false, message: "Invalid submission." },
        { status: 400 }
      );
    }

    const delivery = await sendEnquiryEmail(parsed.data);

    if (!delivery.delivered) {
      const allowDryRun =
        process.env.NODE_ENV !== "production" ||
        process.env.ALLOW_ENQUIRY_DRY_RUN === "true";

      if (!allowDryRun) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email delivery is currently unavailable. Please reach us directly on +91 77196 06181 or contact@techbyhit.com.",
          },
          { status: 503 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          mode: "dry-run",
          message:
            "Thank you. Your enquiry was validated in test mode. In production, configure SMTP credentials to deliver enquiries by email.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mode: "smtp",
        message:
          "Thank you. Your enquiry has been delivered to the TechbyHIT team. We will respond within one business day.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not process your enquiry right now. Please email contact@techbyhit.com or message us on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
