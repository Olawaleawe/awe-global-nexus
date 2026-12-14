import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/shop";

const ProductCard = ({ product, featured = false }: { product: Product; featured?: boolean }) => (
  <article className="card-elevated overflow-hidden flex flex-col">
    {/* Cover image slot: set coverImage in src/data/shop.ts */}
    {product.coverImage ? (
      <div data-cover-slot={product.id} className="aspect-[3/4] w-full overflow-hidden bg-muted border-b border-border">
        <img src={product.coverImage} alt={`Cover of ${product.title}`} loading="lazy" className="h-full w-full object-contain" />
      </div>
    ) : (
      <div data-cover-slot={product.id} className="aspect-[3/4] bg-primary flex items-center justify-center p-6 text-center border-b-4 border-accent">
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

export default ProductCard;
