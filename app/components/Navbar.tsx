"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Projects",
    href: "/projects",
    dropdown: [
      { label: "Design Projects", href: "/projects/design" },
      { label: "Construction Projects", href: "/projects/construction" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "navbar-scrolled" : "bg-transparent border-b border-transparent"}`}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>
        {/* Main row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>

          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span className="text-gold-gradient font-display" style={{ fontSize: "22px", fontWeight: 300, letterSpacing: "0.25em" }}>
              AUFBAU
            </span>
            <span className="font-condensed" style={{ fontSize: "9px", letterSpacing: "0.38em", color: "#5A5652", textTransform: "uppercase", marginTop: "3px" }}>
              Collaborative
            </span>
          </Link>

          {/* Desktop links */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }} className="desktop-nav">
            {navLinks.map((link) => (
              <div
                key={link.label}
                style={{ position: "relative" }}
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="font-condensed"
                  style={{
                    display: "flex", alignItems: "center", gap: "4px",
                    padding: "8px 16px",
                    fontSize: "12px", fontWeight: 500,
                    letterSpacing: "0.18em", textTransform: "uppercase",
                    color: (pathname === link.href || pathname.startsWith(link.href + "/")) && link.href !== "/" || pathname === link.href
                      ? "#C9A84C" : "#9A9490",
                    transition: "color 0.2s ease",
                    textDecoration: "none",
                  }}
                  onMouseEnter={e => { if (pathname !== link.href) (e.target as HTMLElement).style.color = "#F5F0E8"; }}
                  onMouseLeave={e => { if (pathname !== link.href) (e.target as HTMLElement).style.color = "#9A9490"; }}
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown size={11} style={{ transition: "transform 0.2s", transform: activeDropdown === link.label ? "rotate(180deg)" : "none" }} />
                  )}
                </Link>

                {/* Dropdown */}
                {link.dropdown && (
                  <div
                    style={{
                      position: "absolute", top: "100%", left: 0, minWidth: "200px",
                      background: "rgba(12,12,16,0.97)", backdropFilter: "blur(30px)",
                      border: "1px solid rgba(201,168,76,0.18)", borderRadius: "10px",
                      overflow: "hidden", marginTop: "6px",
                      opacity: activeDropdown === link.label ? 1 : 0,
                      transform: activeDropdown === link.label ? "translateY(0)" : "translateY(-8px)",
                      pointerEvents: activeDropdown === link.label ? "auto" : "none",
                      transition: "opacity 0.25s ease, transform 0.25s ease",
                      zIndex: 100,
                    }}
                  >
                    {link.dropdown.map((item, i) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="font-condensed"
                        style={{
                          display: "block", padding: "12px 20px",
                          fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase",
                          color: "#9A9490",
                          borderBottom: i < link.dropdown!.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                          textDecoration: "none", transition: "color 0.2s, background 0.2s",
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                          (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.color = "#9A9490";
                          (e.currentTarget as HTMLElement).style.background = "transparent";
                        }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Contact info strip - desktop only */}
            <div className="desktop-contact font-condensed" style={{ display: "flex", gap: "20px", fontSize: "11px", letterSpacing: "0.12em", color: "#5A5652" }}>
              <a href="tel:+2348140138491" style={{ display: "flex", alignItems: "center", gap: "6px", color: "#5A5652", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "#5A5652")}>
                <Phone size={11} />+234 814 013 8491
              </a>
            </div>

            <Link href="/contact" className="btn-gold font-condensed"
              style={{ padding: "10px 24px", fontSize: "11px", letterSpacing: "0.14em", borderRadius: "4px", gap: "0" }}>
              Get In Touch
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="mobile-menu-btn"
              style={{ padding: "8px", color: "#9A9490", background: "none", border: "none", cursor: "pointer", display: "none" }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        style={{
          background: "rgba(10,10,12,0.98)",
          backdropFilter: "blur(30px)",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          overflow: "hidden",
          maxHeight: mobileOpen ? "500px" : "0",
          opacity: mobileOpen ? 1 : 0,
          transition: "max-height 0.4s ease, opacity 0.3s ease",
        }}
        className="mobile-menu"
      >
        <div style={{ padding: "16px 24px 24px" }}>
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link href={link.href} className="font-condensed"
                style={{
                  display: "block", padding: "12px 0",
                  fontSize: "13px", letterSpacing: "0.2em", textTransform: "uppercase",
                  color: pathname === link.href ? "#C9A84C" : "#9A9490",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  textDecoration: "none",
                }}>
                {link.label}
              </Link>
              {link.dropdown && (
                <div style={{ paddingLeft: "16px" }}>
                  {link.dropdown.map((item) => (
                    <Link key={item.label} href={item.href} className="font-condensed"
                      style={{ display: "block", padding: "8px 0", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#5A5652", textDecoration: "none" }}>
                      — {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div style={{ paddingTop: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <a href="tel:+2348140138491" className="font-condensed" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#5A5652", textDecoration: "none" }}>
              <Phone size={11} color="#C9A84C" />+234 814 013 8491
            </a>
            <a href="tel:+2347034926494" className="font-condensed" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#5A5652", textDecoration: "none" }}>
              <Phone size={11} color="#C9A84C" />+234 703 492 6494
            </a>
            <a href="mailto:kelechiokwulehie@aufbaucollaborative.com" className="font-condensed" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "10px", letterSpacing: "0.1em", color: "#5A5652", textDecoration: "none" }}>
              <Mail size={11} color="#C9A84C" />kelechiokwulehie@aufbaucollaborative.com
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .desktop-contact { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 1025px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
