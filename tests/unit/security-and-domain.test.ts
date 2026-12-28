import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";

import {
  rooms,
  TOTAL_PHYSICAL_ROOMS,
  TOTAL_ROOM_CATEGORIES,
  getRoomBySlug,
  getRoomCategorySummaries,
} from "@/data/rooms";
import {
  hotelConfig,
  isOfficialProductionHost,
  resolveVerifiedHost,
  isIndexingAllowed,
  isIndexingAllowedForHost,
} from "@/data/hotel";
import { inquirySchema } from "@/lib/validation/inquiry";
import {
  isOnlineInquiryConfigured,
  sanitizeHeaderLine,
  formatInquiryText,
  getInquiryEmailAdapter,
} from "@/lib/email/inquiry-email";
import { buildWhatsAppEnquiryUrl, getBookingMode } from "@/lib/booking/booking-config";
import { serializeJsonLd } from "@/lib/jsonld";
import { env } from "@/infrastructure/config/env";
import { GET as getInquiry, POST as postInquiry } from "@/app/api/inquiry/route";
import { NextRequest } from "next/server";

const ORIG_ENV = { ...process.env };
afterEach(() => {
  for (const key of Object.keys(process.env)) {
    if (!(key in ORIG_ENV)) delete process.env[key];
  }
  Object.assign(process.env, ORIG_ENV);
});

describe("Room inventory & catalog consistency", () => {
  it("contains exactly 8 physical rooms across 2 confirmed categories", () => {
    assert.equal(TOTAL_ROOM_CATEGORIES, 2);
    assert.equal(TOTAL_PHYSICAL_ROOMS, 8);
    assert.equal(rooms.length, 2);

    const exec = getRoomBySlug("executive-room");
    const suite = getRoomBySlug("signature-suite");
    assert.ok(exec && suite);
    assert.equal(exec.inventoryCount, 2);
    assert.equal(exec.sizeSqFt, 138);
    assert.equal(exec.bedType, "Queen-size bed");
    assert.equal(exec.maxAdults, 2);
    assert.equal(exec.maxChildren, 1);

    assert.equal(suite.inventoryCount, 6);
    assert.equal(suite.sizeSqFt, 152);
    assert.equal(suite.bedType, "King-size bed");
    assert.equal(suite.maxAdults, 2);
    assert.equal(suite.maxChildren, 1);
    assert.equal(/separate living room/i.test(suite.description ?? ""), false);
  });

  it("distinguishes verified catalog from pricing & live availability", () => {
    const summaries = getRoomCategorySummaries();
    for (const s of summaries) {
      assert.equal(s.specificationsVerified, true);
      assert.equal(s.pricingAvailable, false);
      assert.equal(s.liveAvailabilityAvailable, false);
    }
    for (const r of rooms) {
      assert.equal(r.price, null);
    }
    assert.equal(getBookingMode(), "inquiry");
  });
});

describe("Inquiry Zod validation & limits", () => {
  const valid = {
    fullName: "Asha Nair",
    email: "asha@example.com",
    phone: "+91 9876543210",
    enquiryType: "room_reservation" as const,
    roomSlug: "signature-suite" as const,
    checkIn: "2027-01-10",
    checkOut: "2027-01-12",
    guests: "2",
    message: "Please share availability and rates for two adults.",
    website: "",
  };

  it("accepts a valid stay enquiry", () => {
    const res = inquirySchema.safeParse(valid);
    assert.equal(res.success, true);
  });

  it("rejects invalid dates and checkOut <= checkIn", () => {
    assert.equal(
      inquirySchema.safeParse({ ...valid, checkIn: "2027-01-12", checkOut: "2027-01-10" }).success,
      false
    );
    assert.equal(
      inquirySchema.safeParse({ ...valid, checkIn: "2027-01-10", checkOut: "2027-01-10" }).success,
      false
    );
    assert.equal(
      inquirySchema.safeParse({ ...valid, checkIn: "2027-02-30", checkOut: "2027-03-02" }).success,
      false
    );
    assert.equal(
      inquirySchema.safeParse({ ...valid, checkIn: "not-a-date" }).success,
      false
    );
  });

  it("rejects excessively large inputs and invalid formats", () => {
    assert.equal(
      inquirySchema.safeParse({ ...valid, fullName: "A".repeat(101) }).success,
      false
    );
    assert.equal(
      inquirySchema.safeParse({ ...valid, message: "x".repeat(2001) }).success,
      false
    );
    assert.equal(
      inquirySchema.safeParse({ ...valid, email: "bad-email" }).success,
      false
    );
    assert.equal(
      inquirySchema.safeParse({ ...valid, phone: "123" }).success,
      false
    );
    assert.equal(
      inquirySchema.safeParse({ ...valid, guests: "99" }).success,
      false
    );
  });

  it("rejects filled honeypot field", () => {
    assert.equal(
      inquirySchema.safeParse({ ...valid, website: "https://spam.example" }).success,
      false
    );
  });
});

