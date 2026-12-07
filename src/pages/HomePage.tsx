import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import ShopAccessoriesGrid from "@/components/sections/shop/ShopAccessoriesGrid";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" className="scroll-mt-20">
        <HeroShrinkSignedCard
          title="Atoosa Maleki"
          serifTitle="Artful accessories"
          primaryButton={{
            text: "Shop Accessories",
            href: "#accessories",
          }}
          images={[
            {
              src: "https://static.wixstatic.com/media/25a99c_b1310de4cf6544768973316457a57ed2~mv2.jpg",
              alt: "Bird-Song accessory by Atoosa Maleki",
            },
            {
              src: "https://static.wixstatic.com/media/25a99c_ec55d19c69b940e9bc95e40c607dd653~mv2.jpg",
              alt: "Cypress accessory by Atoosa Maleki",
            },
            {
              src: "https://static.wixstatic.com/media/25a99c_71507baffd5c4df6898a2e75c1340c2a~mv2.jpg",
              alt: "Hope accessory by Atoosa Maleki",
            },
          ]}
        />
      </div>

      <div id="accessories" data-webild-section="ShopAccessoriesGrid" data-webild-section-id="ShopAccessoriesGrid-1" data-section="accessories" className="scroll-mt-20">
        <ShopAccessoriesGrid />
      </div>

      <div id="contact" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact" className="scroll-mt-20">
        <ContactFormPortrait
          title="Get in touch"
          email="atoosarty@gmail.com"
        />
      </div>
    </div>
  );
}
