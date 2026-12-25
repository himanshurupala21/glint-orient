import { NextRequest, NextResponse } from "next/server";
import { quoteFormSchema } from "@/lib/quote-schema";

/**
 * B2B Quote Enquiry API Endpoint
 *
 * Integration Point:
 * Set `QUOTE_WEBHOOK_URL` in your environment (e.g. CRM webhook, Formspree,
 * Zapier, Make, or internal email microservice) to forward validated enquiries.
 * Optionally set `QUOTE_WEBHOOK_TOKEN` to include a Bearer Authorization header.
 *
 * Intentionally does NOT fake a successful submission when no backend delivery
 * target is configured — returns HTTP 501 with transparent guidance so the client
 * can display an honest status and mailto/WhatsApp fallback.
 */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = quoteFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const payload = {
    ...parsed.data,
    receivedAt: new Date().toISOString(),
    source: "website-quote-form",
  };

  const webhookUrl = process.env.QUOTE_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        error:
          "Your enquiry passed validation, but automated delivery is not yet connected. Configure QUOTE_WEBHOOK_URL on the server, or send your validated brief directly via email or WhatsApp below.",
      },
      { status: 501 }
    );
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.QUOTE_WEBHOOK_TOKEN) {
      headers.Authorization = `Bearer ${process.env.QUOTE_WEBHOOK_TOKEN}`;
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your enquiry right now. Please reach our sales team directly via email or WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your B2B quotation enquiry has been forwarded to our team.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "A network error occurred while submitting your enquiry. Please try again or contact us directly.",
      },
      { status: 502 }
    );
  }
}
