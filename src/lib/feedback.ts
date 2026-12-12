export interface FeedbackSubmission {
  name: string;
  rating: number;
  message: string;
}

export interface FeedbackResult {
  status: "submitted" | "unconfigured" | "error";
  message: string;
}

/**
 * Integration boundary for customer feedback.
 * Currently posts to /api/feedback, which verifies whether a real storage or
 * webhook service (FEEDBACK_WEBHOOK_URL) is configured before claiming success.
 */
export async function submitCustomerFeedback(
  payload: FeedbackSubmission
): Promise<FeedbackResult> {
  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as {
      configured?: boolean;
      ok?: boolean;
      message?: string;
    };

    if (response.status === 503 || data.configured === false) {
      return {
        status: "unconfigured",
        message:
          data.message ??
          "Online feedback storage is not connected yet. Your message has not been saved automatically — you can send it to us directly via WhatsApp or email below.",
      };
    }

    if (!response.ok || !data.ok) {
      return {
        status: "error",
        message:
          data.message ??
          "We could not submit your feedback right now. Please try again or reach out directly.",
      };
    }

    return {
      status: "submitted",
      message:
        data.message ??
        "Thank you for sharing your experience with HIMLHAM.",
    };
  } catch {
    return {
      status: "error",
      message:
        "Network error while sending feedback. You can share your note directly via WhatsApp or email below.",
    };
  }
}
