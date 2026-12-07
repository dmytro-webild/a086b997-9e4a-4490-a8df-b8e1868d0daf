import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Artwork = {
  id: string;
  title: string;
  medium: string;
  dimensions: string;
  imageSrc: string;
  imageAlt: string;
  sold?: boolean;
};

const REAL_ARTWORKS: Artwork[] = [
  {
    id: "blue-garden",
    title: "Blue Garden",
    medium: "mixed media on paper",
    dimensions: "22 x 30 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_cd39c941eb7d43ca9ece4d6e295e0f77~mv2.jpg/v1/fill/w_600,h_461,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Blue%20Garden-11.jpg?_wi=2",
    imageAlt: "Blue Garden - mixed media on paper by Atoosa Maleki",
  },
  {
    id: "amity-with-nature",
    title: "Amity with Nature",
    medium: "mixed media on wood panel",
    dimensions: "48 x 24 x 1.75 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_ec798ba23fac479abd335ad75c4cbaf2~mv2.jpg/v1/fill/w_296,h_601,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Amity-.jpg",
    imageAlt: "Amity with Nature - mixed media on wood panel by Atoosa Maleki",
  },
  {
    id: "blue-walk",
    title: "Blue Walk",
    medium: "mixed media on paper",
    dimensions: "30 x 22 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_a79d24be9897485d9709e07450f5b085~mv2_d_1800_2421_s_2.jpeg/v1/fill/w_452,h_609,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/image1%20(1).jpeg",
    imageAlt: "Blue Walk - mixed media on paper by Atoosa Maleki",
  },
  {
    id: "dream-walk",
    title: "Dream Walk",
    medium: "mixed media on paper",
    dimensions: "30 x 22 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_24f586bd95a34d1c8d4da55f383c43d1~mv2.jpg/v1/fill/w_486,h_654,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Dream%20Walk-36x30.jpg",
    imageAlt: "Dream Walk - mixed media on paper by Atoosa Maleki",
  },
  {
    id: "dancing-dew",
    title: "Dancing Dew",
    medium: "mixed media on paper",
    dimensions: "22 x 30 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_c1d71c899f81440680777ff556e8f5ec~mv2.jpg/v1/fill/w_673,h_486,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Dancing%20Dew.jpg",
    imageAlt: "Dancing Dew - mixed media on paper by Atoosa Maleki",
  },
  {
    id: "spring",
    title: "Spring",
    medium: "mixed media on paper",
    dimensions: "22 x 30 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_c2ba6a77998646898fe48204d57f644e~mv2.jpg/v1/fill/w_665,h_495,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Spring-30x36.jpg",
    imageAlt: "Spring - mixed media on paper by Atoosa Maleki (Sold)",
    sold: true,
  },
];

type GallerySidewaysColourRunProps = {
  items?: Artwork[];
  statement?: string;
  statementEmphasis?: string[];
  ariaLabel?: string;
  className?: string;
};

