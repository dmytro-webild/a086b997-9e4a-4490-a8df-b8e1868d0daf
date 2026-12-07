import { useId } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useSiteForm } from "@/components/kit/submitForm";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  required?: boolean;
};

type ContactFormPortraitProps = {
  title?: string;
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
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

export default function ContactFormPortrait({
  title,
  heavyTitle = "Get in touch",
  serifTitle = "Inquiries & custom pieces",
  description = "Have questions about custom accessories, orders, or inquiries? Send a message directly.",
  email = "atoosarty@gmail.com",
  fields = defaultFields,
  submitText = "Send Message",
  successText = "Thank you! Your message has been sent.",
  sendingText = "Sending...",
  errorText = "Failed to send. Please try again.",
  imageSrc = "https://static.wixstatic.com/media/25a99c_b1310de4cf6544768973316457a57ed2~mv2.jpg",
  imageAlt = "Atoosa Maleki Artful Accessories",
  name = "Atoosa Maleki",
  role = "Artisan & Designer",
  ariaLabel = "Contact",
  className,
}: ContactFormPortraitProps) {
  const form = useSiteForm();
  const formId = useId();

  const finalHeavy = title ?? heavyTitle;

  return (
    <section
      id="contact"
      aria-label={ariaLabel}
      className={cn(
        "relative bg-background text-foreground py-[var(--section-space)] border-t border-border/40",
        className
      )}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-w-0 flex-col gap-[clamp(1.25rem,2.4vw,2rem)]">
          <JetexTitle heavy={finalHeavy} serif={serifTitle} />
          {description && (
            <p className="max-w-[30rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              {description}
            </p>
          )}

          <div className="flex flex-col gap-2 pt-1 pb-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-primary hover:opacity-80 transition-opacity w-fit"
            >
              <svg className="size-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{email}</span>
            </a>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              <a
                href="https://www.instagram.com/atoosarty/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Instagram @atoosarty
              </a>
              <a
                href="https://www.pinterest.com/AtoosArty/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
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
            contentClassName="kit-card rounded-[var(--radius-card)] p-[clamp(1.25rem,3vw,2.5rem)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_18%,transparent)]"
          >
            <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.2vw,1.75rem)]">
              {form.honeypot}
              {fields.map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-${field.name}`}
                    className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground"
                  >
                    {field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      required={field.required}
                      rows={4}
                      className="w-full resize-none border-0 border-b border-foreground/25 bg-transparent pb-2 text-[length:var(--text-body-lg)] text-foreground outline-none transition-colors duration-[var(--dur-fast)] focus:border-foreground"
                    />
                  ) : (
                    <input
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      type={field.type ?? "text"}
                      required={field.required}
                      className="w-full border-0 border-b border-foreground/25 bg-transparent pb-2 text-[length:var(--text-body-lg)] text-foreground outline-none transition-colors duration-[var(--dur-fast)] focus:border-foreground"
                    />
                  )}
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary"
                >
                  <CharacterStaggerButton
                    unstyled
                    text={form.sending ? sendingText : form.failed ? errorText : submitText}
                  />
                </button>
                {form.sent && (
                  <p role="status" className="text-[length:var(--text-small)] text-primary">
                    {successText}
                  </p>
                )}
              </div>
            </form>
          </ColorBlockReveal>
        </div>

        {/* Right column: Image card */}
        <div className="relative aspect-[4/5] min-h-0 overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/40 lg:aspect-auto lg:min-h-[32rem]">
          <ColorBlockReveal
            src={imageSrc}
            alt={imageAlt ?? name ?? ""}
            direction="right"
            colorClassName="bg-current"
            className="absolute inset-0 size-full"
            contentClassName="object-contain p-8"
          />
          {(name || role) && (
            <div className="absolute bottom-0 right-0 flex max-w-[85%] flex-col items-end gap-0.5 rounded-tl-[var(--radius-image)] bg-background border-t border-l border-border/60 text-foreground px-[clamp(0.75rem,1.4vw,1.125rem)] py-[clamp(0.5rem,1vw,0.75rem)] text-right z-10 shadow-sm">
              {name && (
                <p className="text-[length:var(--text-small)] font-extrabold uppercase leading-[1.1] [font-stretch:80%]">
                  {name}
                </p>
              )}
              {role && (
                <p className="text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground">
                  {role}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
