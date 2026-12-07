import { useId } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  required?: boolean;
};

type ContactFormPortraitProps = {
  title?: string;
  email?: string;
  fields?: Field[];
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  name?: string;
  role?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultFields: Field[] = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "message", label: "Message", type: "textarea", required: true },
];

const ContactFormPortrait = ({
  title = "Get in touch",
  email = "atoosarty@gmail.com",
  fields = defaultFields,
  submitText = "Send Message",
  successText = "Thank you! Your message has been sent.",
  sendingText = "Sending...",
  errorText = "Failed to send. Please try again.",
  imageSrc = "https://static.wixstatic.com/media/25a99c_cd39c941eb7d43ca9ece4d6e295e0f77~mv2.jpg/v1/fill/w_600,h_461,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Blue%20Garden-11.jpg",
  imageAlt = "Atoosa Maleki Artwork",
  name = "Atoosa Maleki",
  role = "Mixed Media Artist",
  ariaLabel = "Contact",
  className,
}: ContactFormPortraitProps) => {
  const form = useSiteForm();
  const formId = useId();

  return (
    <section
      id="contact"
      aria-label={ariaLabel}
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
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-2 lg:items-stretch px-4">
        <div className="flex min-w-0 flex-col gap-[clamp(1.25rem,2.4vw,2rem)]">
          <JetexTitle heavy={title} />
          
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${email}`}
              className="group flex items-center gap-2 text-[length:var(--text-body-lg)] font-mono text-secondary-foreground transition-colors hover:text-accent"
            >
              <svg className="size-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{email}</span>
            </a>

            <div className="flex flex-wrap gap-6 pt-2 text-[length:var(--text-small)] font-mono uppercase tracking-[var(--label-tracking)] text-secondary-foreground/70">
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

          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.1}
            className="mt-[clamp(0.5rem,1.5vw,1rem)] rounded-[var(--radius-card)]"
            contentClassName="rounded-[var(--radius-card)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_18%,transparent)]"
          >
            <form onSubmit={form.onSubmit} className="flex flex-col p-[clamp(1.25rem,3vw,2.5rem)] gap-[clamp(1.25rem,2.2vw,1.75rem)]">
              {form.honeypot}
              {fields.map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-${field.name}`}
                    className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-secondary-foreground/60"
                  >
                    {field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      required={field.required}
                      rows={4}
                      className="w-full resize-none border-0 border-b border-secondary-foreground/25 bg-transparent pb-2 text-[length:var(--text-body-lg)] text-secondary-foreground outline-none transition-colors duration-[var(--dur-fast)] focus:border-secondary-foreground"
                    />
                  ) : (
                    <input
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      type={field.type ?? "text"}
                      required={field.required}
                      className="w-full border-0 border-b border-secondary-foreground/25 bg-transparent pb-2 text-[length:var(--text-body-lg)] text-secondary-foreground outline-none transition-colors duration-[var(--dur-fast)] focus:border-secondary-foreground"
                    />
                  )}
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary">
                  <span className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</span>
                </button>
                {form.sent && (
                  <p role="status" className="text-[length:var(--text-small)] text-secondary-foreground/70">
                    {successText}
                  </p>
                )}
              </div>
            </form>
          </ColorBlockReveal>
        </div>

        <div className="relative aspect-[4/5] min-h-0 overflow-hidden [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%,0_11.2%)] lg:aspect-auto lg:min-h-[32rem]">
          <ColorBlockReveal src={imageSrc} alt={imageAlt ?? name ?? ""} direction="right" colorClassName="bg-current" className="absolute inset-0" />
          {(name || role) && (
            <div className="absolute bottom-0 right-0 flex max-w-[85%] flex-col items-end gap-0.5 rounded-tl-[var(--radius-image)] bg-deep text-deep-foreground px-[clamp(0.75rem,1.4vw,1.125rem)] py-[clamp(0.5rem,1vw,0.75rem)] text-right">
              {name && <p className="font-serif text-[length:var(--text-body)] font-normal uppercase leading-[1.1] text-white">{name}</p>}
              {role && <p className="text-[length:var(--text-label)] font-mono uppercase leading-[1.2] tracking-[var(--label-tracking)] text-deep-foreground/60">{role}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactFormPortrait;
