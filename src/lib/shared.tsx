import React, { useState, useEffect, useRef } from "react";

export const ACCENT = "#00E5D0";
export const BG     = "#070707";

export const WHATSAPP_LINK  = "https://wa.me/96170492273";
export const EMAIL_LINK     = "mailto:marwanweb.dev@gmail.com";
export const INSTAGRAM_LINK =
  "https://www.instagram.com/marwan.web.dev?igsh=NHZ1bm1saGpmcjBk&utm_source=qr";

/* ── Reveal hook — IntersectionObserver, zero library cost ── */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref    = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.08, rootMargin: "-40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, inView };
}

/* ── Reveal wrapper component ── */
interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
}
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const { ref, inView } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal${inView ? " in-view" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/* ── GlowButton — CSS only, no framer-motion ── */
type GlowButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary";
    className?: string;
    href?: string;
  };

export function GlowButton({
  children,
  variant = "primary",
  className = "",
  href,
  ...props
}: GlowButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-medium tracking-wide transition-all duration-300";
  const Tag  = (href ? "a" : "button") as React.ElementType;
  const link = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  if (variant === "primary") {
    return (
      <Tag
        {...link}
        {...props}
        className={`${base} text-black hover:shadow-glow ${className}`}
        style={{ background: ACCENT }}
      >
        {children}
      </Tag>
    );
  }
  return (
    <Tag
      {...link}
      {...props}
      className={`${base} text-white border border-white/16 bg-white/[0.03] hover:border-accent/50 hover:bg-accent/6 ${className}`}
    >
      {children}
    </Tag>
  );
}

/* ── SectionEyebrow ── */
export function SectionEyebrow({ children }: { children: React.ReactNode }) {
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
