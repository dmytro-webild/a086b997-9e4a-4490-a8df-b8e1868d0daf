import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative min-h-svh flex flex-col bg-background text-foreground selection:bg-[#7a1c2e] selection:text-[#fdfbf7]">
      <NavbarMonogramSilver
        brand="Atoosa Maleki"
        navItems={[
          {
            name: "Accessories",
            href: "/#accessories"
          },
          {
            name: "Contact",
            href: "/#contact"
          }
        ]}
        primaryButton={{
          text: "Shop Accessories",
          href: "/#accessories"
        }}
      />
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTabPanel />
      </footer>
    </div>
  );
}
