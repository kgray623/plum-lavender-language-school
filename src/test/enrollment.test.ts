import { describe, expect, it } from "vitest";
import { selectedPricingTable, enrollmentSearch } from "@/lib/enrollment";

describe("assigned enrollment pricing", () => {
  it.each([
    ["regular-english", "prctbl_1SMzgpKyhh1EIDAJ5uAeE8nQ"],
    ["business-english", "prctbl_1UqeS3Kyhh1EIDAJyk8u7R2A"],
    ["french", "prctbl_1UqeTdKyhh1EIDAJGlNE26iC"],
  ])("selects only the assigned table for %s", (plan, id) => {
    expect(selectedPricingTable(plan)?.pricingTableId).toBe(id);
  });
  it("does not select payment tables for children or unassigned visitors", () => {
    expect(selectedPricingTable()).toBeUndefined();
    expect(selectedPricingTable("children")).toBeUndefined();
    expect(selectedPricingTable("spanish")).toBeUndefined();
    expect(selectedPricingTable("invalid")).toBeUndefined();
  });
  it("keeps valid class selection in the URL without inventing a default", () => {
    expect(enrollmentSearch({ plan: "french" })).toEqual({ plan: "french" });
    expect(enrollmentSearch({})).toEqual({});
    expect(enrollmentSearch({ plan: 1 })).toEqual({});
  });
});
