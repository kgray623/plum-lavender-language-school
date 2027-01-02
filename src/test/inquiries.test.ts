import { describe, expect, it } from "vitest";
import { inquiryCopy } from "@/lib/content";
import { inquirySchema } from "@/lib/inquiries";

const inquiry = { name: "Parent", email: "parent@example.com", phone: "", lesson_type: "Children’s classes", language: "French", message: "Please tell me about lessons.", source: "/contact", trap: "" };
describe("Lesson inquiries", () => {
  it("offers English and French, not Spanish lessons", () => {
    expect(inquiryCopy.languages).toEqual(["English", "French"]);
  });
  it("retains every submitted detail for a valid lesson inquiry", () => {
    expect(inquirySchema.parse(inquiry)).toEqual(inquiry);
  });
  it("rejects invalid email addresses before saving", () => {
    expect(inquirySchema.safeParse({ ...inquiry, email: "not-an-email" }).success).toBe(false);
  });
  it("requires a message and a supported lesson interest", () => {
    expect(inquirySchema.safeParse({ ...inquiry, message: "" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...inquiry, lesson_type: "unrecognized" }).success).toBe(false);
  });
});