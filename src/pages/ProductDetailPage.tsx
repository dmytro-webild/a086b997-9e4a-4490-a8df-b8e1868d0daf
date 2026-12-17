import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductByKey } from "@/data/products";
import Media from "@/components/kit/Media";

export default function ProductDetailPage() {
  const { key } = useParams<{ key: string }>();
  const productData = key ? getProductByKey(key) : null;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const images = productData?.images ?? [];
  const product = productData?.product;

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImageIndex(0);
    setIsLightboxOpen(false);
    if (product?.name) {
      document.title = `${product.name} | Atoosa Maleki`;
    }
  }, [key, product?.name]);

  const handleNextImage = useCallback(() => {
    if (images.length > 1) {
      setSelectedImageIndex((prev) => (prev + 1) % images.length);
    }
  }, [images.length]);

  const handlePrevImage = useCallback(() => {
    if (images.length > 1) {
      setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  }, [images.length]);

  // Keyboard controls for Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        handleNextImage();
      } else if (e.key === "ArrowLeft") {
        handlePrevImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, handleNextImage, handlePrevImage]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="font-serif text-3xl md:text-4xl font-normal text-foreground mb-4">
          Accessory Not Found
        </h1>
        <p className="text-muted-foreground font-mono text-sm mb-8 max-w-md">
          The requested item could not be found in our collection.
        </p>
        <Link to="/#accessories" className="btn-primary">
          Back to collection
        </Link>
      </div>
    );
  }

  const isSoldOut = product.status === "sold_out";

  return (
    <div className="bg-background text-foreground py-[var(--section-space)] min-h-[80vh]">
      <div className="mx-auto w-[var(--container)]">
        {/* Navigation / Breadcrumb */}
        <div className="mb-8 flex items-center justify-between border-b border-border/40 pb-4">
          <Link
            to="/#accessories"
            className="inline-flex items-center gap-2 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground hover:text-foreground transition-colors group"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M10 3.5L4.5 8l5.5 4.5" />
            </svg>
            <span>Back to collection</span>
          </Link>

          <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground/80">
            <span className="inline-block size-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Free US shipping</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Main Uncropped Image Display */}
            <div className="relative group aspect-square w-full bg-card/60 rounded-[var(--radius-card)] p-6 md:p-10 flex items-center justify-center border border-border/50 overflow-hidden shadow-sm">
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="w-full h-full flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-[var(--radius-image)] cursor-zoom-in"
                title="Click to view fullscreen zoom"
                aria-label={`View enlarged photo of ${product.name}`}
              >
                <Media
                  src={images[selectedImageIndex] || product.image}
                  alt={`${product.name} - Photo ${selectedImageIndex + 1}`}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              {/* Lightbox Zoom Trigger Badge */}
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute bottom-4 right-4 bg-background/90 hover:bg-background text-foreground backdrop-blur-md border border-border/80 px-3 py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5 shadow-sm transition-all opacity-85 group-hover:opacity-100"
                aria-label="Zoom image"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zm4-1l3.5 3.5" />
                </svg>
                <span>Zoom</span>
              </button>

              {isSoldOut && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="rounded-full bg-foreground text-background px-3 py-1 text-xs font-mono font-medium tracking-widest uppercase">
                    Sold Out
                  </span>
                </div>
              )}
            </div>

            {/* Clickable Thumbnail Gallery */}
            {images.length > 0 && (
              <div className="flex items-center gap-3 pt-2">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative aspect-square size-20 md:size-24 rounded-[var(--radius-image)] bg-card/60 p-2 border transition-all overflow-hidden flex items-center justify-center ${
                      selectedImageIndex === idx
                        ? "border-foreground ring-2 ring-foreground/20 scale-[1.02]"
                        : "border-border/60 hover:border-border opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`Select gallery photo ${idx + 1} of ${product.name}`}
                  >
                    <Media
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Purchase CTA */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Atoosa Maleki Collection
                </span>
                <span className="text-muted-foreground/40">•</span>
                <span
                  className={`font-mono text-[11px] uppercase tracking-wider font-medium ${
                    isSoldOut ? "text-amber-700/90 dark:text-amber-400" : "text-emerald-700 dark:text-emerald-400"
                  }`}
                >
                  {isSoldOut ? "Sold Out" : "In Stock"}
                </span>
              </div>

              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-foreground leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 mt-1">
                {product.originalPrice ? (
                  <>
                    <span className="font-mono text-xl md:text-2xl font-normal text-muted-foreground line-through">
                      {product.originalPrice}
                    </span>
                    <span className="font-mono text-2xl md:text-3xl font-semibold text-foreground">
                      {product.price}
                    </span>
                  </>
                ) : (
                  <span className="font-mono text-2xl md:text-3xl font-semibold text-foreground">
                    {product.price}
                  </span>
                )}
              </div>
            </div>

            {/* Description & Materials */}
            {product.material && (
              <div className="flex flex-col gap-1 py-4 border-y border-border/40 text-[length:var(--text-body)] text-muted-foreground">
                <span className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                  Material & Details
                </span>
                <p className="font-sans italic text-foreground/90">
                  {product.material}
                </p>
              </div>
            )}

            {/* Purchase / Availability Action */}
            <div className="flex flex-col gap-3 pt-2">
              {!isSoldOut && product.stripeUrl ? (
                <>
                  <a
                    href={product.stripeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full py-4 text-center justify-center text-base font-mono uppercase tracking-wider flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Buy now</span>
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h8v8M12 4L4 12" />
                    </svg>
                  </a>

                  <a
                    href={`mailto:atoosarty@gmail.com?subject=${encodeURIComponent(`Inquiry regarding ${product.name}`)}`}
                    className="text-xs font-mono text-center text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors pt-1"
                  >
                    Questions? Inquire by email (atoosarty@gmail.com)
                  </a>

                  <div className="flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground pt-1">
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2.5 8.5l3.5 3.5 7.5-7.5" />
                    </svg>
                    <span>Free US shipping • Secure checkout</span>
                  </div>
                </>
              ) : !isSoldOut ? (
                <>
                  <a
                    href={`mailto:atoosarty@gmail.com?subject=${encodeURIComponent(`Inquiry regarding ${product.name}`)}`}
                    className="btn-primary w-full py-4 text-center justify-center text-base font-mono uppercase tracking-wider flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Inquire by email</span>
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h8v8M12 4L4 12" />
                    </svg>
                  </a>

                  <div className="flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground pt-1">
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2.5 8.5l3.5 3.5 7.5-7.5" />
                    </svg>
                    <span>Free US shipping • Direct inquiry</span>
                  </div>
                </>
              ) : (
                <div className="w-full py-4 px-6 rounded-full bg-muted/40 border border-border/60 text-center font-mono text-sm uppercase tracking-wider text-muted-foreground/80 cursor-not-allowed select-none">
                  Sold out
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Zoom view of ${product.name}`}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-between p-4 md:p-8 animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Header controls inside Lightbox */}
          <div className="w-full max-w-6xl flex items-center justify-between text-white/90 z-10">
            <div className="font-mono text-xs uppercase tracking-widest">
              {product.name} ({selectedImageIndex + 1} / {images.length})
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLightboxOpen(false);
              }}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Close zoom modal (Press Escape)"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Main Zoomed Image */}
          <div
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedImageIndex] || product.image}
              alt={`${product.name} enlarged view`}
              className="max-h-[82vh] max-w-full object-contain select-none shadow-2xl rounded-lg"
            />

            {/* Navigation Arrows if multiple images */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevImage();
                  }}
                  className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Previous image"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextImage();
                  }}
                  className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Next image"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Footer instruction in Lightbox */}
          <div className="text-xs font-mono text-white/60 tracking-wider">
            Use Left/Right arrows to navigate • Press Esc or click outside to exit
          </div>
        </div>
      )}
    </div>
  );
}
