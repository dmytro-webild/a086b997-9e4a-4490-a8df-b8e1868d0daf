import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="flat" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="Atoosa Maleki"
          navItems={[
            {
              name: "Works",
              href: "#gallery"
            },
            {
              name: "Artist",
              href: "#about"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Inquire",
            href: "mailto:atoosarty@gmail.com"
          }}
          contact={[
            {
              label: "atoosarty@gmail.com",
              href: "mailto:atoosarty@gmail.com"
            },
            {
              label: "Instagram @atoosarty",
              href: "https://www.instagram.com/atoosarty/"
            },
            {
              label: "Pinterest @AtoosArty",
              href: "https://www.pinterest.com/AtoosArty/"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="flat" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Pattern &"
          titleSerif="harmony."
          imageSrc="https://static.wixstatic.com/media/25a99c_cd39c941eb7d43ca9ece4d6e295e0f77~mv2.jpg/v1/fill/w_600,h_461,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Blue%20Garden-11.jpg?_wi=1"
          imageAlt="Blue Garden - mixed media painting by Atoosa Maleki"
          pagesTitle="Navigate"
          pages={[
            {
              label: "Works",
              href: "#gallery"
            },
            {
              label: "Artist",
              href: "#about"
            },
            {
              label: "Contact",
              href: "#contact"
            }
          ]}
          socialsTitle="Connect"
          socials={[
            {
              label: "Instagram",
              href: "https://www.instagram.com/atoosarty/"
            },
            {
              label: "Pinterest",
              href: "https://www.pinterest.com/AtoosArty/"
            },
            {
              label: "Email",
              href: "mailto:atoosarty@gmail.com"
            }
          ]}
          buttonText="Email Inquiries"
          buttonHref="mailto:atoosarty@gmail.com"
          legal={[
            {
              label: "© Atoosa Maleki",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
