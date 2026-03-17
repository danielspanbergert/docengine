"use client";

import { motion } from "framer-motion";

function FloatingAsset({
  src,
  className,
  delay = 0,
  width = 220,
}: {
  src: string;
  className?: string;
  delay?: number;
  width?: number;
}) {
  // Randomize float duration between 8–14s based on the src path
  const floatDuration = 8 + ((src.charCodeAt(src.length - 5) || 0) % 7);

  return (
    <motion.div
      className={`absolute pointer-events-auto ${className ?? ""}`}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -12, 0],
      }}
      transition={{
        opacity: { duration: 0.8, delay, ease: "easeOut" },
        scale: { duration: 0.8, delay, ease: "easeOut" },
        y: {
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      whileHover={{
        scale: 1.05,
        filter: "blur(0px)",
        opacity: 0.75,
        transition: {
          type: "spring",
          stiffness: 200,
          damping: 20,
        },
      }}
      style={{
        width,
        filter: "blur(2px)",
        opacity: 0.45,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        draggable={false}
        style={{
          width: "100%",
          height: "auto",
          objectFit: "contain",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />
    </motion.div>
  );
}

export function HeroGeometric({
  badge = "Webdesign · Nur für Zahnarztpraxen",
  title1 = "Ihre Patienten",
  title2 = "googeln. Was",
  title3 = "finden sie?",
  description = "Wir analysieren, modernisieren und sichern Ihre digitale Präsenz — spezialisiert ausschließlich auf Zahnarztpraxen in Deutschland.",
}: {
  badge?: string;
  title1?: string;
  title2?: string;
  title3?: string;
  description?: string;
}) {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        padding: "9rem 2.5rem 5rem",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 20% 50%, var(--primary-ring), transparent 60%),
              radial-gradient(ellipse 40% 40% at 80% 20%, rgba(30,157,241,0.06), transparent 50%)
            `,
          }}
        />

        {/* Floating SVG assets — curated selection of 6, spread across hero */}
        {/* Top-left area (similar to original .s1 position) */}
        <FloatingAsset
          src="/assets/1.svg"
          className="top-[18%] left-[-2%]"
          delay={0.2}
          width={280}
        />

        {/* Top-right area (similar to .s4) */}
        <FloatingAsset
          src="/assets/4.svg"
          className="top-[10%] right-[18%]"
          delay={0.5}
          width={200}
        />

        {/* Center-left (similar to .s5) */}
        <FloatingAsset
          src="/assets/10.svg"
          className="top-[5%] left-[22%]"
          delay={0.8}
          width={180}
        />

        {/* Bottom-right area (similar to .s2) */}
        <FloatingAsset
          src="/assets/3.svg"
          className="top-[65%] right-[-1%]"
          delay={0.4}
          width={260}
        />

        {/* Bottom-left area (similar to .s3) */}
        <FloatingAsset
          src="/assets/18.svg"
          className="bottom-[12%] left-[5%]"
          delay={0.7}
          width={220}
        />

        {/* Mid-right floating */}
        <FloatingAsset
          src="/assets/19.svg"
          className="top-[38%] right-[6%]"
          delay={1.0}
          width={190}
        />
      </div>

      {/* Hero content */}
      <div
        className="relative z-10 flex items-center justify-between w-full gap-12"
        style={{ maxWidth: 1200, margin: "0 auto" }}
      >
        <div className="flex-1" style={{ maxWidth: 680 }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-7"
            style={{
              padding: "0.3rem 0.85rem",
              border: "1px solid var(--border)",
              borderRadius: 999,
              background: "var(--bg-card)",
              fontSize: "0.75rem",
              color: "var(--fg-muted)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            <span
              className="animate-pulse"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--primary)",
                display: "inline-block",
              }}
            />
            {badge}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3rem, 6.5vw, 5.8rem)",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              marginBottom: "1.4rem",
            }}
          >
            <span className="block" style={{ color: "var(--fg)" }}>
              {title1}
            </span>
            <span className="block" style={{ color: "var(--fg)" }}>
              {title2}
            </span>
            <span
              className="block relative"
              style={{ color: "var(--primary)" }}
            >
              {title3}
              <span
                className="absolute left-0 right-0 bottom-[-2px]"
                style={{
                  height: 3,
                  background: "var(--primary)",
                  borderRadius: 2,
                  opacity: 0.35,
                }}
              />
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
            style={{
              fontSize: "1.05rem",
              color: "var(--fg-muted)",
              fontWeight: 300,
              maxWidth: 480,
              lineHeight: 1.75,
              marginBottom: "2.25rem",
            }}
          >
            {description}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.8 }}
            className="flex gap-3.5 flex-wrap items-center"
          >
            <a
              href="#check"
              className="inline-flex items-center gap-1.5"
              style={{
                padding: "0.75rem 1.75rem",
                background: "var(--primary)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--radius-btn)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                fontWeight: 500,
                textDecoration: "none",
                boxShadow: "var(--shadow-primary)",
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="9 11 12 14 22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              Kostenloser Website-Check
            </a>
            <a
              href="#leistungen"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.65rem 1.4rem",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-btn)",
                background: "transparent",
                color: "var(--fg)",
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                textDecoration: "none",
              }}
            >
              Leistungen ansehen →
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 1.0 }}
            className="flex gap-10 flex-wrap"
            style={{
              marginTop: "3.5rem",
              paddingTop: "2.5rem",
              borderTop: "1px solid var(--border)",
            }}
          >
            <div className="flex flex-col gap-0.5">
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "var(--fg)",
                  lineHeight: 1,
                }}
              >
                78<em style={{ color: "var(--primary)", fontStyle: "normal" }}>%</em>
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "var(--fg-muted)",
                  maxWidth: 120,
                  lineHeight: 1.4,
                }}
              >
                der Zahnarzt-Sites haben kritische Mängel
              </div>
            </div>
            <div className="flex flex-col gap-0.5">
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "var(--fg)",
                  lineHeight: 1,
                }}
              >
                3<em style={{ color: "var(--primary)", fontStyle: "normal" }}>s</em>
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "var(--fg-muted)",
                  maxWidth: 120,
                  lineHeight: 1.4,
                }}
              >
                bis Patienten die Seite verlassen
              </div>
            </div>
            <div className="flex flex-col gap-0.5">
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "var(--fg)",
                  lineHeight: 1,
                }}
              >
                100<em style={{ color: "var(--primary)", fontStyle: "normal" }}>%</em>
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "var(--fg-muted)",
                  maxWidth: 120,
                  lineHeight: 1.4,
                }}
              >
                Fokus auf Zahnarztpraxen
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
