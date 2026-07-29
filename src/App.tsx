import React, { useState, useEffect, Suspense, lazy } from "react";
import { Menu, X, ArrowRight, Check } from "lucide-react";
import { ACCENT, BG, GlowButton } from "./lib/shared";

// Lazy-load everything below the fold — icons + section code loads only after hero paints
const BelowFold = lazy(() =>
  import("./sections/BelowFold").then((m) => ({
    default: () => (
      <>
        <m.KareeMarketing />
        <m.Pricing />
        <m.AdditionalServices />
        <m.Process />
        <m.WhyChooseMe />
        <m.FAQ />
        <m.Contact />
        <m.Footer />
      </>
    ),
  }))
);

/* ── Navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const links = ["Home", "Pricing", "Process", "FAQ", "Contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background:     scrolled ? "rgba(7,7,7,0.80)" : "rgba(7,7,7,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom:   scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo */}
        <div className="flex items-baseline gap-1.5">
          <a href="#home" className="text-[14px] font-semibold tracking-[0.18em] text-white">
            MARWAN<span style={{ color: ACCENT }}>.</span>WEB DEV
          </a>
          <a
            href="https://www.instagram.com/karimarketing1?igsh=MW5ocno5aWdsejQ5eQ=="
            target="_blank" rel="noopener noreferrer"
            className="text-[11px] font-medium tracking-[0.12em] text-white/45 hover:text-white/70 transition-colors"
          >
            × <span style={{ color: ACCENT }}>KareeMarketing</span>
          </a>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-[13px] font-medium text-white/70 hover:text-white transition-colors relative group"
              >
                {l}
                <span
                  className="absolute -bottom-1.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: ACCENT }}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <GlowButton
            href="https://wa.me/96170492273"
            className="!py-2.5 !px-5 !text-[13px]"
          >
            Get a Quote <ArrowRight size={14} />
          </GlowButton>
        </div>

        <button
          className="md:hidden text-white p-1"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu — CSS transition, no library */}
      <div
        className="md:hidden overflow-hidden"
        style={{
          maxHeight:  open ? "400px" : "0",
          opacity:    open ? 1 : 0,
          transition: "max-height 0.35s ease, opacity 0.25s ease",
          background: "rgba(7,7,7,0.98)",
        }}
      >
        <ul className="flex flex-col px-6 py-6 gap-5">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-[15px] text-white/80 hover:text-white transition-colors"
              >
                {l}
              </a>
            </li>
          ))}
          <GlowButton
            href="https://wa.me/96170492273"
            className="!py-2.5 !px-5 !text-[13px] w-full"
          >
            Get a Quote
          </GlowButton>
        </ul>
      </div>
    </header>
  );
}

/* ── Device Mockup — pure CSS, no JS tilt/float ── */
function DeviceMock() {
  return (
    <div className="relative w-full h-[400px] md:h-[480px] flex items-center justify-center animate-hero-device">
      {/* Ambient glow — static, no animation */}
      <div
        className="absolute w-[360px] h-[360px] rounded-full blur-[100px] opacity-30 pointer-events-none"
        style={{ background: ACCENT }}
      />

      {/* Laptop */}
      <div
        className="relative z-10"
        style={{ width: "clamp(280px, 76%, 400px)" }}
      >
        <div
          className="rounded-[14px] border p-2"
          style={{
            borderColor: "rgba(255,255,255,0.1)",
            background:  "rgba(13,15,15,0.75)",
          }}
        >
          <div
            className="rounded-[10px] overflow-hidden aspect-[16/10]"
            style={{ background: "#0B0D0D" }}
          >
            <div
              className="h-6 flex items-center gap-1.5 px-3"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-white/20" />
              ))}
            </div>
            <div className="p-4 space-y-2.5">
              <div className="h-3 w-2/3 rounded-full" style={{ background: "rgba(0,229,208,0.5)" }} />
              <div className="h-2 w-full rounded-full bg-white/10" />
              <div className="h-2 w-5/6 rounded-full bg-white/10" />
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div
                  className="h-14 rounded-lg"
                  style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.25)" }}
                />
                <div className="h-14 rounded-lg bg-white/5" />
                <div className="h-14 rounded-lg bg-white/5" />
              </div>
            </div>
          </div>
          <div className="h-2 w-20 mx-auto mt-1 rounded-b-lg bg-white/10" />
        </div>
      </div>

      {/* Phone */}
      <div
        className="absolute right-2 md:right-6 bottom-4 z-20 w-[100px] rounded-[18px] border p-1.5"
        style={{
          borderColor: "rgba(255,255,255,0.12)",
          background:  "rgba(13,15,15,0.9)",
          boxShadow:   "0 16px 48px rgba(0,0,0,0.5)",
        }}
      >
        <div
          className="rounded-[12px] overflow-hidden aspect-[9/18]"
          style={{ background: "#0B0D0D" }}
        >
          <div className="p-2 space-y-2">
            <div className="h-2 w-1/2 rounded-full" style={{ background: ACCENT }} />
            <div
              className="h-9 rounded-lg"
              style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.2)" }}
            />
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Hero ── */
const BADGES = ["Responsive", "Fast Loading", "SEO Optimized", "Secure", "Modern UI"];

function Hero() {
  return (
    <section
      id="home"
      className="relative pt-36 pb-20 md:pt-44 md:pb-28 px-6 md:px-10 overflow-hidden"
    >
      {/* Static ambient gradient — no JS animation */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full blur-[130px] opacity-[0.15]"
        style={{ background: ACCENT }}
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text */}
        <div className="animate-hero-text">
          <h1 className="text-[38px] leading-[1.08] md:text-[54px] md:leading-[1.06] font-semibold text-white tracking-tight">
            High-Performance Websites That{" "}
            <span style={{ color: ACCENT }}>Grow Your Business</span>
          </h1>
          <p className="mt-5 text-[16px] md:text-[17px] text-white/60 leading-relaxed max-w-lg">
            I design and develop fast, modern, responsive websites that help
            businesses build trust, attract customers, and increase sales.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {BADGES.map((b) => (
              <div key={b} className="flex items-center gap-2 text-[13px] text-white/55">
                <Check size={13} style={{ color: ACCENT }} /> {b}
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <GlowButton href="https://wa.me/96170492273">
              Get a Quote <ArrowRight size={15} />
            </GlowButton>
          </div>
        </div>

        {/* Device visual */}
        <DeviceMock />
      </div>
    </section>
  );
}

/* ── Loading fallback ── */
function SectionSkeleton() {
  return (
    <div className="w-full py-16 flex justify-center">
      <div
        className="w-7 h-7 rounded-full border-2 animate-spin"
        style={{ borderColor: `${ACCENT} transparent transparent transparent` }}
      />
    </div>
  );
}

/* ── App ── */
export default function App() {
  return (
    <div style={{ background: BG }} className="min-h-screen antialiased">
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionSkeleton />}>
        <BelowFold />
      </Suspense>
    </div>
  );
}
