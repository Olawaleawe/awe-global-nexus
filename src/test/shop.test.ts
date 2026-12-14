import { describe, it, expect } from "vitest";
import { featuredProducts, shopSections } from "@/data/shop";

const all = [...featuredProducts, ...shopSections.flatMap((s) => s.products)];

describe("shop catalogue", () => {
  it("sends every product to Selar checkout", () => {
    all.forEach((p) => expect(p.url.startsWith("https://selar.com/")).toBe(true));
  });
  it("uses the direct Selar page for every product", () => {
    expect(Object.fromEntries(all.map((p) => [p.id, p.url]))).toEqual({
      "phd-abroad": "https://selar.com/5ve76710e5",
      "first-paper": "https://selar.com/90180c137k",
      "publishing-bundle": "https://selar.com/z1y2065857",
      "idea-to-published": "https://selar.com/9922713124",
      "research-publish": "https://selar.com/0931r62316",
      thesis: "https://selar.com/9763929l96",
      "ml-insights": "https://selar.com/vxr8vq1246",
      "research-checklist": "https://selar.com/766166ol1x",
      "life-you-love": "https://selar.com/86uq701jk8",
      "quietly-magnetic": "https://selar.com/uzi4681uia",
      "complete-manager": "https://selar.com/q9s8yv984f",
      "kingdom-greatness": "https://selar.com/47377179j9",
      "becoming-great": "https://selar.com/717y719291",
      "quiet-dignity": "https://selar.com/031tv9as24",
      "three-book-bundle": "https://selar.com/886o74q83y",
      "preco-tornar-grande": "https://selar.com/084872f47u",
      consultation: "https://selar.com/96689vabhh",
      "medical-consultation": "https://selar.com/f644755663",
      mentorship: "https://selar.com/651511q96v",
      clinic: "https://selar.com/5114u09ls3",
    });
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
  it("includes the medical research consultation", () => {
    const p = all.find((x) => x.id === "medical-consultation");
    expect(p).toMatchObject({
      title: "1:1 Medical Research Consultation",
      description: "A focused 60-minute session on a medical or health research project.",
      price: "$50",
      url: "https://selar.com/f644755663",
    });
  });
  it("contains no em dashes", () => {
    all.forEach((p) => expect(`${p.title}${p.description}`).not.toContain("\u2014"));
  });
});
