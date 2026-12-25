import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_DRAWING_EXTENSIONS,
  MAX_DRAWING_BYTES,
  quoteFormSchema,
} from "@/lib/quote-schema";

/**
 * B2B Quote Enquiry API Endpoint (supports JSON or multipart/form-data with optional drawing file).
 *
 * Integration Point:
 * Set `QUOTE_WEBHOOK_URL` on the server (e.g. CRM webhook, Make/Zapier, Formspree, or
 * internal email microservice) and optionally `QUOTE_WEBHOOK_TOKEN` (Bearer token).
 * Never fakes a successful delivery when no backend target is configured.
 */
export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  let rawFields: Record<string, string> = {};
  let drawingMeta: { name: string; type: string; size: number; base64?: string } | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      formData.forEach((value, key) => {
        if (key === "drawing" && value instanceof File && value.size > 0) {
          return;
        }
        if (typeof value === "string") {
          rawFields[key] = value;
        }
      });

      const maybeFile = formData.get("drawing");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        if (maybeFile.size > MAX_DRAWING_BYTES) {
          return NextResponse.json(
            {
              ok: false,
              error: "Drawing file must be 10 MB or smaller.",
            },
            { status: 422 }
          );
        }
        const lowerName = maybeFile.name.toLowerCase();
        const validExt = ALLOWED_DRAWING_EXTENSIONS.some((ext) =>
          lowerName.endsWith(ext)
        );
        if (!validExt) {
          return NextResponse.json(
            {
              ok: false,
              error:
                "Unsupported file type. Upload PDF, PNG, JPG, WEBP, DWG, DXF, STEP, STP, or IGS.",
            },
            { status: 422 }
          );
        }
        const bytes = Buffer.from(await maybeFile.arrayBuffer());
        drawingMeta = {
          name: maybeFile.name,
          type: maybeFile.type || "application/octet-stream",
          size: maybeFile.size,
          base64: bytes.toString("base64"),
        };
      }
    } else {
      const body = await request.json();
      if (body && typeof body === "object") {
        for (const [k, v] of Object.entries(body as Record<string, unknown>)) {
          if (typeof v === "string") rawFields[k] = v;
        }
      }
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = quoteFormSchema.safeParse(rawFields);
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

  const webhookUrl = process.env.QUOTE_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        drawingReceived: drawingMeta
          ? { name: drawingMeta.name, size: drawingMeta.size }
          : null,
        error:
          "Your quotation brief passed validation. Automated email/CRM delivery is not yet connected on this deployment — please send your enquiry directly via Email or WhatsApp below.",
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
      body: JSON.stringify({
        ...parsed.data,
        drawing: drawingMeta,
        receivedAt: new Date().toISOString(),
        source: "glint-innovation-website",
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your enquiry right now. Please contact our team directly via Email or WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your quotation enquiry has been received by the Glint Innovation LLP team.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "A network error occurred while submitting your enquiry. Please try again or reach us directly.",
      },
      { status: 502 }
    );
  }
}
