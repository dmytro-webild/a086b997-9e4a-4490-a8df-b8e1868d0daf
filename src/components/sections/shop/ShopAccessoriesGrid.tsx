import { useState } from "react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import JetexTitle from "@/components/kit/JetexTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AccessoryProduct = {
  id: string;
  name: string;
  price: string;
  slug: string;
  image: string;
  status: "in_stock" | "sold_out";
  material?: string;
};

const ACCESSORIES_PRODUCTS: AccessoryProduct[] = [
  {
    id: "bird-song",
    name: "Bird-Song",
    price: "$80.00",
    slug: "bird-song",
    image: "https://static.wixstatic.com/media/25a99c_b1310de4cf6544768973316457a57ed2~mv2.jpg",
    status: "in_stock",
    material: "Brass & Silk - with Rumi poem",
  },
  {
    id: "cypress",
    name: "Cypress",
    price: "$80.00",
    slug: "cypress",
    image: "https://static.wixstatic.com/media/25a99c_ec55d19c69b940e9bc95e40c607dd653~mv2.jpg",
    status: "in_stock",
    material: "Brass & Silk - with Rumi poem",
  },
  {
    id: "hope",
    name: "Hope",
    price: "$80.00",
    slug: "hope",
    image: "https://static.wixstatic.com/media/25a99c_71507baffd5c4df6898a2e75c1340c2a~mv2.jpg",
    status: "in_stock",
    material: "Brass & Silk - with Rumi poem",
  },
  {
    id: "love-rays",
    name: "Love Rays",
    price: "$80.00",
    slug: "love-rays",
    image: "https://static.wixstatic.com/media/25a99c_f20b0e14934143dd86726998c4a68822~mv2.jpg",
    status: "in_stock",
    material: "Brass & Silk - with Rumi poem",
  },
  {
    id: "sun-rays",
    name: "Sun Rays",
    price: "$80.00",
    slug: "sun-rays",
    image: "https://static.wixstatic.com/media/25a99c_f06811bbbc81443499c43d2c4a07af12~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "anaar",
    name: "Anaar",
    price: "$80.00",
    slug: "anaar",
    image: "https://static.wixstatic.com/media/25a99c_cf614b2340534dc5bc9c0a758f9efd31~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "amour",
    name: "Amour",
    price: "$80.00",
    slug: "amour",
    image: "https://static.wixstatic.com/media/25a99c_ec829d0e9d6f474fa4ef3a6f66bed9c8~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "the-rain",
    name: "The Rain",
    price: "$80.00",
    slug: "the-rain",
    image: "https://static.wixstatic.com/media/25a99c_12fd85bc7ad74547a648232b34d8c781~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "zan-woman",
    name: "Zan (Woman)",
    price: "Out of stock",
    slug: "zan-woman",
    image: "https://static.wixstatic.com/media/25a99c_4beef1c703d54642b64b3d71c40dccce~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "noor",
    name: "Noor",
    price: "$35.00",
    slug: "noor",
    image: "https://static.wixstatic.com/media/25a99c_3fd70e7c28004fe685e0d03f45faaf76~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "the-leaves",
    name: "The Leaves",
    price: "$95.00",
    slug: "the-leaves",
    image: "https://static.wixstatic.com/media/25a99c_19733f7edae1474bb7dbe9ce30a75e36~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "love-branches",
    name: "Love Branches",
    price: "$95.00",
    slug: "love-branches",
    image: "https://static.wixstatic.com/media/25a99c_ebb587f3332f47fca3649eecd1a2f005~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "spring",
    name: "Spring",
    price: "$95.00",
    slug: "spring",
    image: "https://static.wixstatic.com/media/25a99c_b1a77fafe6dd43c28afb519bd2107048~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "tree-of-life-2",
    name: "Tree of Life-2",
    price: "$80.00",
    slug: "tree-of-life-2",
    image: "https://static.wixstatic.com/media/25a99c_631d6f61b6194cdf9c2920908f16b1f8~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "branches",
    name: "Branches",
    price: "$80.00",
    slug: "branches",
    image: "https://static.wixstatic.com/media/25a99c_f0d36a8caf47401394bfcf17ede97702~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "blooming",
    name: "Blooming",
    price: "$80.00",
    slug: "blooming",
    image: "https://static.wixstatic.com/media/25a99c_3f181b5770444569b195cfcdcf403454~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "eshgh",
    name: "Eshgh",
    price: "$80.00",
    slug: "eshgh",
    image: "https://static.wixstatic.com/media/25a99c_fc89328132774a31b106c284d7d9321a~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "the-sun",
    name: "The Sun",
    price: "$80.00",
    slug: "the-sun",
    image: "https://static.wixstatic.com/media/25a99c_fbcd1b1af32843bab4414298c62315b4~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "tree-of-life-love",
    name: "Tree of Life-Love",
    price: "$80.00",
    slug: "tree-of-life-love",
    image: "https://static.wixstatic.com/media/25a99c_e6312da870ba4fd9919f078eca5dffe4~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "free",
    name: "Free",
    price: "$80.00",
    slug: "free",
    image: "https://static.wixstatic.com/media/25a99c_f442602cd8b745b2aace1dd0820608bd~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "reflection",
    name: "Reflection",
    price: "$80.00",
    slug: "reflection",
    image: "https://static.wixstatic.com/media/25a99c_1207ca1236664972b99ced89f336a3a2~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "rhythm",
    name: "Rhythm",
    price: "$80.00",
    slug: "rhythm",
    image: "https://static.wixstatic.com/media/25a99c_9ceae65de34b4e59896cc72aadd80e1c~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "solitude",
    name: "Solitude",
    price: "$80.00",
    slug: "solitude",
    image: "https://static.wixstatic.com/media/25a99c_33482f38d2bd4ec9969a6928871e8001~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "harmony",
    name: "Harmony",
    price: "$80.00",
    slug: "harmony",
    image: "https://static.wixstatic.com/media/25a99c_4f4f06626c09461fb541330a73c0e798~mv2.jpg",
    status: "in_stock",
  },
];

