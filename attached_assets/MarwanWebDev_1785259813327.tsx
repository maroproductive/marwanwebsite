import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Menu, X, ArrowRight, Check, ChevronDown,
  Rocket, Store, UtensilsCrossed, Scissors, Dumbbell, Building2,
  ShoppingCart, CalendarCheck, LayoutDashboard,
  Globe, MapPin, Search, Palette as PaletteIcon, Type, Languages,
  Zap, Smartphone, Code2, Wallet, HeadphonesIcon,
  MessageCircle, Instagram, Mail as MailIcon,
} from "lucide-react";

/* ---------------------------------------------------------
   TOKENS
   bg      #070707  (near-black)
   surface #0D0F0F  (card base, glass over this)
   accent  #00E5D0  (cyan/turquoise)
   accentDim #00A99A
   text    #F5F7F6
   muted   #8B9490
   line    rgba(255,255,255,0.08)
--------------------------------------------------------- */

const ACCENT = "#00E5D0";
const BG = "#070707";

/* Contact links */
const WHATSAPP_LINK = "https://wa.me/96170492273";
const EMAIL_LINK = "mailto:marwanweb.dev@gmail.com";
const INSTAGRAM_LINK = "https://www.instagram.com/marwan.web.dev?igsh=NHZ1bm1saGpmcjBk&utm_source=qr";

function useReveal() {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  };
}

function GlowButton({ children, variant = "primary", className = "", href, ...props }) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-medium tracking-wide transition-all duration-300 group overflow-hidden";
  const Tag = href ? "a" : "button";
  const linkProps = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  if (variant === "primary") {
    return (
      <Tag
        {...linkProps}
        {...props}
        className={`${base} text-black ${className}`}
        style={{
          background: ACCENT,
          boxShadow: "0 0 0 rgba(0,229,208,0)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 40px 4px rgba(0,229,208,0.45)`)}
        onMouseLeave={(e) => (e.currentTarget.style.boxShadow = `0 0 0 rgba(0,229,208,0)`)}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Tag>
    );
  }
  return (
    <Tag
      {...linkProps}
      {...props}
      className={`${base} text-white border ${className}`}
      style={{ borderColor: "rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.03)" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,229,208,0.5)";
        e.currentTarget.style.background = "rgba(0,229,208,0.06)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.16)";
        e.currentTarget.style.background = "rgba(255,255,255,0.03)";
      }}
    >
      {children}
    </Tag>
  );
}

function GlassCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-[20px] border backdrop-blur-xl ${className}`}
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 100%)",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      {children}
    </motion.div>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="flex items-center gap-2 justify-center mb-4">
      <span className="h-px w-6" style={{ background: ACCENT }} />
      <span className="text-[12px] font-medium tracking-[0.25em] uppercase" style={{ color: ACCENT }}>
        {children}
      </span>
      <span className="h-px w-6" style={{ background: ACCENT }} />
    </div>
  );
}

/* ---------------------------------------------------------
   NAVBAR
--------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "Services", "Pricing", "Process", "FAQ", "Contact"];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(7,7,7,0.55)" : "rgba(7,7,7,0.85)",
        backdropFilter: "blur(18px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <div className="flex items-center gap-3">
          <a href="#home" className="text-[14px] font-semibold tracking-[0.18em] text-white">
            MARWAN<span style={{ color: ACCENT }}>.</span>WEB DEV
          </a>
          <span
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] font-medium tracking-wide text-white/55"
            style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.02)" }}
          >
            <span className="opacity-50">×</span> Partner: <span style={{ color: ACCENT }}>KareeMarketing</span>
          </span>
        </div>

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
          <GlowButton className="!py-2.5 !px-5 !text-[13px]">
            Get a Quote <ArrowRight size={14} />
          </GlowButton>
        </div>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(7,7,7,0.98)" }}
          >
            <ul className="flex flex-col px-6 py-6 gap-5">
              <li className="text-[12px] text-white/45">
                <span className="opacity-50">×</span> Partner: <span style={{ color: ACCENT }}>KareeMarketing</span>
              </li>
              {links.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="text-[15px] text-white/80"
                  >
                    {l}
                  </a>
                </li>
              ))}
              <GlowButton className="!py-2.5 !px-5 !text-[13px] w-full">Get a Quote</GlowButton>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------------------------------------------------
   HERO — signature element: floating device stack over a
   slow-drifting cyan mesh, with parallax on mouse move.
--------------------------------------------------------- */
function DeviceMock() {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: px * 10, y: py * -10 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative w-full h-[420px] md:h-[520px] flex items-center justify-center"
    >
      {/* glow */}
      <div
        className="absolute w-[420px] h-[420px] rounded-full blur-[110px] opacity-40"
        style={{ background: ACCENT }}
      />

      {/* laptop */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`, transformStyle: "preserve-3d" }}
        className="relative z-10 w-[340px] md:w-[420px] rounded-[16px] border p-2"
        style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(13,15,15,0.7)", backdropFilter: "blur(20px)" }}
      >
        <div className="rounded-[10px] overflow-hidden aspect-[16/10]" style={{ background: "#0B0D0D" }}>
          <div className="h-6 flex items-center gap-1.5 px-3" style={{ background: "rgba(255,255,255,0.03)" }}>
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <div className="p-4 space-y-2.5">
            <div className="h-3 w-2/3 rounded-full" style={{ background: "rgba(0,229,208,0.5)" }} />
            <div className="h-2 w-full rounded-full bg-white/10" />
            <div className="h-2 w-5/6 rounded-full bg-white/10" />
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="h-14 rounded-lg" style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.25)" }} />
              <div className="h-14 rounded-lg bg-white/5" />
              <div className="h-14 rounded-lg bg-white/5" />
            </div>
          </div>
        </div>
        <div className="h-2 w-24 mx-auto mt-1 rounded-b-lg bg-white/10" />
      </motion.div>

      {/* phone */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute right-2 md:right-6 bottom-2 z-20 w-[110px] rounded-[20px] border p-1.5"
        style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(13,15,15,0.85)", backdropFilter: "blur(20px)", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}
      >
        <div className="rounded-[14px] overflow-hidden aspect-[9/18]" style={{ background: "#0B0D0D" }}>
          <div className="p-2.5 space-y-2">
            <div className="h-2 w-1/2 rounded-full" style={{ background: ACCENT }} />
            <div className="h-10 rounded-lg" style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.2)" }} />
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Hero() {
  const badges = ["Responsive", "Fast Loading", "SEO Optimized", "Secure", "Modern UI"];
  return (
    <section id="home" className="relative pt-40 pb-24 md:pt-48 md:pb-32 px-6 md:px-10 overflow-hidden">
      {/* ambient drifting gradient */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full blur-[140px] opacity-20"
        style={{ background: ACCENT }}
      />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">
        <motion.div {...useReveal()}>
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-7" style={{ borderColor: "rgba(0,229,208,0.3)", background: "rgba(0,229,208,0.05)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: ACCENT }} />
            <span className="text-[12px] text-white/80 tracking-wide">Now booking projects in Tripoli & remote</span>
          </div>

          <h1 className="text-[40px] leading-[1.08] md:text-[58px] md:leading-[1.06] font-semibold text-white tracking-tight">
            High-Performance Websites That{" "}
            <span style={{ color: ACCENT }}>Grow Your Business</span>
          </h1>

          <p className="mt-6 text-[16px] md:text-[17px] text-white/60 leading-relaxed max-w-lg">
            I design and develop fast, modern, responsive websites that help businesses build trust, attract customers, and increase sales.
          </p>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3">
            {badges.map((b) => (
              <div key={b} className="flex items-center gap-2 text-[13px] text-white/55">
                <Check size={14} style={{ color: ACCENT }} />
                {b}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          <DeviceMock />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   SERVICES
--------------------------------------------------------- */
const SERVICES = [
  { icon: Rocket, title: "Landing Page", desc: "A focused single page built to convert visitors into leads." },
  { icon: Store, title: "Small Business Website", desc: "A trustworthy digital home that showcases what you offer." },
  { icon: UtensilsCrossed, title: "Restaurant Website", desc: "Menu, ambience, and location, presented beautifully." },
  { icon: Scissors, title: "Salon / Clinic Website", desc: "Elegant booking-first sites for beauty & wellness brands." },
  { icon: Dumbbell, title: "Gym Website", desc: "Bold, high-energy pages that convert visitors into members." },
  { icon: Building2, title: "Real Estate Website", desc: "Listings, galleries, and inquiries, built to sell property." },
  { icon: ShoppingCart, title: "E-Commerce Store", desc: "A full storefront to sell products online, securely." },
  { icon: CalendarCheck, title: "Booking System", desc: "Let clients schedule appointments without a phone call." },
  { icon: LayoutDashboard, title: "Custom Dashboard", desc: "Internal tools tailored to how your business actually runs." },
];

function Services() {
  return (
    <section id="services" className="relative py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div {...useReveal()} className="text-center mb-16">
          <SectionEyebrow>What I Build</SectionEyebrow>
          <h2 className="text-[32px] md:text-[44px] font-semibold text-white tracking-tight">Services</h2>
          <p className="mt-4 text-white/55 text-[15px] max-w-md mx-auto">
            Professional websites built to help your business grow.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div key={s.title} {...useReveal()} transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}>
              <GlassCard className="p-7 h-full group">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.2)" }}
                >
                  <s.icon size={19} style={{ color: ACCENT }} />
                </div>
                <h3 className="text-white text-[16px] font-medium mb-2">{s.title}</h3>
                <p className="text-white/50 text-[13.5px] leading-relaxed">{s.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   PRICING
--------------------------------------------------------- */
const PRICING = [
  { icon: Rocket, title: "Landing Page", price: 350, desc: "One page, built to convert." },
  { icon: Store, title: "Small Business Website", price: 500, desc: "Multi-page site for your brand." },
  { icon: UtensilsCrossed, title: "Restaurant Website + Menu", price: 500, desc: "Menu, location & atmosphere." },
  { icon: Scissors, title: "Salon / Clinic Website", price: 500, desc: "Booking-ready, elegant design." },
  { icon: Dumbbell, title: "Gym Website", price: 500, desc: "Bold pages that drive signups." },
  { icon: Building2, title: "Real Estate Website", price: 1000, desc: "Listings & lead capture built in.", featured: true },
  { icon: ShoppingCart, title: "E-Commerce Store", price: 1000, desc: "Full storefront, ready to sell." },
  { icon: CalendarCheck, title: "Booking System", price: 1000, desc: "Automated scheduling for clients." },
];

function Pricing() {
  return (
    <section id="pricing" className="relative py-28 px-6 md:px-10">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[160px] opacity-[0.08]"
        style={{ background: ACCENT }}
      />
      <div className="max-w-7xl mx-auto relative">
        <motion.div {...useReveal()} className="text-center mb-16">
          <SectionEyebrow>Investment</SectionEyebrow>
          <h2 className="text-[32px] md:text-[44px] font-semibold text-white tracking-tight">Transparent Pricing</h2>
          <p className="mt-4 text-white/55 text-[15px] max-w-md mx-auto">
            High-quality websites with no hidden costs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING.map((p, i) => (
            <motion.div key={p.title} {...useReveal()} transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}>
              <GlassCard
                className="p-7 h-full flex flex-col"
                hover
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.2)" }}
                >
                  <p.icon size={19} style={{ color: ACCENT }} />
                </div>
                <h3 className="text-white text-[15.5px] font-medium mb-1">{p.title}</h3>
                <p className="text-white/45 text-[13px] mb-6">{p.desc}</p>
                <div className="mt-auto">
                  <div className="text-[30px] font-semibold text-white mb-5">
                    ${p.price}
                  </div>
                  <button
                    className="w-full rounded-full py-2.5 text-[13px] font-medium border transition-all duration-300"
                    style={{ borderColor: "rgba(0,229,208,0.35)", color: ACCENT }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = ACCENT;
                      e.currentTarget.style.color = "#000";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = ACCENT;
                    }}
                  >
                    Get Started
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   ADDITIONAL SERVICES
--------------------------------------------------------- */
const ADDONS = [
  { icon: Globe, title: "Domain & Hosting Setup", price: "$50" },
  { icon: MapPin, title: "Google Maps Integration", price: "$50" },
  { icon: Building2, title: "Google Business Setup", price: "$50" },
  { icon: Search, title: "Basic SEO", price: "$100" },
  { icon: PaletteIcon, title: "Logo Redesign", price: "$100" },
  { icon: Type, title: "Extra Page", price: "$50" },
  { icon: Languages, title: "Arabic / English Language", price: "$100" },
];

function AdditionalServices() {
  return (
    <section className="relative py-10 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div {...useReveal()}>
          <GlassCard className="p-8 md:p-12" hover={false}>
            <h3 className="text-white text-[24px] md:text-[28px] font-semibold mb-8">Additional Services</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
              {ADDONS.map((a) => (
                <div key={a.title} className="flex items-center gap-4">
                  <div
                    className="w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"
                    style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.18)" }}
                  >
                    <a.icon size={15} style={{ color: ACCENT }} />
                  </div>
                  <div className="flex-1 flex items-baseline justify-between gap-3">
                    <span className="text-white/75 text-[13.5px]">{a.title}</span>
                    <span className="text-white/40 text-[12.5px] whitespace-nowrap">{a.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   PROCESS
--------------------------------------------------------- */
const PROCESS = [
  { n: "01", title: "Discovery", desc: "We discuss your business and goals." },
  { n: "02", title: "Planning", desc: "Wireframes and project planning." },
  { n: "03", title: "Design", desc: "Modern UI tailored to your brand." },
  { n: "04", title: "Development", desc: "Fast and responsive coding." },
  { n: "05", title: "Launch", desc: "Testing, deployment and support." },
];

function Process() {
  return (
    <section id="process" className="relative py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div {...useReveal()} className="text-center mb-20">
          <SectionEyebrow>How It Works</SectionEyebrow>
          <h2 className="text-[32px] md:text-[44px] font-semibold text-white tracking-tight">My Process</h2>
        </motion.div>

        <div className="relative">
          {/* connecting line */}
          <div className="hidden md:block absolute top-6 left-0 right-0 h-px" style={{ background: "rgba(255,255,255,0.08)" }}>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full origin-left"
              style={{ background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)` }}
            />
          </div>

          <div className="grid md:grid-cols-5 gap-10 md:gap-6">
            {PROCESS.map((s, i) => (
              <motion.div
                key={s.n}
                {...useReveal()}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center relative"
              >
                <div
                  className="relative z-10 mx-auto mb-5 w-12 h-12 rounded-full flex items-center justify-center text-[13px] font-semibold"
                  style={{ background: BG, border: `1.5px solid ${ACCENT}`, color: ACCENT }}
                >
                  {s.n}
                </div>
                <h3 className="text-white text-[15.5px] font-medium mb-2">{s.title}</h3>
                <p className="text-white/50 text-[13px] leading-relaxed max-w-[180px] mx-auto">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   WHY CHOOSE ME
--------------------------------------------------------- */
const WHY = [
  { icon: Zap, title: "Fast Delivery" },
  { icon: PaletteIcon, title: "Modern Design" },
  { icon: Search, title: "SEO Ready" },
  { icon: Smartphone, title: "Mobile Responsive" },
  { icon: Code2, title: "Clean Code" },
  { icon: Wallet, title: "Affordable Pricing" },
  { icon: HeadphonesIcon, title: "Support After Launch" },
];

function WhyChooseMe() {
  return (
    <section className="relative py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div {...useReveal()} className="text-center mb-14">
          <SectionEyebrow>The Difference</SectionEyebrow>
          <h2 className="text-[32px] md:text-[44px] font-semibold text-white tracking-tight">Why Choose Me</h2>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-4">
          {WHY.map((w, i) => (
            <motion.div
              key={w.title}
              {...useReveal()}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex items-center gap-2.5 rounded-full border px-5 py-3"
              style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}
            >
              <w.icon size={15} style={{ color: ACCENT }} />
              <span className="text-white/80 text-[13.5px]">{w.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   FAQ
--------------------------------------------------------- */
const FAQS = [
  { q: "How long does a website take?", a: "Most landing pages take 5–7 days. Full business sites typically take 2–3 weeks depending on scope and content readiness." },
  { q: "Do you provide hosting?", a: "Yes — I can set up domain and hosting for you, or work with hosting you already have." },
  { q: "Can I edit my website?", a: "Yes. I build with easy-to-manage content areas, and I'll walk you through updating text and images yourself." },
  { q: "Can you redesign my existing website?", a: "Absolutely. I can rebuild your current site with a modern design while keeping the content you already have." },
  { q: "Do you build e-commerce stores?", a: "Yes, full online stores with product pages, cart, and secure checkout are part of what I offer." },
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative py-28 px-6 md:px-10">
      <div className="max-w-2xl mx-auto">
        <motion.div {...useReveal()} className="text-center mb-14">
          <SectionEyebrow>Questions</SectionEyebrow>
          <h2 className="text-[32px] md:text-[44px] font-semibold text-white tracking-tight">FAQ</h2>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <motion.div key={f.q} {...useReveal()} transition={{ duration: 0.5, delay: i * 0.05 }}>
              <div
                className="rounded-[16px] border overflow-hidden"
                style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}
              >
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-white text-[14.5px] font-medium pr-4">{f.q}</span>
                  <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={17} style={{ color: ACCENT }} />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-white/55 text-[13.5px] leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   CONTACT
--------------------------------------------------------- */
function Contact() {
  return (
    <section id="contact" className="relative py-28 px-6 md:px-10">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[160px] opacity-[0.1]"
        style={{ background: ACCENT }}
      />
      <motion.div {...useReveal()} className="max-w-3xl mx-auto text-center relative">
        <h2 className="text-[32px] md:text-[48px] font-semibold text-white tracking-tight leading-tight">
          Ready to Grow Your Business?
        </h2>
        <p className="mt-5 text-white/55 text-[16px] max-w-lg mx-auto">
          Let's build a website that helps your business stand out.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <GlowButton href={WHATSAPP_LINK}>
            <MessageCircle size={16} /> WhatsApp
          </GlowButton>
          <GlowButton variant="secondary" href={EMAIL_LINK}>
            <MailIcon size={16} /> Email
          </GlowButton>
          <GlowButton variant="secondary" href={INSTAGRAM_LINK}>
            <Instagram size={16} /> Instagram
          </GlowButton>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------------------------------------------------
   FOOTER
--------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative border-t px-6 md:px-10 py-12" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.18em] text-white">
          MARWAN<span style={{ color: ACCENT }}>.</span>WEB DEV
          <span className="text-[10px] font-normal tracking-normal text-white/35">× KareeMarketing</span>
        </div>

        <div className="text-[12.5px] text-white/35 text-center md:text-right">
          <p>© 2026 Marwan Web Dev</p>
          <p>Made with ❤️ in Lebanon</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------
   APP
--------------------------------------------------------- */
export default function App() {
  return (
    <div style={{ background: BG }} className="min-h-screen font-sans antialiased scroll-smooth" >
      <style>{`
        html { scroll-behavior: smooth; }
        * { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        ::selection { background: rgba(0,229,208,0.3); color: white; }
        body { background: ${BG}; }
      `}</style>
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <AdditionalServices />
      <Process />
      <WhyChooseMe />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
