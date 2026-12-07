import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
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
          introDelay={2.6}
          eyebrow="Find order in chaos"
          title="Atoosa Maleki"
          serifTitle="Mixed media artist"
          primaryButton={{
            text: "Explore gallery",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Artist statement",
            href: "#about"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/small-yellow-flowers-branches-table_23-2148043947.jpg?_wi=1"
          imageAlt="abstract mixed media painting"
          marquee={[
            "Pattern and harmony in chaotic systems",
            "Translucent aqueous paint and layers"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="AM"
          label="Artist statement"
          text="There is always pattern and harmony in any chaotic system."
          serifWords={[
            "pattern",
            "harmony"
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="Pattern and harmony within every chaotic system."
          statementEmphasis={[
            "Pattern",
            "harmony"
          ]}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-acrylic-paint-wallpaper_23-2149127652.jpg",
              imageAlt: "Top view acrylic paint wallpaper",
              caption: "2026 · Blue Garden",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/textured-background_53876-41748.jpg",
              imageAlt: "Textured Background",
              caption: "2026 · Amity with Nature",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/paint-smear-textured-border-background-red-blue-abstract-creative-art_53876-126188.jpg",
              imageAlt: "Paint smear textured border background in red and blue abstract creative art",
              caption: "2026 · Blue Walk",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/brushed-painted-spot-abstract-background_23-2148055477.jpg",
              imageAlt: "Brushed painted spot abstract background",
              caption: "2026 · Dream Walk",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/multicolored-gradient-tie-dye-fabric-texture_23-2148729994.jpg",
              imageAlt: "Multicolored gradient tie-dye fabric texture",
              caption: "2026 · Dancing Dew",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/blue-pink-hand-painted-stain-white-surface_23-2148300779.jpg",
              imageAlt: "Blue and pink hand painted stain on white surface",
              caption: "2026 · Spring (Sold)",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/detail-no-people-macro-close-up-painted_1122-2332.jpg",
              imageAlt: "detail no people macro close up painted",
              caption: "2026 · Aqueous Atmosphere",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/splashes-irregular-coloured-surface_23-2148231616.jpg",
              imageAlt: "Splashes on an irregular coloured surface",
              caption: "2026 · Timeless Layers",
              orientation: "portrait"
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Acquisition"
          serifTitle="Options"
          items={[
            {
              name: "Paper Works",
              price: "Inquire",
              period: "for availability",
              description: "Original works on paper examining translucent aqueous paint layers.",
              features: [
                "Mixed media on paper",
                "Dimensions up to 22x30 inches",
                "Translucent aqueous paint layers",
                "Direct inquiry via email"
              ],
              cta: {
                text: "Inquire via Email",
                href: "mailto:atoosarty@gmail.com?subject=Inquiry%20-%20Paper%20Works"
              }
            },
            {
              name: "Wood Panel Works",
              price: "Inquire",
              period: "for availability",
              description: "Large mixed-media paintings on structured wood panels.",
              featured: true,
              badge: "Most chosen",
              features: [
                "Mixed media on wood panel",
                "Dimensions 48x24x1.75 inches",
                "Pattern and chaotic system study",
                "Direct inquiry via email"
              ],
              cta: {
                text: "Inquire via Email",
                href: "mailto:atoosarty@gmail.com?subject=Inquiry%20-%20Wood%20Panel%20Works"
              }
            },
            {
              name: "Framed Works",
              price: "Inquire",
              period: "for availability",
              description: "Layered mixed-media art creating an otherworldly atmosphere.",
              features: [
                "Mixed media compositions",
                "Varying standard dimensions",
                "Organic pattern exploration",
                "Direct inquiry via email"
              ],
              cta: {
                text: "Inquire via Email",
                href: "mailto:atoosarty@gmail.com?subject=Inquiry%20-%20Framed%20Works"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Atoosa Maleki"
          heavyTitle="Aqueous"
          serifTitle="Atmospheres"
          items={[
            {
              quote: "The translucent aqueous layers in Blue Garden create a tranquil, otherworldly atmosphere.",
              name: "Natalie Ramirez",
              role: "Collector, Chicago",
              imageSrc: "https://img.b2bpic.net/free-photo/young-female-artist-painting-easel-studio-art-concept-woman-draws_169016-66345.jpg",
              imageAlt: "Young female artist painting on easel in studio Art concept A woman draws"
            },
            {
              quote: "Amity with Nature brings an incredible sense of balance and organic rhythm on wood panel.",
              name: "Kevin Okafor",
              role: "Private Collector",
              imageSrc: "https://img.b2bpic.net/free-photo/young-artist-looking-his-picture-studio_23-2148422124.jpg",
              imageAlt: "Young artist looking at his picture in a studio"
            },
            {
              quote: "Looking closely at Blue Walk reveals subtle patterns moving softly beneath aqueous paint.",
              name: "Katie Reid",
              role: "Gallery Visitor",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-woman-with-canvas_23-2148944968.jpg",
              imageAlt: "Full shot woman with canvas"
            },
            {
              quote: "Dream Walk has a striking sense of timelessness with delicate overlapping layers on paper.",
              name: "Tyler Hayes",
              role: "Art Collector",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-man-flannel-suit-glasses-standing-against-brick-wall_613910-4419.jpg",
              imageAlt: "Stylish man in a flannel suit and glasses standing next to a against a brick wall"
            },
            {
              quote: "Dancing Dew captures a quiet harmony between organic structure and fluid motion.",
              name: "Lauren Graham",
              role: "Collector, Seattle",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-drawing-indoors_23-2148263466.jpg",
              imageAlt: "Side view woman drawing indoors"
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Acquire"
          serifTitle="Inquiries"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true
            },
            {
              name: "artwork",
              label: "Painting Title of Interest",
              type: "text",
              required: false
            },
            {
              name: "message",
              label: "Message",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Inquiry"
          successText="Thank you for reaching out. Atoosa will respond shortly."
          sendingText="Sending inquiry..."
          errorText="Unable to send. Please email atoosarty@gmail.com directly."
        />
      </div>
    </>
  );
}
