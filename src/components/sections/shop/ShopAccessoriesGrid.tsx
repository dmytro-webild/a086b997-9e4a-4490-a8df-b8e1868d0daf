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
  originalPrice?: string;
  slug: string;
  image: string;
  status: "in_stock" | "sold_out";
  material?: string;
};

const ACCESSORIES_PRODUCTS: AccessoryProduct[] = [
  // First 24 products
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
  },
  {
    id: "hope",
    name: "Hope",
    price: "$80.00",
    slug: "hope",
    image: "https://static.wixstatic.com/media/25a99c_71507baffd5c4df6898a2e75c1340c2a~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "love-rays",
    name: "Love Rays",
    price: "$80.00",
    slug: "love-rays",
    image: "https://static.wixstatic.com/media/25a99c_ec829d0e9d6f474fa4ef3a6f66bed9c8~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "sun-rays",
    name: "Sun Rays",
    price: "$80.00",
    slug: "sun-rays",
    image: "https://static.wixstatic.com/media/25a99c_4beef1c703d54642b64b3d71c40dccce~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "anaar",
    name: "Anaar",
    price: "$80.00",
    slug: "anaar",
    image: "https://static.wixstatic.com/media/25a99c_19733f7edae1474bb7dbe9ce30a75e36~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "amour",
    name: "Amour",
    price: "$80.00",
    slug: "amour",
    image: "https://static.wixstatic.com/media/25a99c_b1a77fafe6dd43c28afb519bd2107048~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "the-rain",
    name: "The Rain",
    price: "$80.00",
    slug: "the-rain",
    image: "https://static.wixstatic.com/media/25a99c_f0d36a8caf47401394bfcf17ede97702~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "zan-woman",
    name: "Zan (Woman)",
    price: "Sold out",
    slug: "zan-woman-1",
    image: "https://static.wixstatic.com/media/25a99c_fc89328132774a31b106c284d7d9321a~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "noor-35",
    name: "Noor",
    price: "$35.00",
    slug: "noor-1",
    image: "https://static.wixstatic.com/media/25a99c_e6312da870ba4fd9919f078eca5dffe4~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "the-leaves",
    name: "The Leaves",
    price: "$95.00",
    slug: "the-leaves",
    image: "https://static.wixstatic.com/media/25a99c_1207ca1236664972b99ced89f336a3a2~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "love-branches",
    name: "Love Branches",
    price: "$95.00",
    slug: "love-branches",
    image: "https://static.wixstatic.com/media/25a99c_33482f38d2bd4ec9969a6928871e8001~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "spring",
    name: "Spring",
    price: "$95.00",
    slug: "spring-1",
    image: "https://static.wixstatic.com/media/25a99c_d1186492a118454abb991adc63820c61~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "tree-of-life-2",
    name: "Tree of Life-2",
    price: "$80.00",
    slug: "tree-of-life-2",
    image: "https://static.wixstatic.com/media/25a99c_bd40c24d83c4475ca4d7a203ebf7586c~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "branches",
    name: "Branches",
    price: "$80.00",
    slug: "branches",
    image: "https://static.wixstatic.com/media/25a99c_e99f75f4e42c4fa2a4d7e5eb98ff6954~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "blooming",
    name: "Blooming",
    price: "$80.00",
    slug: "blooming-1",
    image: "https://static.wixstatic.com/media/25a99c_b10d928421064f99928aba6b19095cfa~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "eshgh",
    name: "Eshgh",
    price: "$80.00",
    slug: "eshgh-1",
    image: "https://static.wixstatic.com/media/25a99c_9b3e5d3d7ba246488e77f32527fab82b~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "the-sun",
    name: "The Sun",
    price: "$80.00",
    slug: "the-sun",
    image: "https://static.wixstatic.com/media/25a99c_95ac288b03b84968b4b2381dbe3a7640~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "tree-of-life-love",
    name: "Tree of Life-Love",
    price: "$80.00",
    slug: "tree-of-life-love",
    image: "https://static.wixstatic.com/media/25a99c_5b4fb99235d14c7daed31133957c81fc~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "free",
    name: "Free",
    price: "$80.00",
    slug: "free",
    image: "https://static.wixstatic.com/media/25a99c_c6eebe1fb0f4444e84b49d64439d52cb~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "love-leads",
    name: "Love Leads (eshgh sar-e khat)",
    price: "$80.00",
    slug: "love-leads-eshgh-sar-e-khat",
    image: "https://static.wixstatic.com/media/25a99c_3617b64d3ec749218c091187553ad550~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "round-aftab",
    name: "Round Aftab",
    price: "Sold out",
    slug: "round-aftab",
    image: "https://static.wixstatic.com/media/25a99c_2d5e2e7d95c440e79e59064c85091427~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "dolate-eshgh",
    name: "Dolate Eshgh",
    price: "Sold out",
    slug: "dolate-eshgh",
    image: "https://static.wixstatic.com/media/25a99c_81387509820441948f24e354ede1a5e3~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "aftab",
    name: "Aftab",
    price: "$80.00",
    slug: "aftab",
    image: "https://static.wixstatic.com/media/25a99c_b6d9b88e1c764e72b96c4f4e3a7c1197~mv2.jpg",
    status: "in_stock",
  },

  // Additional 27 real products
  {
    id: "noor-80",
    name: "Noor",
    price: "$80.00",
    slug: "noor",
    image: "https://static.wixstatic.com/media/25a99c_0263d1868bc242c2bb5b1fd8696d9bbd~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "raha",
    name: "Raha",
    price: "Sold out",
    slug: "raha",
    image: "https://static.wixstatic.com/media/25a99c_066251699e0a44e8b6597c6a0ed60480~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "zan-woman-h",
    name: "Zan/Woman (H)",
    price: "Sold out",
    slug: "zan-woman-h",
    image: "https://static.wixstatic.com/media/25a99c_95985bcb819d45228f75be9b7792e2a0~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "sun-the-spring",
    name: "Sun the Spring",
    price: "$35.00",
    slug: "sun-the-spring",
    image: "https://img.b2bpic.net/free-photo/woman-making-accessories-with-wooden-beads_23-2148264396.jpg",
    status: "in_stock",
  },
  {
    id: "dance-of-light",
    name: "Dance of Light",
    price: "$45.00",
    slug: "dance-of-light",
    image: "https://img.b2bpic.net/free-photo/gua-sha-wooden-items-arrangement_23-2149357128.jpg",
    status: "in_stock",
  },
  {
    id: "nilgoon",
    name: "Nilgoon",
    price: "$45.00",
    slug: "nilgoon",
    image: "https://img.b2bpic.net/free-photo/creative-arrangement-with-wedding-invitations_23-2148243959.jpg",
    status: "in_stock",
  },
  {
    id: "sunlight",
    name: "SunLight",
    price: "$35.00",
    slug: "sunlight",
    image: "https://static.wixstatic.com/media/25a99c_72a4c9e8e63b4c22b9161fa18b059a4a~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "green-peak",
    name: "Green Peak",
    price: "$45.00",
    slug: "pink",
    image: "https://static.wixstatic.com/media/25a99c_1c40822f036348adb1d7afac427e0a38~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "moonlight",
    name: "Moonlight",
    price: "$85.00",
    slug: "moonlight",
    image: "https://static.wixstatic.com/media/25a99c_b088b0694ee945f2ae3b81ebcc8b5ae9~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    price: "$35.00",
    slug: "lucid",
    image: "https://static.wixstatic.com/media/25a99c_0ed9018c195d4aab95d91c9206158cbf~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "transparent",
    name: "Transparent",
    price: "$75.00",
    slug: "transparent",
    image: "https://static.wixstatic.com/media/25a99c_3ed2f91bcc9f461ca745925b542c6eb0~mv2_d_1800_1200_s_2.jpg",
    status: "in_stock",
  },
  {
    id: "golden-breeze",
    name: "Golden Breeze",
    price: "$55.00",
    slug: "golden-breeze",
    image: "https://static.wixstatic.com/media/25a99c_ae9a1cbed707433faca5e354bd4ac3f2~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "soft-rain",
    name: "Soft Rain",
    price: "$55.00",
    slug: "soft-rain",
    image: "https://static.wixstatic.com/media/25a99c_56415b3f17d24f76a9506f7c9b005545~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "warm-leaves",
    name: "Warm Leaves",
    price: "$35.00",
    slug: "warm-leaves",
    image: "https://static.wixstatic.com/media/25a99c_a4a8c07a360f4020b421075e160630fc~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "lucid",
    name: "Lucid",
    price: "$45.00",
    slug: "lucid-1",
    image: "https://static.wixstatic.com/media/25a99c_d465831b4853411e86c5a77a77b87ec7~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "ocean",
    name: "Ocean",
    price: "$35.00",
    slug: "ocean",
    image: "https://static.wixstatic.com/media/25a99c_4cd5ba9e30b24349b1f1c678a0ba9a58~mv2.jpeg",
    status: "in_stock",
  },
  {
    id: "blue-drops",
    name: "Blue Drops",
    price: "$55.00",
    slug: "blue-sparkle",
    image: "https://static.wixstatic.com/media/25a99c_242315e6517749a7a9ef7e75e5a79656~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "blue-sparkle",
    name: "Blue Sparkle",
    price: "$35.00",
    slug: "blue-sparkle-1",
    image: "https://static.wixstatic.com/media/25a99c_38ce62bd8c754cf2b4b3718f6b3c8d48~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "iran-e-man",
    name: "Iran-e-Man",
    price: "Sold out",
    slug: "iran-e-man",
    image: "https://static.wixstatic.com/media/25a99c_f771591727c74d78896170bc9cb4926b~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "bloom",
    name: "Bloom",
    price: "Sold out",
    slug: "bloom",
    image: "https://static.wixstatic.com/media/25a99c_587ac1af4b1b4f68a64aa8836fe856ce~mv2.jpg",
    status: "sold_out",
  },
  {
    id: "iran",
    name: "IRAN",
    price: "$80.00",
    slug: "iran",
    image: "https://static.wixstatic.com/media/25a99c_8666f1c768b4471ba0fd832a50fb00e3~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "orange-ocean",
    name: "Orange Ocean",
    price: "$59.85",
    originalPrice: "$95.00",
    slug: "orange-ocean",
    image: "https://static.wixstatic.com/media/25a99c_f0053fd6a184435cb961c11825c0ca25~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "eternity",
    name: "Eternity",
    price: "$45.00",
    slug: "eternity",
    image: "https://static.wixstatic.com/media/25a99c_7774b19c6a4f4bcf93212aa8c84115b5~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "aleph-sea",
    name: "Aleph Sea",
    price: "$45.00",
    slug: "aleph-sea",
    image: "https://static.wixstatic.com/media/25a99c_9c65683eb4a947d5bba936ed94f9dd51~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "vibrant-dance",
    name: "Vibrant Dance",
    price: "$45.00",
    slug: "aleph-waterfall",
    image: "https://static.wixstatic.com/media/25a99c_2d4e4ce1e3be4f15a715cd99361280d4~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "aleph-waterfall",
    name: "Aleph Waterfall",
    price: "$45.00",
    slug: "aleph-waterfall-1",
    image: "https://static.wixstatic.com/media/25a99c_1910be6d69d24265bea951eb224ab6b6~mv2.jpg",
    status: "in_stock",
  },
  {
    id: "dance-of-color",
    name: "Dance of Color",
    price: "$95.00",
    slug: "dance-of-color",
    image: "https://static.wixstatic.com/media/25a99c_06ce029de04b4e28ae3c13ccefde5b09~mv2.png",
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
                Artful Accessories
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
                  <p className="font-mono text-[length:var(--text-small)] font-medium text-muted-foreground mt-3 flex items-center gap-2">
                    {product.originalPrice ? (
                      <>
                        <span className="line-through text-muted-foreground/60">{product.originalPrice}</span>
                        <span className="text-foreground font-semibold">{product.price}</span>
                      </>
                    ) : (
                      product.price
                    )}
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
