"use client";
import Link from "next/link";
import { MapPin, Phone, Mail, Globe, ArrowUpRight } from "lucide-react";

const S = {
  gold: "#C9A84C", goldLight: "#E8C97A", goldDark: "#8B6914",
  textPrimary: "#F5F0E8", textSecondary: "#9A9490", textMuted: "#5A5652",
  display: { fontFamily: '"Cormorant Garamond", serif' } as React.CSSProperties,
  condensed: { fontFamily: '"Barlow Condensed", sans-serif' } as React.CSSProperties,
  body: { fontFamily: '"Barlow", sans-serif' } as React.CSSProperties,
};

export default function Footer() {
  return (
    <footer style={{ background: "#06060A", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden" }}>
      {/* Grid pattern bg */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.025, backgroundImage: "linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "72px 2rem 32px" }}>
        {/* 4-col grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1.4fr", gap: "3rem", marginBottom: 56 }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ ...S.display, fontSize: 28, fontWeight: 300, letterSpacing: "0.3em", background: "linear-gradient(135deg,#E8C97A,#C9A84C,#8B6914)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 4 }}>AUFBAU</div>
              <div style={{ ...S.condensed, fontSize: 9, letterSpacing: "0.45em", color: S.textMuted, textTransform: "uppercase" }}>Collaborative</div>
            </div>
            <p style={{ ...S.body, fontSize: 13, color: S.textMuted, lineHeight: 1.8, marginBottom: 20 }}>Building excellence through thoughtful architecture and precision construction in Port Harcourt and beyond.</p>
            <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #C9A84C, transparent)" }} />
          </div>

          {/* Nav */}
          <div>
            <h4 style={{ ...S.condensed, fontWeight: 600, letterSpacing: "0.22em", fontSize: 11, textTransform: "uppercase", color: S.gold, marginBottom: 24 }}>Navigation</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {[{ l: "Home", h: "/" }, { l: "About Us", h: "/about" }, { l: "Projects", h: "/projects" }, { l: "Design Projects", h: "/projects/design" }, { l: "Construction", h: "/projects/construction" }, { l: "Contact", h: "/contact" }].map(item => (
                <li key={item.l}>
                  <Link href={item.h} style={{ ...S.body, fontSize: 13, color: S.textMuted, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = S.gold)} onMouseLeave={e => (e.currentTarget.style.color = S.textMuted)}>
                    <span style={{ display: "block", width: 16, height: 1, background: "currentColor", transition: "width 0.3s" }} />
                    {item.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ ...S.condensed, fontWeight: 600, letterSpacing: "0.22em", fontSize: 11, textTransform: "uppercase", color: S.gold, marginBottom: 24 }}>Services</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {[{ l: "Architecture Design", h: "/projects/design" }, { l: "Construction", h: "/projects/construction" }, { l: "Project Management", h: "/about" }, { l: "Design Consulting", h: "/contact" }].map(item => (
                <li key={item.l}>
                  <Link href={item.h} style={{ ...S.body, fontSize: 13, color: S.textMuted, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = S.gold)} onMouseLeave={e => (e.currentTarget.style.color = S.textMuted)}>
                    <span style={{ display: "block", width: 16, height: 1, background: "currentColor" }} />{item.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ ...S.condensed, fontWeight: 600, letterSpacing: "0.22em", fontSize: 11, textTransform: "uppercase", color: S.gold, marginBottom: 24 }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { Icon: MapPin, text: "3rd Floor, Indigo Mall, 125 Stadium Road, Port Harcourt, Nigeria", href: null },
                { Icon: Phone, text: "+234 814 013 8491", href: "tel:+2348140138491" },
                { Icon: Phone, text: "+234 703 492 6494", href: "tel:+2347034926494" },
                { Icon: Mail, text: "kelechiokwulehie@aufbaucollaborative.com", href: "mailto:kelechiokwulehie@aufbaucollaborative.com" },
                { Icon: Globe, text: "aufbaucollaborative.com", href: "https://aufbaucollaborative.com" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 12 }}>
                  <item.Icon size={14} color={S.gold} style={{ flexShrink: 0, marginTop: 2 }} />
                  {item.href ? (
                    <a href={item.href} style={{ ...S.body, fontSize: 13, color: S.textMuted, textDecoration: "none", lineHeight: 1.6, wordBreak: "break-all", transition: "color 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = S.gold)} onMouseLeave={e => (e.currentTarget.style.color = S.textMuted)}>
                      {item.text}
                    </a>
                  ) : (
                    <p style={{ ...S.body, fontSize: 13, color: S.textMuted, lineHeight: 1.6 }}>{item.text}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Email signature */}
        <div style={{ borderRadius: 14, padding: "28px 32px", marginBottom: 40, background: "rgba(201,168,76,0.03)", border: "1px solid rgba(201,168,76,0.12)" }}>
          <p style={{ ...S.condensed, fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase", color: S.gold, marginBottom: 16 }}>Official Email Signature — kelechiokwulehie@aufbaucollaborative.com</p>
          <div style={{ borderLeft: "2px solid rgba(201,168,76,0.35)", paddingLeft: 20, ...S.body, fontSize: 13, color: S.textMuted, lineHeight: 1.8 }}>
            <p style={{ color: S.textSecondary }}>Kind Regards,</p>
            <div style={{ marginTop: 12 }}>
              <p style={{ color: S.textPrimary, fontWeight: 600 }}>Kelechi Okwulehie</p>
              <p style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: S.gold }}>Principal / Managing Director — Aufbau Collaborative</p>
            </div>
            <div style={{ marginTop: 10 }}>
              <p><span style={{ color: S.textSecondary }}>M: </span>
                <a href="tel:+2348140138491" style={{ color: S.textMuted, textDecoration: "none" }} onMouseEnter={e=>(e.currentTarget.style.color=S.gold)} onMouseLeave={e=>(e.currentTarget.style.color=S.textMuted)}>+234 814 013 8491</a>
                {" | "}
                <a href="tel:+2347034926494" style={{ color: S.textMuted, textDecoration: "none" }} onMouseEnter={e=>(e.currentTarget.style.color=S.gold)} onMouseLeave={e=>(e.currentTarget.style.color=S.textMuted)}>+234 703 492 6494</a>
              </p>
              <p><span style={{ color: S.textSecondary }}>E: </span>
                <a href="mailto:kelechiokwulehie@aufbaucollaborative.com" style={{ color: S.textMuted, textDecoration: "none", wordBreak: "break-all" }} onMouseEnter={e=>(e.currentTarget.style.color=S.gold)} onMouseLeave={e=>(e.currentTarget.style.color=S.textMuted)}>
                  kelechiokwulehie@aufbaucollaborative.com
                </a>
              </p>
              <p><span style={{ color: S.textSecondary }}>W: </span>
                <a href="https://aufbaucollaborative.com" style={{ color: S.textMuted, textDecoration: "none" }} onMouseEnter={e=>(e.currentTarget.style.color=S.gold)} onMouseLeave={e=>(e.currentTarget.style.color=S.textMuted)}>
                  aufbaucollaborative.com <ArrowUpRight size={10} style={{ display: "inline" }} />
                </a>
              </p>
              <p style={{ marginTop: 4 }}>3rd Floor, Indigo Mall, 125 Stadium Road, Port Harcourt, Nigeria</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.18em", color: "rgba(58,58,66,0.8)", textTransform: "uppercase" }}>© {new Date().getFullYear()} Aufbau Collaborative. All rights reserved.</p>
          <p style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.18em", color: "rgba(58,58,66,0.8)", textTransform: "uppercase" }}>Architecture · Construction · Excellence</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 540px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
