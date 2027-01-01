import { describe, expect, it } from "vitest";
import { calculateClassTotal } from "@/lib/class-calculator";

describe("Custom class pricing", () => {
  it.each([
    ["child25", 2000], ["child40", 3000], ["child55", 4000],
    ["adult25", 2500], ["adult55", 4500], ["business55", 6300],
  ])("uses the confirmed flat rate for %s", (id, cents) => {
    expect(calculateClassTotal({ [id]: "1" })).toBe(cents);
  });
  it("totals a mix of three short, four medium and ten long children’s classes", () => {
    expect(calculateClassTotal({ child25: "3", child40: "4", child55: "10" })).toBe(58000);
  });
  it("allows 30 or more classes without applying volume discounts", () => {
    expect(calculateClassTotal({ adult25: "30", business55: "31" })).toBe(270300);
  });
  it("starts with zero and accepts empty quantities", () => {
    expect(calculateClassTotal({ child25: "" })).toBe(0);
  });
  it.each(["-1", "1.5", "abc", "9007199254740991"])("rejects invalid or unsafe quantities: %s", (quantity) => {
    expect(calculateClassTotal({ child25: quantity })).toBeNull();
  });
});
