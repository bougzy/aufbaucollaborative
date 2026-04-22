"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimateOnScroll from "./components/AnimateOnScroll";
import { ArrowRight, Building2, HardHat, Award, Users, CheckCircle2, MapPin, Phone, Mail } from "lucide-react";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "2", label: "Core Services" },
];

const services = [
  {
    icon: Building2,
    title: "Architecture",
    description: "From conceptual design to detailed drawings, our architecture team crafts spaces that inspire — balancing aesthetics, functionality, and structural integrity.",
    image: "/images/mathias-reding-BhctH6b8hdA-unsplash.jpg",
    href: "/projects/design",
    features: ["Conceptual Design", "Technical Drawings", "3D Visualization", "Interior Design"],
  },
  {
    icon: HardHat,
    title: "Construction",
    description: "End-to-end construction management with a commitment to quality, safety, and on-time delivery. We build what we design — with uncompromising precision.",
    image: "/images/pexels-bidvine-1249611.jpg",
    href: "/projects/construction",
    features: ["Civil Works", "Building Construction", "Project Management", "Quality Assurance"],
  },
];

const whyUs = [
  { icon: Award, title: "Award-Winning Design", desc: "Recognized for excellence in architectural innovation and design." },
  { icon: Users, title: "Expert Team", desc: "Seasoned professionals with decades of combined industry experience." },
  { icon: CheckCircle2, title: "On-Time Delivery", desc: "We respect your timeline and deliver without compromise on quality." },
  { icon: HardHat, title: "Safety First", desc: "Rigorous safety protocols on every site, every day, without exception." },
];

/* ── Reusable inline style tokens ── */
const S = {
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  goldDark: "#8B6914",
  bg: "#0A0A0C",
  bgSurface: "#07070A",
  bgCard: "rgba(16,16,22,0.8)",
  textPrimary: "#F5F0E8",
  textSecondary: "#9A9490",
  textMuted: "#5A5652",
  border: "1px solid rgba(255,255,255,0.06)",
  goldBorder: "1px solid rgba(201,168,76,0.2)",
  display: { fontFamily: '"Cormorant Garamond", serif' } as React.CSSProperties,
  condensed: { fontFamily: '"Barlow Condensed", sans-serif' } as React.CSSProperties,
  body: { fontFamily: '"Barlow", sans-serif' } as React.CSSProperties,
  goldGrad: {
    background: "linear-gradient(135deg, #E8C97A 0%, #C9A84C 50%, #8B6914 100%)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
  } as React.CSSProperties,
};

const GoldLine = () => <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #C9A84C, transparent)" }} />;

