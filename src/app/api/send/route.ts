import { EmailTemplate } from "@/components/email-template";
import { getSiteSettings } from "@/sanity/lib/data";
import { Resend } from "resend";
import { z } from "zod";

const MAX_REQUEST_BYTES = 16 * 1024;

const Email = z.object({
  fullName: z.string().trim().min(2, "Full name is invalid!").max(100),
  email: z.string().trim().email({ message: "Email is invalid!" }).max(254),
  message: z.string().trim().min(10, "Message is too short!").max(5000),
});

function jsonResponse(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function readLimitedBody(request: Request) {
  if (!request.body) return { tooLarge: false, body: "" };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BYTES) {
        await reader.cancel();
        return { tooLarge: true, body: "" };
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { tooLarge: false, body: new TextDecoder().decode(bytes) };
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return jsonResponse({ error: "Content-Type must be application/json." }, 415);
    }

    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > MAX_REQUEST_BYTES) {
      return jsonResponse({ error: "Request is too large." }, 413);
    }

    const requestBody = await readLimitedBody(req);
    if (requestBody.tooLarge) {
      return jsonResponse({ error: "Request is too large." }, 413);
    }

    let body: unknown;
    try {
      body = JSON.parse(requestBody.body);
    } catch {
      return jsonResponse({ error: "Invalid JSON request body." }, 400);
    }

    const parsed = Email.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        { error: "Please provide a valid name, email address and message." },
        400
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return jsonResponse(
        { error: "The contact form is temporarily unavailable." },
        503
      );
    }

    const siteSettings = await getSiteSettings();
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "Porfolio <onboarding@resend.dev>",
      to: [siteSettings.email],
      subject: "Contact me from portfolio",
      react: EmailTemplate({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        message: parsed.data.message,
      }),
    });

    if (error) {
      return jsonResponse(
        { error: "Unable to send your message right now. Please try again later." },
        502
      );
    }

    return jsonResponse({ success: true, id: data?.id });
  } catch {
    // Avoid logging request bodies or provider responses containing personal data.
    return jsonResponse(
      { error: "An unexpected error occurred. Please try again later." },
      500
    );
  }
}
