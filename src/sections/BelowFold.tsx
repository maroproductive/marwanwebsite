// framer-motion removed — all animations are CSS + IntersectionObserver
import React, { useState } from "react";
import { ChevronDown, Rocket, Store, UtensilsCrossed, Scissors, Dumbbell, Building2,
  ShoppingCart, CalendarCheck, Globe, MapPin, Search, Palette as PaletteIcon,
  Type, Languages, Zap, Smartphone, Code2, Wallet, HeadphonesIcon,
  MessageCircle, Instagram, Mail as MailIcon,
  Gauge, BarChart2, AtSign, Wrench, TrendingUp, Megaphone,
} from "lucide-react";
import {
  ACCENT, BG,
  WHATSAPP_LINK, EMAIL_LINK, INSTAGRAM_LINK,
  Reveal, SectionEyebrow, GlowButton,
} from "../lib/shared";

/* ── GlassCard — pure CSS hover ── */
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}
function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <div
      className={`relative rounded-[20px] border ${hover ? "glass-card" : ""} ${className}`}
      style={{
        background:  "linear-gradient(180deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 100%)",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      {children}
    </div>
  );
}

/* ── KareeMarketing Accordion ── */
export function KareeMarketing() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative py-10 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <div
            className="rounded-[20px] border overflow-hidden transition-colors duration-300"
            style={{
              background:  "linear-gradient(180deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 100%)",
              borderColor: open ? "rgba(0,229,208,0.35)" : "rgba(255,255,255,0.08)",
            }}
          >
            <button
              onClick={() => setOpen(!open)}
              className="w-full flex items-center justify-between px-7 py-5 text-left"
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: ACCENT, boxShadow: `0 0 8px ${ACCENT}` }}
                />
                <span className="text-white text-[16px] md:text-[18px] font-semibold tracking-tight">
                  Who is <span style={{ color: ACCENT }}>KareeMarketing</span>?
                </span>
              </div>
              <ChevronDown
                size={20}
                style={{ color: ACCENT }}
                className={`chevron${open ? " open" : ""}`}
              />
            </button>

            {/* CSS grid accordion — no library */}
            <div className={`accordion-body${open ? " open" : ""}`}>
              <div>
                <div className="px-7 pb-8 space-y-6">
                  <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.07)" }} />
                  <p className="text-white/60 text-[14.5px] leading-relaxed">
                    KareeMarketing helps businesses grow through professional digital marketing
                    services focused on increasing visibility, generating leads, and improving
                    online presence.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { Icon: Megaphone, title: "Social Media Management", desc: "Manage your business professionally across social media platforms with consistent branding, engaging content, audience growth, and strategic planning that strengthens your online presence." },
                      { Icon: TrendingUp, title: "Ads Management", desc: "Create and manage high-performing advertising campaigns across Meta platforms to generate more leads, increase sales, and maximize return on your advertising budget." },
                    ].map(({ Icon, title, desc }) => (
                      <div
                        key={title}
                        className="rounded-[16px] border p-5"
                        style={{ background: "rgba(0,229,208,0.03)", borderColor: "rgba(0,229,208,0.15)" }}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                          style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.2)" }}
                        >
                          <Icon size={18} style={{ color: ACCENT }} />
                        </div>
                        <h4 className="text-white text-[14.5px] font-semibold mb-2">{title}</h4>
                        <p className="text-white/50 text-[13px] leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 space-y-4">
                    <p className="text-white/50 text-[13.5px]">Need marketing together with your new website?</p>
                    <div className="flex flex-wrap gap-3">
                      <GlowButton href="https://wa.me/96171816046" className="!py-2 !px-5 !text-[13px]">
                        <MessageCircle size={15} /> WhatsApp KareeMarketing
                      </GlowButton>
                      <GlowButton variant="secondary" href="https://www.instagram.com/karimarketing1?igsh=MW5ocno5aWdsejQ5eQ==" className="!py-2 !px-5 !text-[13px]">
                        <Instagram size={15} /> Instagram
                      </GlowButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Pricing ── */
const PRICING = [
  { icon: Rocket,          title: "Landing Page",              price: 350,  desc: "One page, built to convert." },
  { icon: Store,           title: "Small Business Website",    price: 500,  desc: "Multi-page site for your brand." },
  { icon: UtensilsCrossed, title: "Restaurant Website + Menu", price: 500,  desc: "Menu, location & atmosphere." },
  { icon: Scissors,        title: "Salon / Clinic Website",    price: 500,  desc: "Booking-ready, elegant design." },
  { icon: Dumbbell,        title: "Gym Website",               price: 500,  desc: "Bold pages that drive signups." },
  { icon: Building2,       title: "Real Estate Website",       price: 1000, desc: "Listings & lead capture built in." },
  { icon: ShoppingCart,    title: "E-Commerce Store",          price: 1000, desc: "Full storefront, ready to sell." },
  { icon: CalendarCheck,   title: "Booking System",            price: 1000, desc: "Automated scheduling for clients." },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 px-6 md:px-10">
      {/* Static glow — no animation */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-[140px] opacity-[0.07]"
        style={{ background: ACCENT }}
      />
      <div className="max-w-7xl mx-auto relative">
        <Reveal className="text-center mb-14">
          <SectionEyebrow>Investment</SectionEyebrow>
          <h2 className="text-[30px] md:text-[42px] font-semibold text-white tracking-tight">Transparent Pricing</h2>
          <p className="mt-4 text-white/55 text-[15px] max-w-md mx-auto">High-quality websites with no hidden costs.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <GlassCard className="p-6 h-full flex flex-col">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(0,229,208,0.08)", border: "1px solid rgba(0,229,208,0.2)" }}
                >
                  <p.icon size={18} style={{ color: ACCENT }} />
                </div>
                <h3 className="text-white text-[15px] font-medium mb-1">{p.title}</h3>
                <p className="text-white/45 text-[13px] mb-5">{p.desc}</p>
                <div className="mt-auto">
                  <div className="text-[28px] font-semibold text-white mb-4">${p.price}</div>
                  <a
                    href={`https://wa.me/96170492273?text=${encodeURIComponent(`Hi! I'm interested in the *${p.title}* package ($${p.price}). Can we get started?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-full py-2.5 text-[13px] font-medium border transition-all duration-250 flex items-center justify-center hover:bg-[#00E5D0] hover:text-black hover:border-[#00E5D0]"
                    style={{ borderColor: "rgba(0,229,208,0.35)", color: ACCENT }}
                  >
                    Get Started
                  </a>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Additional Services ── */
const ADDONS = [
  { icon: Globe,       title: "Domain & Hosting Setup",      price: "$50" },
  { icon: MapPin,      title: "Google Maps Integration",     price: "$50" },
  { icon: Building2,   title: "Google Business Setup",       price: "$50" },
  { icon: Search,      title: "Basic SEO",                   price: "$100" },
  { icon: PaletteIcon, title: "Logo Redesign",               price: "$100" },
  { icon: Type,        title: "Extra Page",                  price: "$50" },
  { icon: Languages,   title: "Arabic / English Language",   price: "$100" },
  { icon: Wrench,      title: "Website Maintenance",         price: "From $25/mo" },
  { icon: Gauge,       title: "Website Speed Optimization",  price: null },
  { icon: BarChart2,   title: "Analytics Setup",             price: null },
  { icon: AtSign,      title: "Professional Business Email", price: null },
];

export function AdditionalServices() {
  return (
    <section className="relative py-10 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <GlassCard className="p-8 md:p-12" hover={false}>
            <h3 className="text-white text-[22px] md:text-[26px] font-semibold mb-8">Additional Services</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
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
                    {a.price && (
                      <span className="text-white/40 text-[12.5px] whitespace-nowrap">{a.price}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Process ── */
const PROCESS_STEPS = [
  { n: "01", title: "Discovery",   desc: "We discuss your business and goals." },
  { n: "02", title: "Planning",    desc: "Wireframes and project planning." },
  { n: "03", title: "Design",      desc: "Modern UI tailored to your brand." },
  { n: "04", title: "Development", desc: "Fast and responsive coding." },
  { n: "05", title: "Launch",      desc: "Testing, deployment and support." },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <SectionEyebrow>How It Works</SectionEyebrow>
          <h2 className="text-[30px] md:text-[42px] font-semibold text-white tracking-tight">My Process</h2>
        </Reveal>

        <div className="relative">
          {/* Horizontal connector line — desktop */}
          <div
            className="hidden md:block absolute top-6 left-0 right-0 h-px"
            style={{ background: "rgba(255,255,255,0.07)" }}
          />

          <div className="grid md:grid-cols-5 gap-10 md:gap-6">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.n} className="text-center" delay={i * 80}>
                <div
                  className="relative z-10 mx-auto mb-5 w-12 h-12 rounded-full flex items-center justify-center text-[13px] font-semibold"
                  style={{ background: BG, border: `1.5px solid ${ACCENT}`, color: ACCENT }}
                >
                  {s.n}
                </div>
                <h3 className="text-white text-[15px] font-medium mb-2">{s.title}</h3>
                <p className="text-white/50 text-[13px] leading-relaxed max-w-[180px] mx-auto">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Why Choose Me ── */
const WHY = [
  { icon: Zap,            title: "Fast Delivery" },
  { icon: PaletteIcon,    title: "Modern Design" },
  { icon: Search,         title: "SEO Ready" },
  { icon: Smartphone,     title: "Mobile Responsive" },
  { icon: Code2,          title: "Clean Code" },
  { icon: Wallet,         title: "Affordable Pricing" },
  { icon: HeadphonesIcon, title: "Support After Launch" },
];

export function WhyChooseMe() {
  return (
    <section className="relative py-20 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-12">
          <SectionEyebrow>The Difference</SectionEyebrow>
          <h2 className="text-[30px] md:text-[42px] font-semibold text-white tracking-tight">Why Choose Me</h2>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {WHY.map((w) => (
              <div
                key={w.title}
                className="flex items-center gap-2.5 rounded-full border px-5 py-3 transition-colors duration-200 hover:border-white/20"
                style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}
              >
                <w.icon size={14} style={{ color: ACCENT }} />
                <span className="text-white/80 text-[13.5px]">{w.title}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── FAQ ── */
const FAQS = [
  { q: "How long does a website take?",         a: "Most landing pages take 5–7 days. Full business sites typically take 2–3 weeks depending on scope and content readiness." },
  { q: "Do you provide hosting?",               a: "Yes — I can set up domain and hosting for you, or work with hosting you already have." },
  { q: "Can I edit my website?",                a: "Yes. I build with easy-to-manage content areas, and I'll walk you through updating text and images yourself." },
  { q: "Can you redesign my existing website?", a: "Absolutely. I can rebuild your current site with a modern design while keeping the content you already have." },
  { q: "Do you build e-commerce stores?",       a: "Yes, full online stores with product pages, cart, and secure checkout are part of what I offer." },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="relative py-24 px-6 md:px-10">
      <div className="max-w-2xl mx-auto">
        <Reveal className="text-center mb-12">
          <SectionEyebrow>Questions</SectionEyebrow>
          <h2 className="text-[30px] md:text-[42px] font-semibold text-white tracking-tight">FAQ</h2>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <Reveal key={f.q} delay={i * 50}>
                <div
                  className="rounded-[16px] border overflow-hidden"
                  style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="text-white text-[14.5px] font-medium pr-4">{f.q}</span>
                    <ChevronDown
                      size={17}
                      style={{ color: ACCENT }}
                      className={`shrink-0 chevron${isOpen ? " open" : ""}`}
                    />
                  </button>

                  <div className={`accordion-body${isOpen ? " open" : ""}`}>
                    <div>
                      <p className="px-6 pb-5 text-white/55 text-[13.5px] leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
export function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6 md:px-10">
      {/* Static glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-[140px] opacity-[0.09]"
        style={{ background: ACCENT }}
      />
      <Reveal className="max-w-3xl mx-auto text-center relative">
        <h2 className="text-[30px] md:text-[46px] font-semibold text-white tracking-tight leading-tight">
          Ready to Grow Your Business?
        </h2>
        <p className="mt-5 text-white/55 text-[16px] max-w-lg mx-auto">
          Let's build a website that helps your business stand out.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <GlowButton href={WHATSAPP_LINK}><MessageCircle size={16} /> WhatsApp</GlowButton>
          <GlowButton variant="secondary" href={EMAIL_LINK}><MailIcon size={16} /> Email</GlowButton>
          <GlowButton variant="secondary" href={INSTAGRAM_LINK}><Instagram size={16} /> Instagram</GlowButton>
        </div>
      </Reveal>
    </section>
  );
}

/* ── Footer ── */
export function Footer() {
  const quickLinks = ["Pricing", "FAQ", "Contact"];
  return (
    <footer
      className="relative border-t px-6 md:px-10 py-12"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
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
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/35 mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-[13.5px] text-white/55 hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div
          className="mt-10 pt-6 flex items-center justify-center"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-[12.5px] text-white/30">© 2026 Marwan Web Dev. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
