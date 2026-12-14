import { describe, it, expect } from "vitest";
import { featuredProducts, shopSections } from "@/data/shop";

const all = [...featuredProducts, ...shopSections.flatMap((s) => s.products)];

describe("shop catalogue", () => {
  it("sends every product to Selar checkout", () => {
    all.forEach((p) => expect(p.url.startsWith("https://selar.com/")).toBe(true));
  });
  it("lists the featured PhD guide at $19.99 with its direct link", () => {
    const p = featuredProducts.find((x) => x.id === "phd-abroad")!;
    expect(p.price).toBe("$19.99");
    expect(p.url).toBe("https://selar.com/5ve76710e5");
  });
  it("contains no em dashes", () => {
    all.forEach((p) => expect(`${p.title}${p.description}`).not.toContain("\u2014"));
  });
});
