import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const validBody = {
  name: "Test Person",
  email: "t@example.com",
  message: "Hello, this is a valid length message.",
};

function makeRequest(body: unknown, ip: string) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("RESEND_FROM_EMAIL", "from@example.com");
    vi.stubEnv("CONTACT_TO_EMAIL", "to@example.com");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("", { status: 200 })),
    );
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  test("returns 400 for malformed JSON body", async () => {
    const { POST } = await import("./route");
    const request = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": "10.0.0.1",
      },
      body: "{not-json",
    });
    const response = await POST(request);
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ message: "Invalid request payload." });
  });

  test("honeypot: company non-empty returns 200 without calling fetch", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      makeRequest({ ...validBody, company: "Acme Bot" }, "10.0.0.2"),
    );
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ message: "Message received." });
    expect(fetch).not.toHaveBeenCalled();
  });

  test("returns 400 when name is shorter than 2 chars", async () => {
    const { POST } = await import("./route");
    const response = await POST(makeRequest({ ...validBody, name: "A" }, "10.0.0.3"));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ message: "Please enter your name." });
  });

  test("returns 400 for invalid email", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      makeRequest({ ...validBody, email: "not-an-email" }, "10.0.0.4"),
    );
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: "Please enter a valid email address.",
    });
  });

  test("returns 400 when message is shorter than 10 chars", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      makeRequest({ ...validBody, message: "too short" }, "10.0.0.5"),
    );
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: "Please include a short project brief.",
    });
  });

  test("returns 400 when message is longer than 4000 chars", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      makeRequest({ ...validBody, message: "x".repeat(4001) }, "10.0.0.6"),
    );
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: "Message is too long. Please keep it under 4000 characters.",
    });
  });

  test("returns generic 503 when RESEND_API_KEY is missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const { POST } = await import("./route");
    const response = await POST(makeRequest(validBody, "10.0.0.7"));
    expect(response.status).toBe(503);
    const body = await response.json();
    expect(body.message).toBe(
      "The contact form is temporarily unavailable. Please email me directly.",
    );
    expect(JSON.stringify(body)).not.toContain("RESEND_API_KEY");
  });

  test("happy path sends to Resend with expected payload", async () => {
    const { POST } = await import("./route");
    const response = await POST(makeRequest(validBody, "10.0.0.8"));
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      message: "Message sent. I'll reply within two business days.",
    });

    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.signal).toBeInstanceOf(AbortSignal);
    const payload = JSON.parse(String(init.body));
    expect(payload.to).toEqual(["to@example.com"]);
    expect(payload.from).toBe("from@example.com");
    expect(payload.reply_to).toBe("t@example.com");
  });

  test("returns generic 502 when Resend rejects with a network error", async () => {
    const errorMessage = "network connection details";
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError(errorMessage)));
    const { POST } = await import("./route");
    const response = await POST(makeRequest(validBody, "10.0.0.13"));
    expect(response.status).toBe(502);
    const body = await response.json();
    expect(body).toEqual({
      message: "Unable to send message right now. Please email me directly.",
    });
    expect(JSON.stringify(body)).not.toContain(errorMessage);
    expect(JSON.stringify(body)).not.toContain("RESEND_API_KEY");
    expect(JSON.stringify(body)).not.toContain("test-key");
  });

  test("returns generic 502 when Resend rejects with an AbortError", async () => {
    const errorMessage = "Timed out";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new DOMException(errorMessage, "AbortError")),
    );
    const { POST } = await import("./route");
    const response = await POST(makeRequest(validBody, "10.0.0.14"));
    expect(response.status).toBe(502);
    const body = await response.json();
    expect(body).toEqual({
      message: "Unable to send message right now. Please email me directly.",
    });
    expect(JSON.stringify(body)).not.toContain(errorMessage);
    expect(JSON.stringify(body)).not.toContain("RESEND_API_KEY");
    expect(JSON.stringify(body)).not.toContain("test-key");
  });

  test("HTML-escapes script tags in the email html body", async () => {
    const { POST } = await import("./route");
    await POST(
      makeRequest(
        { ...validBody, message: "Hello <script>alert(1)</script> world!!" },
        "10.0.0.9",
      ),
    );
    const [, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    const payload = JSON.parse(String(init.body));
    expect(payload.html).toContain("&lt;script&gt;");
    expect(payload.html).not.toContain("<script>");
  });

  test("sanitizes CR/LF out of the subject line", async () => {
    const { POST } = await import("./route");
    await POST(
      makeRequest({ ...validBody, name: "A\r\nBcc: x" }, "10.0.0.10"),
    );
    const [, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    const payload = JSON.parse(String(init.body));
    expect(payload.subject).not.toMatch(/[\r\n]/);
  });

  test("returns 502 when Resend responds with an error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("upstream fail", { status: 500 })),
    );
    const { POST } = await import("./route");
    const response = await POST(makeRequest(validBody, "10.0.0.11"));
    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      message: "Unable to send message right now. Please email me directly.",
    });
  });

  test("returns 429 on the sixth request from one address", async () => {
    const { POST } = await import("./route");
    const ip = "10.0.0.12";
    const statuses: number[] = [];
    for (let i = 0; i < 6; i += 1) {
      const response = await POST(makeRequest(validBody, ip));
      statuses.push(response.status);
    }
    expect(statuses.slice(0, 5).every((status) => status !== 429)).toBe(true);
    expect(statuses[5]).toBe(429);
  });
});
