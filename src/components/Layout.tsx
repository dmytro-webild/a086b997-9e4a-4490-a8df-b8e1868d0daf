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
              name: "Accessories",
              href: "#accessories"
            },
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
        <FooterTabPanel />
      </footer>
    </div>
  );
}
