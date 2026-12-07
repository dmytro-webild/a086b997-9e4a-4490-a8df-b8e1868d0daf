import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactFormPortraitProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactFormPortrait = ({
  heavyTitle = "Acquire &",
  serifTitle = "Inquire.",
  description = "For inquiries regarding original artwork availability, commissions, or exhibitions, please contact Atoosa Maleki directly via email or connect on social media.",
  ariaLabel,
  className,
}: ContactFormPortraitProps) => {
  return (
    <section
      id="contact"
      aria-label={ariaLabel ?? "Contact"}
      className={cn(
        "relative bg-secondary pb-[var(--section-space)] pt-[calc(var(--section-space)+var(--bow))] text-secondary-foreground [--bow:clamp(2rem,5vw,4.5rem)]",
        className
      )}
      style={{
        maskImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0 0Q50 200 100 0V100H0Z'/%3E%3C/svg%3E\"), linear-gradient(#000, #000)",
        maskSize: "100% var(--bow), 100% calc(100% - var(--bow) + 1px)",
        maskPosition: "top, bottom",
        maskRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto max-w-3xl px-4 text-center">
        <div className="mb-6 flex justify-center">
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
        </div>

        {description && (
          <p className="mx-auto mb-10 max-w-xl text-pretty text-[length:var(--text-body-lg)] leading-relaxed text-secondary-foreground/80">
            {description}
          </p>
        )}

        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          <a
            href="mailto:atoosarty@gmail.com"
            className="btn-primary flex items-center gap-3 px-8 py-4 text-lg"
          >
            <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>Email atoosarty@gmail.com</span>
          </a>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 pt-8 border-t border-secondary-foreground/15 text-sm uppercase tracking-widest text-secondary-foreground/70">
          <a
            href="mailto:atoosarty@gmail.com"
            className="hover:text-secondary-foreground transition-colors"
          >
            atoosarty@gmail.com
          </a>
          <a
            href="https://www.instagram.com/atoosarty/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary-foreground transition-colors"
          >
            Instagram @atoosarty
          </a>
          <a
            href="https://www.pinterest.com/AtoosArty/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary-foreground transition-colors"
          >
            Pinterest @AtoosArty
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactFormPortrait;
