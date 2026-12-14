import { useState } from "react";
import { ExternalLink, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SectionHeading from "@/components/SectionHeading";
import SEO from "@/components/SEO";
import { featuredProducts, shopSections, SELAR_STORE, NESTUGE_STORE, type Product } from "@/data/shop";

const ProductCard = ({ product, featured = false }: { product: Product; featured?: boolean }) => (
  <article className="card-elevated overflow-hidden flex flex-col">
    {/* Cover image slot: set coverImage in src/data/shop.ts */}
    {product.coverImage ? (
      <img src={product.coverImage} alt={`Cover of ${product.title}`} loading="lazy" className={`w-full object-cover ${featured ? "aspect-[4/3]" : "aspect-[16/9]"}`} />
    ) : (
      <div data-cover-slot={product.id} className={`bg-primary flex items-center justify-center p-6 text-center border-b-4 border-accent ${featured ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
        <span className={`font-heading font-bold text-primary-foreground leading-snug ${featured ? "text-2xl" : "text-lg"}`}>{product.title}</span>
      </div>
    )}
    <div className="p-5 flex flex-col flex-1">
      <h3 className={`font-heading font-semibold text-foreground mb-1 ${featured ? "text-xl" : "text-lg"}`}>{product.title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="font-heading text-xl font-bold text-foreground">{product.price}</span>
        <Button asChild variant="hero" size="sm">
          <a href={product.url} target="_blank" rel="noopener noreferrer" aria-label={`Buy ${product.title} on Selar`}>
            Buy on Selar <ExternalLink aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  </article>
);

const Shop = () => {
  const [email, setEmail] = useState("");
  const notify = () => {
    const subject = encodeURIComponent("Notify me: Python for Data Science: Foundations");
    const body = encodeURIComponent(`Please let me know when the course launches. My email: ${email}`);
    window.location.href = `mailto:olawaleawe@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      <SEO title="Shop | Books, Courses and Consultations | Prof. Olawale Awe" description="Books, courses and research consultations from Prof. Olawale Awe, PhD, Founding President of ADA Global Academy. Checkout on Selar." path="/shop" />
      <section className="bg-primary section-padding">
        <div className="section-container text-center">
          <p className="text-accent font-semibold uppercase tracking-wider text-sm mb-3">Shop</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">Books, Courses and Consultations</h1>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">Practical resources from Prof. Olawale Awe, PhD, Founding President of ADA Global Academy.</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container">
          <SectionHeading title="Featured" />
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((p) => <ProductCard key={p.id} product={p} featured />)}
          </div>
          <p className="text-sm text-muted-foreground text-center mt-8 max-w-2xl mx-auto">
            All products are delivered instantly after payment on Selar. International card payments are also available on my Nestuge store:{" "}
            <a href={NESTUGE_STORE} target="_blank" rel="noopener noreferrer" className="text-primary underline">nestuge.com/olawaleawe</a>
          </p>
        </div>
      </section>

      {shopSections.map((s, i) => (
        <section key={s.id} className={`section-padding ${i % 2 === 0 ? "bg-muted" : "bg-background"}`}>
          <div className="section-container">
            <SectionHeading title={s.title} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {s.products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      ))}

      <section className="section-padding bg-background">
        <div className="section-container max-w-xl">
          <div className="card-elevated p-6 text-center">
            <PlayCircle className="text-accent mx-auto mb-3" size={32} aria-hidden="true" />
            <p className="text-accent font-semibold uppercase tracking-wider text-xs mb-2">Coming soon</p>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Python for Data Science: Foundations</h2>
            <p className="text-muted-foreground text-sm mb-4">A video course. Leave your email to hear when it launches.</p>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); notify(); }}>
              <Input type="email" required placeholder="Your email" className="flex-1" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Your email" />
              <Button size="sm" type="submit">Notify me</Button>
            </form>
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="hero" size="lg">
              <a href={SELAR_STORE} target="_blank" rel="noopener noreferrer">See the full store <ExternalLink aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;
