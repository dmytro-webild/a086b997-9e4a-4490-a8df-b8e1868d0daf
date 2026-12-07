import { useEffect, useRef } from "react";
import { easeOut, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type HeroButton = { text: string; href: string };

type HeroShrinkSignedCardProps = {
  eyebrow?: string;
  title?: string;
  serifTitle?: string;
  primaryButton?: HeroButton;
  secondaryButton?: HeroButton;
  imageSrc?: string;
  imageAlt?: string;
  marquee?: string[];
  signaturePaths?: string[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const HeroShrinkSignedCard = ({
  eyebrow = "Find Order in Chaos",
  title = "Atoosa Maleki",
  serifTitle = "Mixed media artist",
  primaryButton = { text: "Explore gallery", href: "#gallery" },
  secondaryButton,
  imageSrc = "https://static.wixstatic.com/media/25a99c_cd39c941eb7d43ca9ece4d6e295e0f77~mv2.jpg/v1/fill/w_600,h_461,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Blue%20Garden-11.jpg",
  imageAlt = "Blue Garden - original mixed media painting by Atoosa Maleki",
  signaturePaths = [],
  introDelay = 0,
  ariaLabel = "Introduction",
  className,
}: HeroShrinkSignedCardProps) => {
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

  return (
    <section ref={track} aria-label={ariaLabel} className={cn("relative text-foreground", reduce ? "h-svh" : "h-[170svh]", className)}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ scale, clipPath: clip }} className="absolute inset-0 z-10 origin-center overflow-hidden will-change-transform">
          <MotionMedia
            src={imageSrc}
            alt={imageAlt}
            decoding="async"
            initial={reduce ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: EXPO_OUT, delay: introDelay }}
            className="absolute inset-0 size-full object-cover object-[50%_35%]"
          />
          <motion.div aria-hidden="true" style={{ opacity: shade }} className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
          {signaturePaths.length > 0 && (
            <svg aria-hidden="true" viewBox="0 0 400 120" fill="none" className="absolute left-1/2 top-1/2 w-[84%] -translate-x-1/2 -translate-y-1/2 text-white">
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
          className="absolute inset-x-0 bottom-0 z-20 pb-[clamp(2.5rem,6svh,4.5rem)] text-white"
        >
          <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,2.5rem)] lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 lg:max-w-[70%]">
              {eyebrow && (
                <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={introDelay + 0.1} inViewMargin="0px" className="mb-[clamp(0.75rem,1.5vw,1.25rem)] w-fit max-w-full">
                  <p className="text-[length:var(--text-label)] font-mono font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-white/80">{eyebrow}</p>
                </ColorBlockReveal>
              )}
              {title && (
                <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={introDelay + 0.25} inViewMargin="0px" className="w-fit max-w-full">
                  <h1 className="font-serif font-normal uppercase text-balance text-[length:calc(var(--text-display)*1.25)] leading-[0.86] text-white">
                    {title}
                  </h1>
                </ColorBlockReveal>
              )}
              {serifTitle && (
                <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={introDelay + 0.4} inViewMargin="0px" className="mt-[clamp(0.5rem,1.2vw,1rem)] w-fit max-w-full pb-[0.1em]">
                  <p className="text-balance font-serif text-[length:var(--text-h3)] font-normal italic leading-[1.1] text-white/85">{serifTitle}</p>
                </ColorBlockReveal>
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
};

export default HeroShrinkSignedCard;
