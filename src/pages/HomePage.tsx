import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Atoosa Maleki"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={1.0}
          eyebrow="Original Mixed Media Art"
          title="Find Order in Chaos"
          serifTitle="Pattern & harmony in aqueous paint"
          primaryButton={{
            text: "Explore gallery",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Artist statement",
            href: "#about"
          }}
          imageSrc="https://static.wixstatic.com/media/25a99c_cd39c941eb7d43ca9ece4d6e295e0f77~mv2.jpg/v1/fill/w_600,h_461,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Blue%20Garden-11.jpg?_wi=3"
          imageAlt="Blue Garden - original mixed media painting by Atoosa Maleki"
          marquee={[
            "Pattern and harmony in chaotic systems",
            "Translucent aqueous paint and overlapping layers"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="AM"
          label="Artist statement"
          text="I like to create beyond color and shape. There is always pattern and harmony in any chaotic system. Through translucent aqueous paint and overlapping layers, I explore an imaginary, otherworldly atmosphere and a sense of timelessness."
          serifWords={[
            "color",
            "shape",
            "pattern",
            "harmony",
            "chaotic",
            "aqueous",
            "timelessness"
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun />
      </div>

      <div id="contact" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact">
        <ContactFormPortrait
          heavyTitle="Acquire &"
          serifTitle="Inquire."
          description="For inquiries regarding original artwork availability, commissions, or exhibitions, please contact Atoosa Maleki directly via email or connect on social media."
        />
      </div>
    </>
  );
}
