import { describe, expect, it } from "vitest";
import { getClientContextHeaders } from "./client-context.server";

describe("getClientContextHeaders", () => {
  it("encaminha User-Agent e o primeiro IP do x-forwarded-for", () => {
    const request = new Request("https://linkpix.com.br/auth/login", {
      headers: {
        "user-agent": "Mozilla/5.0 Chrome/120",
        "x-forwarded-for": "203.0.113.10, 10.0.0.1",
        "x-real-ip": "198.51.100.20",
      },
    });

    expect(getClientContextHeaders(request)).toEqual({
      "User-Agent": "Mozilla/5.0 Chrome/120",
      "X-Client-IP": "203.0.113.10",
    });
  });

  it("usa x-real-ip como fallback e omite headers ausentes", () => {
    const request = new Request("https://linkpix.com.br/auth/login", {
      headers: { "x-real-ip": " 198.51.100.20 " },
    });

    expect(getClientContextHeaders(request)).toEqual({
      "X-Client-IP": "198.51.100.20",
    });
    expect(
      getClientContextHeaders(new Request("http://localhost:5173/auth/login")),
    ).toEqual({});
  });
});
