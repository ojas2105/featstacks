import { describe, expect, it } from "vitest";
import { clean, esc, isEmail, rateLimited, sameOrigin } from "@/lib/server";

const req = (headers: Record<string, string>) => new Request("https://featstacks.netlify.app/api/x", { method: "POST", headers });

describe("isEmail", () => {
  it.each(["a@b.co", "jane.doe+tag@company.io"])("accepts %s", (v) => expect(isEmail(v)).toBe(true));
  it.each(["", "plain", "a@b", "a b@c.com", "@c.com"])("rejects %s", (v) => expect(isEmail(v)).toBe(false));
});

describe("clean", () => {
  it("trims, strips control characters and enforces max length", () => {
    expect(clean("  hi\u0000there  ", 100)).toBe("hithere");
    expect(clean("x".repeat(50), 10)).toHaveLength(10);
    expect(clean(undefined, 10)).toBe("");
  });
});

describe("esc", () => {
  it("escapes HTML so visitor input can't inject markup into emails", () => {
    expect(esc(`<script>alert("x")</script>&'`)).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;&amp;&#39;");
  });
});

describe("sameOrigin", () => {
  it("allows requests without an Origin header (server-to-server, curl)", () => {
    expect(sameOrigin(req({}))).toBe(true);
  });
  it("allows same-host origins", () => {
    expect(sameOrigin(req({ origin: "https://featstacks.netlify.app", host: "featstacks.netlify.app" }))).toBe(true);
  });
  it("blocks other websites", () => {
    expect(sameOrigin(req({ origin: "https://evil.example", host: "featstacks.netlify.app" }))).toBe(false);
  });
});

describe("rateLimited", () => {
  it("blocks a client after the limit within the window", () => {
    const r = req({ "x-forwarded-for": "203.0.113.9" });
    const results = Array.from({ length: 4 }, () => rateLimited(r, "test", 3));
    expect(results).toEqual([false, false, false, true]);
  });
  it("tracks each client separately", () => {
    expect(rateLimited(req({ "x-forwarded-for": "198.51.100.1" }), "test2", 1)).toBe(false);
    expect(rateLimited(req({ "x-forwarded-for": "198.51.100.2" }), "test2", 1)).toBe(false);
  });
});