const GallerySidewaysColourRun = ({
  items = REAL_ARTWORKS,
  ariaLabel,
  className,
}: GallerySidewaysColourRunProps) => {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedArtwork(null);
      }
    };
    if (selectedArtwork) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedArtwork]);

  return (
    <section
      id="gallery"
      aria-label={ariaLabel ?? "Selected Works"}
      className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto w-[var(--container)] px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Selected Artworks
          </p>
          <JetexTitle heavy="Order &" serif="Chaos Collection." align="center" />
          <p className="mt-4 max-w-xl mx-auto text-[length:var(--text-body)] text-muted-foreground">
            Explore original paintings by Atoosa Maleki. Click any artwork to view full details and inquire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {items.map((artwork) => (
            <motion.div
              key={artwork.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedArtwork(artwork)}
              className="group cursor-pointer flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/60 p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative flex h-[320px] sm:h-[380px] w-full items-center justify-center bg-background/50 rounded-[var(--radius-image)] p-4 overflow-hidden border border-border/30">
                <img
                  src={artwork.imageSrc}
                  alt={artwork.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute top-3 right-3">
                  {artwork.sold ? (
                    <span className="rounded-full bg-destructive/10 border border-destructive/20 px-3 py-1 text-[10px] font-semibold tracking-widest uppercase text-destructive">
                      Sold
                    </span>
                  ) : (
                    <span className="rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-[10px] font-semibold tracking-widest uppercase text-accent">
                      Inquire for availability
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-serif text-[length:var(--text-h3)] font-normal text-foreground group-hover:text-accent transition-colors">
                    {artwork.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground capitalize">
                    {artwork.medium}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{artwork.dimensions}</span>
                  <span className="font-medium text-foreground underline group-hover:text-accent">
                    {artwork.sold ? "View details" : "Inquire →"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center pt-8 border-t border-border/50">
          <p className="text-[length:var(--text-body)] text-muted-foreground mb-4">
            Looking for more pieces? View the full catalog of works.
          </p>
          <a
            href="https://www.atoosamaleki.com/orderandchaos"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 px-6 py-3"
          >
            <span>View Complete Collection at atoosamaleki.com</span>
            <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArtwork(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 md:p-10 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedArtwork.title}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col md:flex-row max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[var(--radius-card)] bg-background text-foreground shadow-2xl border border-border"
            >
              <button
                onClick={() => setSelectedArtwork(null)}
                className="absolute right-4 top-4 z-20 flex size-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-colors hover:bg-muted focus:outline-none"
                aria-label="Close detail modal"
              >
                ✕
              </button>

              <div className="flex flex-1 items-center justify-center bg-card p-6 md:p-8 min-h-[280px] max-h-[50vh] md:max-h-[80vh] overflow-hidden">
                <img
                  src={selectedArtwork.imageSrc}
                  alt={selectedArtwork.imageAlt}
                  className="max-h-full max-w-full object-contain rounded-[var(--radius-image)] shadow-md"
                />
              </div>

              <div className="flex w-full md:w-80 flex-col justify-between p-6 md:p-8 bg-background border-t md:border-t-0 md:border-l border-border shrink-0">
                <div className="space-y-4">
                  <div>
                    {selectedArtwork.sold ? (
                      <span className="inline-block rounded-full bg-destructive/10 border border-destructive/20 px-3 py-1 text-xs font-semibold tracking-widest uppercase text-destructive">
                        Sold
                      </span>
                    ) : (
                      <span className="inline-block rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-semibold tracking-widest uppercase text-accent">
                        Inquire for availability
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-[length:var(--text-h2)] font-normal text-foreground leading-tight">
                    {selectedArtwork.title}
                  </h3>

                  <div className="space-y-3 pt-2 text-sm text-muted-foreground border-t border-border/40">
                    <div>
                      <span className="font-medium text-foreground uppercase tracking-wider text-[11px] block">Medium</span>
                      <p className="text-foreground/90 capitalize mt-0.5">{selectedArtwork.medium}</p>
                    </div>
                    <div>
                      <span className="font-medium text-foreground uppercase tracking-wider text-[11px] block">Dimensions</span>
                      <p className="text-foreground/90 mt-0.5">{selectedArtwork.dimensions}</p>
                    </div>
                    <div>
                      <span className="font-medium text-foreground uppercase tracking-wider text-[11px] block">Availability</span>
                      <p className="text-foreground/90 mt-0.5">
                        {selectedArtwork.sold ? "SOLD" : "Inquire for availability"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-border/50">
                  {!selectedArtwork.sold ? (
                    <a
                      href={`mailto:atoosarty@gmail.com?subject=${encodeURIComponent(`Inquiry about ${selectedArtwork.title}`)}`}
                      className="btn-primary w-full text-center inline-block py-3 px-6 rounded-[var(--radius-button)] text-sm font-medium"
                    >
                      Inquire for Availability
                    </a>
                  ) : (
                    <div className="text-center py-3 px-4 rounded-[var(--radius-button)] bg-muted text-muted-foreground text-xs font-medium uppercase tracking-wider">
                      Piece Sold
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySidewaysColourRun;
