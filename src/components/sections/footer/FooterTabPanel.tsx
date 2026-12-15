import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { label: string; href?: string };

type FooterProps = {
  title?: string;
  titleHeavy?: string;
  titleSerif?: string;
  pagesTitle?: string;
  pages?: Link[];
  socialsTitle?: string;
  socials?: Link[];
  buttonText?: string;
  buttonHref?: string;
  copyright?: string;
  signaturePath?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_PAGES: Link[] = [
  { label: "Accessories", href: "/#accessories" },
  { label: "Contact", href: "/#contact" },
];

const DEFAULT_SOCIALS: Link[] = [
  { label: "Instagram", href: "https://www.instagram.com/atoosarty/" },
  { label: "Pinterest", href: "https://www.pinterest.com/AtoosArty/" },
  { label: "atoosarty@gmail.com", href: "mailto:atoosarty@gmail.com" },
];

const SIGNATURE =
  "M10 80 Q 40 20 70 60 T 130 50 Q  T 280 40";

export default function FooterTabPanel({
  title = "Atoosa Maleki",
  titleHeavy,
  titleSerif = "Artful accessories & handcrafted designs",
  pagesTitle = "Navigation",
  pages = DEFAULT_PAGES,
  socialsTitle = "Connect",
  socials = DEFAULT_SOCIALS,
  buttonText,
  buttonHref = "/#contact",
  copyright = `© ${new Date().getFullYear()} Atoosa Maleki. All rights reserved.`,
  signaturePath = SIGNATURE,
  ariaLabel = "Footer",
  className,
}: FooterProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const finalHeavy = titleHeavy ?? title;

  const linkList = (sectionTitle: string, links: Link[], align: string) =>
    links.length > 0 && (
      <nav aria-label={sectionTitle} className={cn("relative z-10 flex flex-col items-center gap-3 text-center", align)}>
        {sectionTitle && (
          <p className="text-[length:var(--text-label)] font-mono font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {sectionTitle}
          </p>
        )}
        <ul className="flex flex-col items-center gap-1.5">
          {links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href ?? "#"}
                target={link.href?.startsWith("http") ? "_blank" : undefined}
                rel={link.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block text-[length:var(--text-h3)] font-[number:var(--heading-weight)] uppercase leading-[1.05] transition-opacity duration-[var(--dur-fast)] hover:opacity-70 text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );

  return (
    <footer aria-label={ariaLabel} className={cn("relative bg-background px-4 pb-4 pt-[clamp(1rem,3vw,2.5rem)] text-foreground border-t border-border/40", className)}>
      <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/60 text-foreground p-[clamp(2rem,5vw,4rem)]">
        <div className="relative flex flex-col items-center text-center">
          <JetexTitle heavy={finalHeavy} serif={titleSerif} align="center" className="text-[length:var(--text-display)]" />
          
          {signaturePath && (
            <svg
              aria-hidden
              viewBox="0 0 300 100"
              className="pointer-events-none mt-3 w-[clamp(8rem,16vw,12rem)] text-primary/50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.path
                d={signaturePath}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.8, ease: kit.ease, delay: 0.3 }}
              />
            </svg>
          )}

          <div className="mt-[clamp(2rem,4vw,3.5rem)] grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 items-start gap-8 justify-items-center">
            {linkList(pagesTitle, pages, "")}
            {linkList(socialsTitle, socials, "")}
          </div>

          {buttonText && (
            <div className="mt-8 flex justify-center">
              <a href={buttonHref} className="btn-primary">
                <span className="btn-label">{buttonText}</span>
              </a>
            </div>
          )}

          <div className="mt-[clamp(2rem,4vw,3rem)] w-full border-t border-border/40 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground/80">
            <p>{copyright}</p>
            <p>Atoosa Maleki Accessories</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