type FilterTab = "all" | "in_stock" | "sold_out";

export default function ShopAccessoriesGrid() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");
  const [expanded, setExpanded] = useState(false);

  const filtered = ACCESSORIES_PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ? true : filter === "in_stock" ? product.status === "in_stock" : product.status === "sold_out";
    return matchesSearch && matchesFilter;
  });

  const isFilteringOrSearching = search.trim().length > 0 || filter !== "all";
  const displayed = expanded || isFilteringOrSearching ? filtered : filtered.slice(0, 8);

  return (
    <section aria-label="Shop Accessories" className="relative text-foreground py-[var(--section-space)] bg-background border-b border-border/30">
      <div className="mx-auto w-[var(--container)] px-4">
        <Reveal variant="up">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-[clamp(2.5rem,4vw,3.5rem)]">
            <div className="flex flex-col items-start">
              <p className="text-[length:var(--text-label)] font-mono font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-3">
                Handcrafted Accessories
              </p>
              <JetexTitle heavy="SHOP ACCESSORIES" />
              <p className="text-[length:var(--text-small)] font-mono text-muted-foreground mt-3">
                Purchases are completed in Atoosa’s existing shop.
              </p>
            </div>
            <a
              href="https://www.atoosamaleki.com/shop-accessories"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-fit shrink-0"
            >
              <span className="btn-label">Browse original shop</span>
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 ml-2 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3.5 3.5h5v5M8.5 3.5l-6 6" />
              </svg>
            </a>
          </div>
        </Reveal>

        {/* Filter and Search Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/40">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {(["all", "in_stock", "sold_out"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={cn(
                  "px-4 py-1.5 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] rounded-full transition-all duration-[var(--dur-fast)]",
                  filter === tab
                    ? "bg-foreground text-background font-semibold"
                    : "bg-card text-muted-foreground hover:text-foreground hover:bg-card/80 border border-border/40"
                )}
              >
                {tab === "all" ? "All" : tab === "in_stock" ? "In Stock" : "Sold Out"}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search accessories..."
              className="w-full bg-card border border-border/40 rounded-full px-4 py-2 text-[length:var(--text-small)] font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/60 transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {displayed.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)]">
            {displayed.map((product) => (
              <a
                key={product.id}
                href={`https://www.atoosamaleki.com/product-page/${product.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden kit-card border border-border/40 p-4 transition-all duration-300 hover:border-foreground/30 hover:shadow-lg rounded-[var(--radius-card)]"
              >
                <div className="relative flex aspect-square w-full items-center justify-center bg-background/50 rounded-[var(--radius-image)] p-3 overflow-hidden mb-4">
                  <Media
                    src={product.image}
                    alt={`${product.name} - Artful accessory by Atoosa Maleki`}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {product.status === "sold_out" && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="rounded-full bg-destructive/15 border border-destructive/30 px-2.5 py-0.5 text-[10px] font-mono font-medium tracking-widest uppercase text-destructive">
                        Sold Out
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col flex-grow justify-between gap-1">
                  <div>
                    <h3 className="font-serif text-[length:var(--text-h3)] font-normal text-foreground group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    {product.material && (
                      <p className="mt-1 text-[length:var(--text-small)] font-sans italic text-muted-foreground/80">
                        {product.material}
                      </p>
                    )}
                  </div>
                  <p className="font-mono text-[length:var(--text-small)] font-medium text-muted-foreground mt-3">
                    {product.price}
                  </p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground font-mono text-xs">
            No accessories found matching your criteria.
          </div>
        )}

        {/* Show All expand button */}
        {!expanded && !isFilteringOrSearching && filtered.length > 8 && (
          <div className="mt-12 text-center pt-4">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="btn-secondary"
            >
              <span className="btn-label">Show all catalogue ({filtered.length} items)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