describe("Email adapter, disabled behavior & safe formatting", () => {
  it("stays disabled unless BOTH email provider AND abuse protection are configured", () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.INQUIRY_FROM_EMAIL;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.TURNSTILE_SECRET_KEY;
    assert.equal(isOnlineInquiryConfigured(), false);

    // Email only without abuse protection must stay FALSE
    process.env.RESEND_API_KEY = "test_key";
    process.env.INQUIRY_FROM_EMAIL = "enquiries@nine9hotels.com";
    assert.equal(isOnlineInquiryConfigured(), false);

    // Abuse protection only without email must stay FALSE
    delete process.env.RESEND_API_KEY;
    process.env.TURNSTILE_SECRET_KEY = "test_turnstile";
    assert.equal(isOnlineInquiryConfigured(), false);

    // Both configured enables online delivery
    process.env.RESEND_API_KEY = "test_key";
    assert.equal(isOnlineInquiryConfigured(), true);
  });

  it("strips CRLF header-injection characters and formats email safely", () => {
    assert.equal(sanitizeHeaderLine("Hello\r\nBcc: evil@attacker.com"), "Hello Bcc: evil@attacker.com");
    const text = formatInquiryText({
      fullName: "Ravi\r\nBcc: x@y.com",
      email: "ravi@example.com",
      phone: "+91 7907557113",
      enquiryType: "room_reservation",
      roomSlug: "executive-room",
      checkIn: "2027-02-01",
      checkOut: "2027-02-03",
      guests: "2",
      message: "Looking forward to staying.\x00",
      website: "",
      turnstileToken: "",
    });
    assert.ok(text.includes("Executive Room"));
    assert.equal(text.includes("Ravi\r\n"), false);
    assert.equal(text.includes("\x00"), false);
  });

  it("returns PROVIDER_NOT_CONFIGURED when called without credentials", async () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.INQUIRY_FROM_EMAIL;
    const res = await getInquiryEmailAdapter().send({
      fullName: "Test User",
      email: "t@example.com",
      phone: "+91 7907557113",
      enquiryType: "general",
      roomSlug: "",
      checkIn: "",
      checkOut: "",
      guests: "",
      message: "Testing disabled adapter.",
      website: "",
      turnstileToken: "",
    });
    assert.equal(res.ok, false);
    assert.equal(res.error, "PROVIDER_NOT_CONFIGURED");
  });
});

