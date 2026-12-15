import { useState } from "react";
import { Link } from "react-router-dom";
import Media from "@/components/kit/Media";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ACCESSORIES_PRODUCTS } from "@/data/products";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FilterTab = "all" | "in_stock" | "sold_out";

export default function ShopAccessoriesGrid() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");
  const [expanded, setExpanded] = useState(false);

  const inStockCount = ACCESSORIES_PRODUCTS.filter((p) => p.status === "in_stock").length;
  const soldOutCount = ACCESSORIES_PRODUCTS.filter((p) => p.status === "sold_out").length;

  const filtered = ACCESSORIES_PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ? true : filter === "in_stock" ? product.status === "in_stock" : product.status === "sold_out";
    return matchesSearch && matchesFilter;
  });

  const isFilteringOrSearching = search.trim().length > 0 || filter !== "all";
  const displayed = expanded || isFilteringOrSearching ? filtered : filtered.slice(0, 12);

  return (
    <section id="accessories" data-section="accessories" aria-label="Shop Accessories" className="relative bg-background text-foreground py-[var(--section-space)] border-t border-border/40">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-[clamp(2rem,4vw,3.5rem)]">
          <JetexTitle heavy="The Collection" serif="Artful accessories by Atoosa Maleki" />

          <div className="flex items-center gap-2 text-[length:var(--text-label)] tracking-[var(--label-tracking)] text-muted-foreground font-mono bg-card px-3.5 py-1.5 rounded-full border border-border/40 w-fit">
            <span className="inline-block size-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Secure checkout · Free US shipping</span>
          </div>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-[clamp(1.5rem,3vw,2.5rem)] pb-4 border-b border-border/40">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {(["all", "in_stock", "sold_out"] as const).map((tab) => {
              const count = tab === "all" ? ACCESSORIES_PRODUCTS.length : tab === "in_stock" ? inStockCount : soldOutCount;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={cn(
                    "px-4 py-1.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] rounded-full transition-colors font-medium flex items-center gap-1.5",
                    filter === tab
                      ? "bg-foreground text-background font-semibold"
                      : "bg-card text-muted-foreground hover:text-foreground hover:bg-card/80"
                  )}
                >
                  <span>{tab === "all" ? "All" : tab === "in_stock" ? "In Stock" : "Sold Out"}</span>
                  <span className="opacity-75 text-[11px]">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[220px]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search collection..."
              className="w-full bg-card border border-border/60 rounded-full px-4 py-1.5 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {displayed.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--gap)]">
            {displayed.map((product, index) => {
              const isSoldOut = product.status === "sold_out";

              return (
                <ColorBlockReveal
                  key={product.id}
                  flow
                  direction="right"
                  colorClassName="bg-current"
                  delay={(index % 4) * 0.08}
                  className="h-full rounded-[var(--radius-card)]"
                  contentClassName="kit-card flex h-full flex-col overflow-hidden p-4 group transition-all duration-300"
                >
                  <Link
                    to={`/product-page/${product.slug}`}
                    className="flex flex-col h-full group"
                  >
                    {/* Image Well */}
                    <div className="relative aspect-square w-full bg-background/60 rounded-[var(--radius-image)] p-4 flex items-center justify-center overflow-hidden mb-3 border border-border/30 group-hover:border-border transition-colors">
                      <Media
                        src={product.image}
                        alt={`${product.name} - Artful accessory by Atoosa Maleki`}
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      {isSoldOut && (
                        <div className="absolute top-2.5 right-2.5 z-10">
                          <span className="rounded-full bg-foreground/90 text-background px-2.5 py-0.5 text-[10px] font-mono font-medium tracking-widest uppercase">
                            Sold Out
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-1 mt-auto">
                      <h3 className="font-serif text-base md:text-lg font-normal text-foreground transition-colors leading-snug group-hover:text-primary">
                        {product.name}
                      </h3>
                      {product.material && (
                        <p className="text-xs font-sans italic text-muted-foreground line-clamp-1">
                          {product.material}
                        </p>
                      )}
                      <div className="mt-2 pt-2 border-t border-border/30 flex items-center justify-between gap-2">
                        <p className="font-mono text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                          {product.originalPrice ? (
                            <>
                              <span className="line-through text-muted-foreground/60">{product.originalPrice}</span>
                              <span className="text-foreground font-semibold">{product.price}</span>
                            </>
                          ) : (
                            <span className="text-foreground font-semibold">{product.price}</span>
                          )}
                        </p>
                        {!isSoldOut && product.stripeUrl ? (
                          <span className="btn-primary text-[11px] py-1 px-3 rounded-full inline-flex items-center gap-1 group-hover:bg-primary/90 transition-colors">
                            <span>View</span>
                            <svg aria-hidden="true" viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M3.5 3.5h5v5M8.5 3.5l-6 6" />
                            </svg>
                          </span>
                        ) : (
                          <span className="text-[10px] py-0.5 px-2 rounded-full font-mono text-muted-foreground/60 bg-muted/30 uppercase tracking-wider">
                            Sold Out
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </ColorBlockReveal>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground text-xs uppercase tracking-wider font-mono">
            No accessories found matching your criteria.
          </div>
        )}

        {/* Show All Expand Button */}
        {!expanded && !isFilteringOrSearching && filtered.length > 12 && (
          <div className="mt-[clamp(2.5rem,5vw,4rem)] text-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="btn-secondary"
            >
              Show all catalogue ({filtered.length} items)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
