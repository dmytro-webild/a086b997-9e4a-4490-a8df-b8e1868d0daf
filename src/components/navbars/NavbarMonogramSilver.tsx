"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import useMenuDialog from "@/components/kit/useMenuDialog";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };
type ContactItem = { label: string; href: string };

type NavbarMonogramSilverProps = {
  brand?: string;
  logoSrc?: string;
  monogram?: string[];
  navItems?: NavItem[];
  primaryButton?: Button;
  contact?: ContactItem[];
  contactTitle?: string;
  menuText?: string;
  closeText?: string;
};

const EXPO_IN_OUT = [0.87, 0, 0.13, 1] as const;
const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const DEFAULT_ITEMS: NavItem[] = [
  { name: "Accessories", href: "/#accessories" },
  { name: "Contact", href: "/#contact" },
];

const DEFAULT_CONTACT: ContactItem[] = [
  { label: "atoosarty@gmail.com", href: "mailto:atoosarty@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/atoosarty/" },
  { label: "Pinterest", href: "https://www.pinterest.com/AtoosArty/" },
];

export default function NavbarMonogramSilver({
  brand = "Atoosa Maleki",
  logoSrc,
  monogram = [],
  navItems = DEFAULT_ITEMS,
  primaryButton = { text: "Shop Accessories", href: "/#accessories" },
  contact = DEFAULT_CONTACT,
  contactTitle = "Inquiries",
  menuText = "Menu",
  closeText = "Close",
}: NavbarMonogramSilverProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useMenuDialog(open, panelRef, close);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-border/80 transition-colors">
        <div className="mx-auto flex w-[var(--container)] h-16 md:h-20 items-center justify-between">
          {/* Brand Logo / Text */}
          <a
            href="/"
            aria-label={brand}
            className="font-serif text-xl md:text-2xl font-normal text-foreground tracking-tight hover:opacity-80 transition-opacity"
          >
            {logoSrc ? (
              <img src={logoSrc} alt={brand} className="h-8 md:h-10 w-auto object-contain" />
            ) : monogram.length > 0 ? (
              <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="size-9 text-foreground">
                {monogram.map((d, i) => (
                  <path key={i} d={d} stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
                ))}
              </svg>
            ) : (
              <span>{brand}</span>
            )}
          </a>

          {/* Desktop Links & CTA */}
          <div className="hidden sm:flex items-center gap-8">
            <nav aria-label="Main" className="flex items-center gap-8 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-foreground/80">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-primary transition-colors py-1"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {primaryButton && (
              <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary" />
            )}
          </div>

          {/* Mobile / Full Menu Toggle Button */}
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? closeText : menuText}
            onClick={() => setOpen((value) => !value)}
            className="sm:hidden relative flex size-11 items-center justify-center rounded-[var(--radius-button)] border border-border/60 bg-card/40 text-foreground backdrop-blur-[6px] hover:border-foreground transition-colors"
          >
            <div
              aria-hidden="true"
              className={cn(
                "absolute right-3.5 top-1/2 h-px bg-current transition-[translate,rotate,width] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)]",
                open ? "w-5 -translate-y-1/2 rotate-45" : "w-5 -translate-y-[0.25rem] rotate-0",
              )}
            />
            <div
              aria-hidden="true"
              className={cn(
                "absolute right-3.5 top-1/2 h-px bg-current transition-[translate,rotate,width] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)]",
                open ? "w-5 -translate-y-1/2 -rotate-45" : "w-3.5 translate-y-[0.25rem] rotate-0",
              )}
            />
          </button>
        </div>
      </header>

      {/* Menu Dialog Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: EXPO_IN_OUT }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-background px-[var(--gutter)] pb-[var(--gutter)] pt-24 text-foreground border-b border-border/60"
          >
            <div className="mx-auto flex w-[var(--container)] flex-1 flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <li key={`${i}-${item.href}`}>
                    <a href={item.href} onClick={close} className="group flex items-baseline gap-4 py-2">
                      <p aria-hidden="true" className="w-8 shrink-0 font-serif text-lg italic leading-none text-muted-foreground/60">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <div className="relative overflow-hidden pb-1">
                        <p
                          className={cn(
                            "text-[length:clamp(2rem,6vw,4rem)] uppercase leading-[0.95] transition-[opacity,translate] duration-500 group-hover:-translate-y-full group-hover:opacity-0",
                            i % 2 ? "font-serif font-normal opacity-85" : "font-sans font-[800] [font-stretch:78%]",
                          )}
                        >
                          {item.name}
                        </p>
                        <p
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-0 top-0 translate-y-[125%] text-[length:clamp(2rem,6vw,4rem)] uppercase leading-[0.95] text-primary transition-[translate] duration-500 group-hover:translate-y-0",
                            i % 2 ? "font-sans font-[800] [font-stretch:78%]" : "font-serif font-normal",
                          )}
                        >
                          {item.name}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EXPO_OUT, delay: 0.2 }}
                className="flex flex-col items-start gap-6 lg:items-end lg:text-right"
              >
                {contact.length > 0 && (
                  <div className="flex flex-col gap-2 lg:items-end">
                    <p className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground">{contactTitle}</p>
                    {contact.map((item, i) => (
                      <a key={i} href={item.href} onClick={close} className="text-sm font-sans text-foreground/90 transition-colors hover:text-primary">
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
                {primaryButton && (
                  <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} onClick={close} className="btn-primary min-h-[3rem]" />
                )}
              </motion.div>
            </div>

            <div className="mx-auto mt-10 flex w-[var(--container)] border-t border-border/40 pt-4">
              <p className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground">{brand}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
