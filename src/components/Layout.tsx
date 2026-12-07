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
              href: "#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Inquire",
            href: "#contact-form-portrait"
          }}
          contact={[
            {
              label: "atoosarty@gmail.com",
              href: "mailto:atoosarty@gmail.com"
            },
            {
              label: "81440680777",
              href: "tel:81440680777"
            },
            {
              label: "Instagram @atoosarty",
              href: "https://www.instagram.com/atoosarty/"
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
          imageSrc="https://img.b2bpic.net/free-photo/small-yellow-flowers-branches-table_23-2148043947.jpg?_wi=2"
          imageAlt="Original mixed media painting by Atoosa Maleki"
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
              label: "Inquire",
              href: "#contact-form-portrait"
            },
            {
              label: "Overview",
              href: "#hero"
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
            },
            {
              label: "Contact",
              href: "#contact-form-portrait"
            }
          ]}
          buttonText="Email Inquiries"
          buttonHref="mailto:atoosarty@gmail.com"
          legal={[
            {
              label: "© 2026 Atoosa Maleki",
              href: "#"
            },
            {
              label: "Privacy Policy",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
