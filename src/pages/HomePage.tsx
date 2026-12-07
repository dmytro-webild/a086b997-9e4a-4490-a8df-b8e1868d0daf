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
          imageSrc="https://static.wixstatic.com/media/25a99c_b1310de4cf6544768973316457a57ed2~mv2.jpg"
          imageAlt="Bird-Song accessory by Atoosa Maleki"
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