const SectionLabel = ({ text }: { text: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
    <span style={{ display: "block", width: 32, height: 1, background: S.gold }} />
    <span style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.38em", textTransform: "uppercase", color: S.gold }}>{text}</span>
  </div>
);

export default function HomePage() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const bg = heroRef.current?.querySelector(".hero-bg") as HTMLElement | null;
      if (bg) bg.style.transform = `translateY(${window.scrollY * 0.32}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroTrans = (delay: number) => ({
    transition: `opacity 0.9s ease ${delay}ms, transform 0.9s ease ${delay}ms`,
    opacity: heroLoaded ? 1 : 0,
    transform: heroLoaded ? "none" : "translateY(32px)",
  });

  return (
    <main style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: S.bg }}>
      <Navbar />

      {/* ───── HERO ───── */}
      <section ref={heroRef} style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        {/* Parallax bg */}
        <div className="hero-bg" style={{ position: "absolute", inset: 0, transform: "scale(1.12)" }}>
          <Image src="/images/pexels-aleksandar-pasaric-1437493.jpg" alt="Aufbau Collaborative" fill style={{ objectFit: "cover" }} priority quality={90} />
        </div>
        {/* Overlays */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,10,12,0.65) 0%, rgba(10,10,12,0.45) 50%, #0A0A0C 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10,10,12,0.82) 0%, rgba(10,10,12,0.2) 60%, transparent 100%)" }} />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "0 2rem", width: "100%" }}>
          <div style={{ maxWidth: 720 }}>
            {/* Pre-title */}
            <div style={{ ...heroTrans(0), display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <span style={{ display: "block", width: 48, height: 1, background: S.gold }} />
              <span style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.42em", textTransform: "uppercase", color: S.gold }}>Port Harcourt, Nigeria</span>
            </div>

            {/* Headline */}
            <h1 style={{ ...S.display, ...heroTrans(180), fontWeight: 300, lineHeight: 1.0, marginBottom: 28, fontSize: "clamp(3.2rem, 9vw, 7rem)" }}>
              <span style={{ display: "block", color: S.textPrimary }}>Building</span>
              <span style={{ display: "block", fontStyle: "italic", ...S.goldGrad }}>Tomorrow</span>
              <span style={{ display: "block", color: S.textPrimary }}>Today.</span>
            </h1>

            {/* Sub */}
            <p style={{ ...S.body, ...heroTrans(360), fontSize: "clamp(1rem, 2vw, 1.15rem)", color: S.textSecondary, lineHeight: 1.75, maxWidth: 520, marginBottom: 40 }}>
              Aufbau Collaborative delivers premium architecture and construction services — where visionary design meets uncompromising craftsmanship.
            </p>

            {/* CTAs */}
            <div style={{ ...heroTrans(520), display: "flex", flexWrap: "wrap", gap: 16 }}>
              <Link href="/projects" className="btn-gold" style={{ gap: 8, padding: "14px 32px", fontSize: 12, borderRadius: 4 }}>
                View Our Projects <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="btn-ghost" style={{ gap: 8, padding: "14px 32px", fontSize: 12, borderRadius: 4 }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Vertical brand text */}
        <div style={{ position: "absolute", right: 32, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }} className="desktop-nav">
          <span style={{ display: "block", width: 1, height: 64, background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.5))" }} />
          <span style={{ ...S.condensed, fontSize: 10, letterSpacing: "0.4em", color: S.textMuted, textTransform: "uppercase", writingMode: "vertical-lr", transform: "rotate(180deg)" }}>Aufbau Collaborative</span>
          <span style={{ display: "block", width: 1, height: 64, background: "linear-gradient(to top, transparent, rgba(201,168,76,0.5))" }} />
        </div>

        {/* Scroll hint */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "bounce 2s infinite" }}>
          <span style={{ ...S.condensed, fontSize: 9, letterSpacing: "0.35em", color: S.textMuted, textTransform: "uppercase" }}>Scroll</span>
          <span style={{ display: "block", width: 1, height: 32, background: "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)" }} />
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section style={{ background: S.bgSurface, borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "60px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem" }} className="stats-grid">
            {stats.map((s, i) => (
              <AnimateOnScroll key={s.label} delay={i * 100}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ ...S.display, ...S.goldGrad, fontWeight: 300, lineHeight: 1, marginBottom: 10, fontSize: "clamp(2.4rem,5vw,3.8rem)" }}>{s.value}</div>
                  <div style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.28em", textTransform: "uppercase", color: S.textMuted }}>{s.label}</div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ───── ABOUT INTRO ───── */}
      <section style={{ padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="two-col">
            <AnimateOnScroll direction="left">
              <div>
                <SectionLabel text="About Us" />
                <h2 style={{ ...S.display, fontWeight: 300, lineHeight: 1.15, marginBottom: 24, fontSize: "clamp(2rem,4vw,3.4rem)" }}>
                  <span style={{ color: S.textPrimary }}>We Design.<br /></span>
                  <span style={{ fontStyle: "italic", ...S.goldGrad }}>We Build.<br /></span>
                  <span style={{ color: S.textPrimary }}>We Deliver.</span>
                </h2>
                <p style={{ ...S.body, color: S.textSecondary, lineHeight: 1.8, fontSize: 15, marginBottom: 16 }}>
                  Aufbau Collaborative is a premier architecture and construction firm based in Port Harcourt, Nigeria. We bring together visionary design and expert construction under one roof.
                </p>
                <p style={{ ...S.body, color: S.textSecondary, lineHeight: 1.8, fontSize: 15, marginBottom: 36 }}>
                  From initial concept through to final handover, our integrated approach ensures seamless project delivery — with quality craftsmanship at every stage.
                </p>
                <Link href="/about" className="btn-ghost" style={{ gap: 8, padding: "12px 28px", fontSize: 12, borderRadius: 4 }}>
                  Learn More <ArrowRight size={13} />
                </Link>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div style={{ position: "relative" }}>
                <div style={{ position: "relative", height: 500, borderRadius: 12, overflow: "hidden" }}>
                  <Image src="/images/auff.jpeg" alt="Aufbau Construction" fill style={{ objectFit: "cover", transition: "transform 0.7s ease" }} quality={85}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,12,0.55), transparent)" }} />
                </div>
                {/* Floating badge */}
                <div style={{ position: "absolute", bottom: -24, left: -24, padding: "20px 24px", borderRadius: 12, background: "rgba(14,14,20,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(201,168,76,0.25)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(201,168,76,0.15)" }}>
                      <MapPin size={16} color={S.gold} />
                    </div>
                    <div>
                      <p style={{ ...S.condensed, fontWeight: 600, fontSize: 13, letterSpacing: "0.1em", color: S.textPrimary }}>Port Harcourt</p>
                      <p style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.1em", color: S.textMuted }}>3rd Floor, Indigo Mall</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ───── SERVICES ───── */}
      <section style={{ background: S.bgSurface, padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <AnimateOnScroll>
            <div style={{ textAlign: "center", marginBottom: 72 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
                <span style={{ display: "block", width: 32, height: 1, background: S.gold }} />
                <span style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.38em", textTransform: "uppercase", color: S.gold }}>What We Do</span>
                <span style={{ display: "block", width: 32, height: 1, background: S.gold }} />
              </div>
              <h2 style={{ ...S.display, fontWeight: 300, fontSize: "clamp(2rem,4vw,3rem)", color: S.textPrimary }}>Our Core Services</h2>
            </div>
          </AnimateOnScroll>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }} className="two-col">
            {services.map((svc, i) => (
              <AnimateOnScroll key={svc.title} delay={i * 200}>
                <div style={{ position: "relative", overflow: "hidden", borderRadius: 16, height: 520, background: S.bgCard, border: S.border, cursor: "default" }}
                  className="service-card"
                >
                  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                    <Image src={svc.image} alt={svc.title} fill style={{ objectFit: "cover", opacity: 0.32, transition: "opacity 0.5s, transform 0.7s" }}
                      className="service-img" />
                  </div>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0A0A0C 30%, rgba(10,10,12,0.65) 65%, transparent 100%)" }} />

                  <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 36 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, background: "rgba(201,168,76,0.14)", border: "1px solid rgba(201,168,76,0.3)" }}>
                      <svc.icon size={22} color={S.gold} />
                    </div>
                    <h3 style={{ ...S.display, fontWeight: 300, fontSize: 32, color: S.textPrimary, marginBottom: 12 }}>{svc.title}</h3>
                    <p style={{ ...S.body, fontSize: 14, color: S.textSecondary, lineHeight: 1.75, marginBottom: 24 }}>{svc.description}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px", marginBottom: 28 }}>
                      {svc.features.map(f => (
                        <div key={f} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ width: 5, height: 5, borderRadius: "50%", background: S.gold, flexShrink: 0 }} />
                          <span style={{ ...S.condensed, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: S.textMuted }}>{f}</span>
                        </div>
                      ))}
                    </div>
                    <Link href={svc.href} className="btn-ghost" style={{ gap: 8, padding: "10px 22px", fontSize: 11, borderRadius: 4, alignSelf: "flex-start" }}>
                      Explore {svc.title} <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FEATURED BANNER ───── */}
      <section style={{ position: "relative", height: "60vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Image src="/images/nupo-deyon-daniel-86Q0tcIMLXY-unsplash.jpg" alt="Featured Project" fill style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10,10,12,0.93) 0%, rgba(10,10,12,0.55) 55%, transparent 100%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "0 2rem", width: "100%" }}>
          <AnimateOnScroll direction="left">
            <div style={{ maxWidth: 520 }}>
              <SectionLabel text="Featured Work" />
              <h2 style={{ ...S.display, fontWeight: 300, fontSize: "clamp(2rem,4vw,3.2rem)", color: S.textPrimary, lineHeight: 1.2, marginBottom: 20 }}>
                Our Projects Speak For Themselves
              </h2>
              <p style={{ ...S.body, fontSize: 14, color: S.textSecondary, lineHeight: 1.8, marginBottom: 32 }}>
                Explore our portfolio of completed construction and architecture projects across Port Harcourt and beyond.
              </p>
              <Link href="/projects" className="btn-gold" style={{ gap: 8, padding: "14px 32px", fontSize: 12, borderRadius: 4 }}>
                View All Projects <ArrowRight size={15} />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ───── WHY US ───── */}
      <section style={{ background: S.bgSurface, padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <AnimateOnScroll>
            <div style={{ textAlign: "center", marginBottom: 72 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
                <span style={{ display: "block", width: 32, height: 1, background: S.gold }} />
                <span style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.38em", textTransform: "uppercase", color: S.gold }}>Why Aufbau</span>
                <span style={{ display: "block", width: 32, height: 1, background: S.gold }} />
              </div>
              <h2 style={{ ...S.display, fontWeight: 300, fontSize: "clamp(2rem,4vw,3rem)", color: S.textPrimary }}>Built on Excellence</h2>
            </div>
          </AnimateOnScroll>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.5rem" }} className="four-col">
            {whyUs.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 100}>
                <div style={{ padding: "28px 24px", borderRadius: 14, background: S.bgCard, border: S.border, transition: "border-color 0.3s" }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)")}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}>
                    <item.icon size={20} color={S.gold} />
                  </div>
                  <h3 style={{ ...S.condensed, fontWeight: 600, letterSpacing: "0.15em", fontSize: 12, textTransform: "uppercase", color: S.textPrimary, marginBottom: 12 }}>{item.title}</h3>
                  <p style={{ ...S.body, fontSize: 13, color: S.textMuted, lineHeight: 1.75 }}>{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section style={{ padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <AnimateOnScroll>
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 24, padding: "80px 60px", textAlign: "center", background: "rgba(16,16,22,0.85)", border: "1px solid rgba(201,168,76,0.14)", backdropFilter: "blur(20px)" }}>
              {/* Dot grid */}
              <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "radial-gradient(circle, #C9A84C 1px, transparent 1px)", backgroundSize: "38px 38px" }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 24 }}>
                  <span style={{ display: "block", width: 32, height: 1, background: S.gold }} />
                  <span style={{ ...S.condensed, fontSize: 11, letterSpacing: "0.38em", textTransform: "uppercase", color: S.gold }}>Get Started</span>
                  <span style={{ display: "block", width: 32, height: 1, background: S.gold }} />
                </div>
                <h2 style={{ ...S.display, fontWeight: 300, fontSize: "clamp(2rem,4vw,3.2rem)", color: S.textPrimary, marginBottom: 20 }}>Ready to Build Your Vision?</h2>
                <p style={{ ...S.body, fontSize: 15, color: S.textSecondary, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.8 }}>
                  Whether you have a complete set of plans or just an idea, our team is ready to transform your vision into reality.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, marginBottom: 44 }}>
                  <a href="tel:+2348140138491" style={{ ...S.condensed, display: "flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", color: S.textSecondary, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = S.gold)} onMouseLeave={e => (e.currentTarget.style.color = S.textSecondary)}>
                    <Phone size={14} color={S.gold} />+234 814 013 8491
                  </a>
                  <a href="mailto:kelechiokwulehie@aufbaucollaborative.com" style={{ ...S.condensed, display: "flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: "0.12em", color: S.textSecondary, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = S.gold)} onMouseLeave={e => (e.currentTarget.style.color = S.textSecondary)}>
                    <Mail size={14} color={S.gold} />kelechiokwulehie@aufbaucollaborative.com
                  </a>
                </div>
                <Link href="/contact" className="btn-gold" style={{ gap: 8, padding: "16px 40px", fontSize: 12, borderRadius: 4 }}>
                  Start Your Project <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr !important; }
          .four-col { grid-template-columns: 1fr 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 540px) {
          .four-col { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
        .service-card:hover .service-img { opacity: 0.5 !important; transform: scale(1.06) !important; }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-6px); }
        }
        @media (max-width: 1024px) { .desktop-nav { display: none !important; } }
      `}</style>
    </main>
  );
}
