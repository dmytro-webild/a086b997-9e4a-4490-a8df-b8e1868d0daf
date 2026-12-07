import { useEffect, useRef } from "react";
import { easeOut, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type HeroButton = { text: string; href: string };
type HeroImage = { src: string; alt: string };

type HeroProps = {
  eyebrow?: string;
  title?: string;
  serifTitle?: string;
  primaryButton?: HeroButton;
  secondaryButton?: HeroButton;
  imageSrc?: string;
  imageAlt?: string;
  images?: HeroImage[];
  marquee?: string[];
  signaturePaths?: string[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const DEFAULT_SIGNATURE = [
  "M 40 70 Q 70 20 100 60 T 160 50 Q  T 320 40 Q ",
];

const DEFAULT_HERO_IMAGES: HeroImage[] = [
  {
    src: "https://static.wixstatic.com/media/25a99c_b1310de4cf6544768973316457a57ed2~mv2.jpg",
    alt: "Bird-Song accessory by Atoosa Maleki",
  },
  {
    src: "https://static.wixstatic.com/media/25a99c_ec55d19c69b940e9bc95e40c607dd653~mv2.jpg",
    alt: "Cypress accessory by Atoosa Maleki",
  },
  {
    src: "https://static.wixstatic.com/media/25a99c_71507baffd5c4df6898a2e75c1340c2a~mv2.jpg",
    alt: "Hope accessory by Atoosa Maleki",
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const MarqueeRow = ({ text, serif, reverse, still }: { text: string; serif: boolean; reverse: boolean; still: boolean }) => (
  <motion.div
    animate={still ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
    transition={{ duration: 46, ease: "linear", repeat: Infinity }}
    className="flex w-max will-change-transform"
  >
    {Array.from({ length: 4 }, (_, i) => (
      <p
        key={i}
        className={cn(
          "shrink-0 whitespace-nowrap pr-[0.35em] uppercase leading-[0.92] tracking-[-0.01em]",
          serif ? "font-serif font-normal text-muted-foreground/40" : "font-sans font-[800] text-foreground/15 [font-stretch:78%]",
        )}
      >
        {text} ·
      </p>
    ))}
  </motion.div>
);

export default function HeroShrinkSignedCard({
  eyebrow = "",
  title = "Atoosa Maleki",
  serifTitle = "Artful accessories",
  primaryButton = { text: "Shop Accessories", href: "#accessories" },
  secondaryButton,
  imageSrc,
  imageAlt,
  images,
  marquee = ["Atoosa Maleki", "Artful Accessories"],
  signaturePaths = DEFAULT_SIGNATURE,
  introDelay = 0,
  ariaLabel = "Introduction",
  className,
}: HeroProps) {
  const heroImages = images && images.length > 0
    ? images
    : imageSrc
      ? [{ src: imageSrc, alt: imageAlt ?? "Accessory by Atoosa Maleki" }]
      : DEFAULT_HERO_IMAGES;

  const reduce = useReducedMotion() ?? false;
  const track = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const still = useMotionValue(0);
  const progress = reduce ? still : scrollYProgress;
  const desktop = useMotionValue(1);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 880px)");
    const sync = () => desktop.set(mq.matches ? 1 : 0);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [desktop]);

  const shrink = useTransform(progress, (v) => easeOut(clamp01(v / 0.85)));
  const scale = useTransform([shrink, desktop], ([s, d]: number[]) => 1 - s * (d ? 0.66 : 0.28));
  const crop = useTransform([shrink, desktop], ([s, d]: number[]) => s * (d ? 0 : 26));
  const clip = useMotionTemplate`inset(${crop}% 0% ${crop}% 0%)`;
  const shade = useTransform(progress, (v) => 1 - clamp01(v / 0.4));
  const contentOpacity = useTransform(progress, (v) => 1 - clamp01(v / 0.18));
  const contentY = useTransform(progress, (v) => `${clamp01(v / 0.18) * -3}rem`);
  const contentEvents = useTransform(contentOpacity, (v) => (v < 0.05 ? "none" : "auto"));
  const draw = useTransform(progress, (v) => clamp01((v - 0.45) / 0.5));
  const rowsOpacity = useTransform(progress, (v) => clamp01((v - 0.08) / 0.3));
  const drift = useTransform(progress, [0, 1], ["0%", "-12%"]);
  const driftBack = useTransform(progress, [0, 1], ["-12%", "0%"]);

  const rows = marquee.filter(Boolean).slice(0, 2);

  return (
    <section ref={track} aria-label={ariaLabel} className={cn("relative bg-background text-foreground", reduce ? "h-svh" : "h-[170svh]", className)}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {rows.length > 0 && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: reduce ? 0 : rowsOpacity }}
            className="absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 flex-col gap-[0.12em] text-[length:min(calc(var(--text-display)*1.05),15svh)] lg:text-[length:min(calc(var(--text-display)*1.35),17svh)]"
          >
            <motion.div style={{ x: drift }}>
              <MarqueeRow text={rows[0]} serif reverse={false} still={reduce} />
            </motion.div>
            <motion.div style={{ x: driftBack }}>
              <MarqueeRow text={rows[1] ?? rows[0]} serif={false} reverse still={reduce} />
            </motion.div>
          </motion.div>
        )}

        <motion.div style={{ scale, clipPath: clip }} className="absolute inset-0 z-10 origin-center overflow-hidden rounded-[var(--radius-card)] will-change-transform bg-card border border-border/40">
          <div className="absolute inset-0 size-full p-3 sm:p-5 md:p-8 flex gap-2 sm:gap-4 md:gap-6">
            {heroImages.map((img, idx) => (
              <div
                key={idx}
                className="relative flex-1 h-full min-w-0 overflow-hidden rounded-[var(--radius-card)] bg-background/50 border border-border/30 flex items-center justify-center p-2 sm:p-4 md:p-6"
              >
                <MotionMedia
                  src={img.src}
                  alt={img.alt}
                  decoding="async"
                  initial={reduce ? false : { scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.6, ease: EXPO_OUT, delay: introDelay + idx * 0.1 }}
                  className="size-full object-contain pointer-events-none select-none"
                />
              </div>
            ))}
          </div>
          <motion.div aria-hidden="true" style={{ opacity: shade }} className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent pointer-events-none" />
          {signaturePaths.length > 0 && (
            <svg aria-hidden="true" viewBox="0 0 400 120" fill="none" className="absolute left-1/2 top-1/2 w-[84%] -translate-x-1/2 -translate-y-1/2 text-primary/40 pointer-events-none">
              {signaturePaths.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  style={{ pathLength: draw, opacity: draw }}
                />
              ))}
            </svg>
          )}
        </motion.div>

        <motion.div
          style={{ opacity: contentOpacity, y: contentY, pointerEvents: contentEvents }}
          className="absolute inset-x-0 bottom-0 z-20 pb-[clamp(2rem,5svh,3.5rem)] text-foreground"
        >
          <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,2.5rem)] lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 lg:max-w-[62%]">
              {eyebrow && (
                <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={introDelay + 0.1} inViewMargin="0px" className="mb-[clamp(0.75rem,1.5vw,1.25rem)] w-fit max-w-full">
                  <p className="text-[length:var(--text-label)] font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground">{eyebrow}</p>
                </ColorBlockReveal>
              )}
              {title && (
                <JetexTitle as="h1" heavy={title} serif={serifTitle} delay={introDelay + 0.25} inViewMargin="0px" className="text-balance text-[length:calc(var(--text-display)*1.2)] leading-[0.86]" />
              )}
            </div>
            {(primaryButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.5 }}
                className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:pb-[0.4rem]"
              >
                {primaryButton && (
                  <div className="flex">
                    <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary" />
                  </div>
                )}
                {secondaryButton && (
                  <div className="flex">
                    <CharacterStaggerButton unstyled text={secondaryButton.text} href={secondaryButton.href} className="btn-secondary" />
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
