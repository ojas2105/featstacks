import { describe, expect, it } from "vitest";
import { money, packages, plans, priceList, wasPrice } from "@/data/site";

describe("pricing data", () => {
  it("shows every 'was' price above the offer price", () => {
    for (const p of Object.values(plans)) expect(p.was).toBeGreaterThan(p.price);
    for (const p of packages) expect(p.was).toBeGreaterThan(p.price);
  });

  it("package savings match the sum of their parts", () => {
    expect(packages.map((p) => p.was - p.price)).toEqual([78, 85, 78]);
  });

  it("has no duplicate services in the price list", () => {
    const names = priceList.map(([n]) => n);
    expect(new Set(names).size).toBe(names.length);
  });

  it("formats money and the pre-discount price", () => {
    expect(money(1299.6)).toBe("$1,300");
    expect(wasPrice(80)).toBe(100);
  });
});
