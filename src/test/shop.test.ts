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
  it("shows the three homepage featured items with the stated prices and links", () => {
    expect(featuredProducts.map((p) => [p.title, p.price, p.url])).toEqual([
      ["The Pathway to a Fully Funded PhD Abroad", "$19.99", "https://selar.com/5ve76710e5"],
      ["How to Publish Your First Academic Paper", "$9.99", "https://selar.com/90180c137k"],
      ["The Publishing Starter Bundle", "$34.99", "https://selar.com/z1y2065857"],
    ]);
  });
  it("contains no em dashes", () => {
    all.forEach((p) => expect(`${p.title}${p.description}`).not.toContain("\u2014"));
  });
});
