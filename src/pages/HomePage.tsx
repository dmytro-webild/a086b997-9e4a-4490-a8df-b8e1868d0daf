import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import ShopAccessoriesGrid from "@/components/sections/shop/ShopAccessoriesGrid";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground className="text-foreground/8" />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          eyebrow="Find Order in Chaos"
          title="Atoosa Maleki"
          serifTitle="Paintings & artful accessories"
          primaryButton={{
            text: "Shop Accessories",
            href: "#accessories",
          }}
          secondaryButton={{
            text: "Explore Paintings",
            href: "#gallery",
          }}
          imageSrc="https://static.wixstatic.com/media/25a99c_cd39c941eb7d43ca9ece4d6e295e0f77~mv2.jpg/v1/fill/w_600,h_461,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Blue%20Garden-11.jpg?_wi=3"
          imageAlt="Blue Garden - original mixed media painting by Atoosa Maleki"
        />
      </div>

      <div id="accessories" data-webild-section="ShopAccessoriesGrid" data-webild-section-id="ShopAccessoriesGrid-1" data-section="accessories">
        <ShopAccessoriesGrid />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun />
      </div>

      <div id="about" data-webild-section="AboutArtistCompact" data-webild-section-id="AboutArtistCompact-1" data-section="about">
        <section aria-label="Artist" className="py-16 sm:py-20 bg-card/30 border-y border-border/40 text-foreground">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <p className="text-[length:var(--text-label)] font-mono font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
              Artist Statement
            </p>
            <p className="font-serif text-[length:var(--text-h3)] font-normal italic leading-relaxed text-foreground/90">
              I create beyond color and shape, finding pattern and harmony in the unexpected.
            </p>
          </div>
        </section>
      </div>

      <div id="contact" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact">
        <ContactFormPortrait
          title="Get in touch"
          email="atoosarty@gmail.com"
        />
      </div>
    </>
  );
}
