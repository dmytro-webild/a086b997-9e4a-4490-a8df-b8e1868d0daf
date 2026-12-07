import Media from "@/components/kit/Media";

type HeroButton = { text: string; href: string };

type HeroProps = {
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

export default function HeroShrinkSignedCard({
  title = "Atoosa Maleki",
  serifTitle = "Artful accessories",
  primaryButton = { text: "Shop Accessories", href: "#accessories" },
  imageSrc = "https://static.wixstatic.com/media/25a99c_b1310de4cf6544768973316457a57ed2~mv2.jpg",
  imageAlt = "Bird-Song accessory by Atoosa Maleki",
  ariaLabel = "Introduction",
  className = "",
}: HeroProps) {
  return (
    <section aria-label={ariaLabel} className={`bg-[#fdfbf7] text-foreground ${className}`}>
      <div className="mx-auto max-w-[1120px] px-[24px] py-[56px]">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Left Column: Heading, Subtitle, Button */}
          <div className="flex flex-col items-start justify-center">
            <h1
              className="font-heading font-medium text-foreground"
              style={{
                fontSize: "clamp(42px, 5vw, 72px)",
                lineHeight: 1.1,
                textTransform: "none",
              }}
            >
              {title}
            </h1>
            <p
              className="mt-3 mb-6 font-serif text-muted-foreground"
              style={{ fontSize: "18px" }}
            >
              {serifTitle}
            </p>
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary inline-flex">
                {primaryButton.text}
              </a>
            )}
          </div>

          {/* Right Column: Bird-Song image */}
          <div className="flex w-full items-center justify-center">
            <Media
              src={imageSrc}
              alt={imageAlt}
              className="h-auto w-full max-h-[320px] object-contain md:max-h-[430px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
