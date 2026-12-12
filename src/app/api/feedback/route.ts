import { NextResponse } from "next/server";

interface FeedbackRequestBody {
  name?: unknown;
  rating?: unknown;
  message?: unknown;
}

export async function POST(request: Request) {
  let body: FeedbackRequestBody;

  try {
    body = (await request.json()) as FeedbackRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const rating = typeof body.rating === "number" ? body.rating : 0;

  if (!name || !message || rating < 1 || rating > 5) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message: "Please provide your name, a 1–5 star rating, and your feedback.",
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.FEEDBACK_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Feedback submission service is not yet configured. Your note was not stored automatically — please share it directly via WhatsApp or email.",
      },
      { status: 503 }
    );
  }

  try {
    const upstreamResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        source: "HIMLHAM Website",
        name,
        rating,
        message,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message:
            "The feedback service returned an error. Please try again or contact us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message: "Thank you — your feedback has been submitted to HIMLHAM.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message:
          "Unable to reach the feedback service right now. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}
