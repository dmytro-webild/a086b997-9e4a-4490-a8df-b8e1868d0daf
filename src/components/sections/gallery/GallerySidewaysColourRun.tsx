import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform, useMotionTemplate, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Artwork = {
  id: string;
  title: string;
  medium: string;
  dimensions: string;
  imageSrc: string;
  imageAlt: string;
  sold?: boolean;
  orientation?: "portrait" | "landscape";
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
    orientation: "landscape",
  },
  {
    id: "amity-with-nature",
    title: "Amity with Nature",
    medium: "mixed media on wood panel",
    dimensions: "48 x 24 x 1.75 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_ec798ba23fac479abd335ad75c4cbaf2~mv2.jpg/v1/fill/w_296,h_601,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Amity-.jpg",
    imageAlt: "Amity with Nature - mixed media on wood panel by Atoosa Maleki",
    orientation: "portrait",
  },
  {
    id: "blue-walk",
    title: "Blue Walk",
    medium: "mixed media on paper",
    dimensions: "30 x 22 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_a79d24be9897485d9709e07450f5b085~mv2_d_1800_2421_s_2.jpeg/v1/fill/w_452,h_609,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/image1%20(1).jpeg",
    imageAlt: "Blue Walk - mixed media on paper by Atoosa Maleki",
    orientation: "portrait",
  },
  {
    id: "dream-walk",
    title: "Dream Walk",
    medium: "mixed media on paper",
    dimensions: "30 x 22 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_24f586bd95a34d1c8d4da55f383c43d1~mv2.jpg/v1/fill/w_486,h_654,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Dream%20Walk-36x30.jpg",
    imageAlt: "Dream Walk - mixed media on paper by Atoosa Maleki",
    orientation: "portrait",
  },
  {
    id: "dancing-dew",
    title: "Dancing Dew",
    medium: "mixed media on paper",
    dimensions: "22 x 30 inches",
    imageSrc:
      "https://static.wixstatic.com/media/25a99c_c1d71c899f81440680777ff556e8f5ec~mv2.jpg/v1/fill/w_673,h_486,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Dancing%20Dew.jpg",
    imageAlt: "Dancing Dew - mixed media on paper by Atoosa Maleki",
    orientation: "landscape",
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
    orientation: "landscape",
  },
];

type GallerySidewaysColourRunProps = {
  items?: Artwork[];
  ariaLabel?: string;
  className?: string;
};

const GallerySidewaysColourRun = ({
  items = REAL_ARTWORKS,
  ariaLabel = "Selected Works",
  className,
}: GallerySidewaysColourRunProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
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

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bgMix = useTransform(scrollYProgress, [0.3, 1], [0, 100]);
  const inkMix = useTransform(scrollYProgress, [0.5, 0.6], [0, 100]);
  usePreloadImages(ref);
  const background = useMotionTemplate`color-mix(in srgb, var(--secondary) ${bgMix}%, transparent)`;
  const color = useMotionTemplate`color-mix(in srgb, var(--secondary-foreground) ${inkMix}%, var(--foreground))`;
  const tone = (reduce ? undefined : { backgroundColor: background, color }) as unknown as MotionStyle;

  return (
    <motion.section
      ref={ref}
      id="gallery"
      aria-label={ariaLabel}
      data-scene
      style={tone}
      className={cn("relative text-foreground py-[var(--section-space)]", className)}
    >
      <div className="mx-auto w-[var(--container)] px-4">
        <div className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center text-center">
          <JetexTitle heavy="SELECTED WORKS" align="center" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {items.map((artwork, i) => (
            <motion.div
              key={artwork.id}
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedArtwork(artwork)}
              className="group cursor-pointer flex flex-col overflow-hidden kit-card border border-border/40 p-4 transition-all duration-300 hover:border-foreground/30 hover:shadow-lg"
            >
              <div className="relative flex h-[300px] sm:h-[350px] w-full items-center justify-center bg-background/50 rounded-[var(--radius-image)] p-3 overflow-hidden">
                <Media
                  src={artwork.imageSrc}
                  alt={artwork.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {artwork.sold && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="rounded-full bg-destructive/15 border border-destructive/30 px-3 py-1 text-[10px] font-mono font-medium tracking-widest uppercase text-destructive">
                      Sold
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-col justify-between">
                <h3 className="font-serif text-[length:var(--text-h3)] font-normal text-foreground group-hover:text-accent transition-colors">
                  {artwork.title}
                </h3>
                <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground capitalize">
                  {artwork.medium}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] text-center pt-8 border-t border-border/30">
          <a
            href="https://www.atoosamaleki.com/orderandchaos"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span className="btn-label">View Complete Collection at atoosamaleki.com</span>
            <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3.5 3.5h5v5M8.5 3.5l-6 6" />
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 md:p-10 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedArtwork.title}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col md:flex-row max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[var(--radius-card)] bg-card text-card-foreground shadow-2xl border border-border"
            >
              <button
                onClick={() => setSelectedArtwork(null)}
                className="absolute right-4 top-4 z-20 flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md transition-colors hover:bg-muted focus:outline-none"
                aria-label="Close detail modal"
              >
                ✕
              </button>

              <div className="flex flex-1 items-center justify-center bg-background/40 p-6 md:p-8 min-h-[260px] max-h-[50vh] md:max-h-[80vh] overflow-hidden">
                <img
                  src={selectedArtwork.imageSrc}
                  alt={selectedArtwork.imageAlt}
                  className="max-h-full max-w-full object-contain rounded-[var(--radius-image)] shadow-md"
                />
              </div>

              <div className="flex w-full md:w-80 flex-col justify-between p-6 md:p-8 bg-card border-t md:border-t-0 md:border-l border-border shrink-0">
                <div className="space-y-4">
                  <div>
                    {selectedArtwork.sold ? (
                      <span className="inline-block rounded-full bg-destructive/15 border border-destructive/30 px-3 py-1 text-xs font-mono font-medium tracking-widest uppercase text-destructive">
                        Sold
                      </span>
                    ) : (
                      <span className="inline-block rounded-full bg-accent/15 border border-accent/30 px-3 py-1 text-xs font-mono font-medium tracking-widest uppercase text-accent">
                        Inquire for availability
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-[length:var(--text-h2)] font-normal text-foreground leading-tight">
                    {selectedArtwork.title}
                  </h3>

                  <div className="space-y-3 pt-3 text-[length:var(--text-body)] text-muted-foreground border-t border-border/40">
                    <div>
                      <span className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-foreground block">Medium</span>
                      <p className="text-foreground/90 capitalize mt-0.5">{selectedArtwork.medium}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-foreground block">Dimensions</span>
                      <p className="text-foreground/90 mt-0.5">{selectedArtwork.dimensions}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-foreground block">Status</span>
                      <p className="text-foreground/90 mt-0.5">
                        {selectedArtwork.sold ? "SOLD" : "Available"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-border/50">
                  {!selectedArtwork.sold ? (
                    <a
                      href={`mailto:atoosarty@gmail.com?subject=${encodeURIComponent(`Inquiry about ${selectedArtwork.title}`)}`}
                      className="btn-primary w-full text-center inline-flex items-center justify-center"
                    >
                      <span className="btn-label">Inquire for Availability</span>
                    </a>
                  ) : (
                    <div className="text-center py-3 px-4 rounded-[var(--radius-button)] bg-muted text-muted-foreground text-xs font-mono uppercase tracking-wider">
                      Piece Sold
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default GallerySidewaysColourRun;