describe("Inquiry API route handlers", () => {
  it("GET returns honest disabled state with no-store", async () => {
    delete process.env.RESEND_API_KEY;
    const res = await getInquiry();
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("cache-control"), "no-store");
    const json = await res.json();
    assert.equal(json.enabled, false);
    assert.equal(json.mode, "unavailable");
  });

  it("POST returns 503 when unconfigured", async () => {
    delete process.env.RESEND_API_KEY;
    const req = new NextRequest("http://localhost:3000/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const res = await postInquiry(req);
    assert.equal(res.status, 503);
    assert.equal(res.headers.get("cache-control"), "no-store");
  });

  it("POST rejects cross-site origins with 403 when configured", async () => {
    process.env.RESEND_API_KEY = "mock_key";
    process.env.INQUIRY_FROM_EMAIL = "enquiries@nine9hotels.com";
    process.env.TURNSTILE_SECRET_KEY = "mock_secret";

    const req = new NextRequest("https://nine9hotels.com/api/inquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Host: "nine9hotels.com",
        Origin: "https://evil.example",
        "Sec-Fetch-Site": "cross-site",
      },
      body: JSON.stringify({}),
    });
    const res = await postInquiry(req);
    assert.equal(res.status, 403);
    assert.equal(res.headers.get("cache-control"), "no-store");
  });
});

describe("WhatsApp URL encoding & JSON-LD escaping", () => {
  it("encodes room, dates, guests, and extra bed cleanly", () => {
    const url = buildWhatsAppEnquiryUrl({
      roomName: "Executive Room",
      checkIn: "2027-03-01",
      checkOut: "2027-03-03",
      adults: 2,
      children: 1,
      extraBed: true,
    });
    assert.ok(url.startsWith("https://wa.me/917907557113?text="));
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    assert.ok(decoded.includes("Executive Room"));
    assert.ok(decoded.includes("2027-03-01 to 2027-03-03"));
    assert.ok(decoded.includes("2 adults, 1 child"));
    assert.ok(decoded.includes("Extra bed"));
  });

  it("escapes HTML/script breakout characters and JS line terminators in JSON-LD", () => {
    const out = serializeJsonLd({
      name: "</script><script>alert('xss')&bad\u2028\u2029",
    });
    assert.equal(out.includes("<"), false);
    assert.equal(out.includes(">"), false);
    assert.equal(out.includes("&"), false);
    assert.equal(out.includes("\u2028"), false);
    assert.equal(out.includes("\u2029"), false);
    assert.ok(out.includes("\\u003c/script\\u003e"));
  });
});

describe("Hostname-aware indexing restrictions & env config", () => {
  it("allows indexing strictly on nine9hotels.com when ALLOW_INDEXING=true & production", () => {
    assert.equal(isOfficialProductionHost("nine9hotels.com"), true);
    assert.equal(isOfficialProductionHost("NINE9HOTELS.COM:443"), true);
    assert.equal(isOfficialProductionHost("web-app-dun-one.vercel.app"), false);
    assert.equal(isOfficialProductionHost("nine9hotels.com.evil.example"), false);
    assert.equal(isOfficialProductionHost("localhost:3000"), false);

    process.env.ALLOW_INDEXING = "true";
    process.env.VERCEL_ENV = "production";
    assert.equal(isIndexingAllowed(), true);
    assert.equal(isIndexingAllowedForHost("nine9hotels.com", "nine9hotels.com"), true);
    assert.equal(isIndexingAllowedForHost("web-app-dun-one.vercel.app", null), false);

    // Conflicting Host vs X-Forwarded-Host MUST fail closed
    assert.equal(resolveVerifiedHost("web-app-dun-one.vercel.app", "nine9hotels.com"), null);
    assert.equal(isIndexingAllowedForHost("web-app-dun-one.vercel.app", "nine9hotels.com"), false);
    assert.equal(isIndexingAllowedForHost("nine9hotels.com", "evil.example"), false);

    // Preview env must stay blocked even on matching host
    process.env.VERCEL_ENV = "preview";
    assert.equal(isIndexingAllowedForHost("nine9hotels.com", "nine9hotels.com"), false);
  });

  it("loads safe validated env defaults and confirmed hotel config", () => {
    assert.ok(["development", "test", "production"].includes(env.NODE_ENV));
    assert.equal(hotelConfig.phone, "+91 7907557113");
    assert.equal(hotelConfig.email, "nine9hotels@gmail.com");
    assert.equal(hotelConfig.siteUrl, "https://nine9hotels.com");
  });
});
