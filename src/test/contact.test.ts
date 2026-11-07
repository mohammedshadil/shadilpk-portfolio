import { describe, expect, it } from "vitest";
import { buildMailto, contactSchema } from "@/lib/contact";

const valid = {
  name: "Ada",
  email: "ada@example.com",
  subject: "Opportunity",
  message: "Would love to chat about a role.",
};

describe("contact form", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("requires a name, subject and message", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });

  it("builds an encoded mailto fallback", () => {
    const url = buildMailto("me@example.com", { ...valid, subject: "Hi & hello" });
    expect(url.startsWith("mailto:me@example.com?subject=Hi%20%26%20hello&body=")).toBe(true);
  });
});
