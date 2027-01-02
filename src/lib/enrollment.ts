/** Only the selected class is mounted; no selection never exposes payment tables. */
export const stripePricingTables = [
  { id: "regular-english", pricingTableId: "prctbl_1SMzgpKyhh1EIDAJ5uAeE8nQ" },
  { id: "business-english", pricingTableId: "prctbl_1UqeS3Kyhh1EIDAJyk8u7R2A" },
  { id: "french", pricingTableId: "prctbl_1UqeTdKyhh1EIDAJGlNE26iC" },
] as const;

export function selectedPricingTable(plan?: string) {
  return stripePricingTables.find((table) => table.id === plan);
}

export function enrollmentSearch(search: Record<string, unknown>): { plan?: string } {
  return typeof search["plan"] === "string" ? { plan: search["plan"] } : {};
}
