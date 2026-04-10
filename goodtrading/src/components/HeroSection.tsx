import { useEffect, useRef } from "react";
import AnimatedHeroBg from "./AnimatedHeroBg";

interface Props { onCTA: () => void; }

export default function HeroSection({ onCTA }: Props) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    el.style.animation = "fadeSlideUp 0.9s ease 0.2s both";
  }, []);

  return (
    <section style={{
      position: "relative",
      minHeight: 580,
      display: "flex",
      alignItems: "flex-end",
      padding: "107px 24px 64px",
      background: "#000",
      overflow: "hidden",
    }}>
      <AnimatedHeroBg />
      <div style={{
        position: "absolute", inset: 0,
        background: "rgba(0,0,0,0.55)", zIndex: 1,
      }} />
      <div ref={contentRef} style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 680 }}>
        <div style={{
          display: "inline-block",
          border: "1px solid #CC0000",
          padding: "4px 10px",
          marginBottom: 20,
        }}>
          <span style={{
            fontSize: 11, fontWeight: 600,
            letterSpacing: 3, color: "#CC0000",
          }}>GOODTRADING</span>
        </div>

        <h1 style={{
          fontSize: "clamp(30px, 6vw, 42px)",
          fontWeight: 700, color: "#fff",
          lineHeight: 1.15, marginBottom: 20,
          letterSpacing: -0.5,
        }}>
          Dejaste de ganar.<br />Pero seguís operando.
        </h1>

        <p style={{
          fontSize: 16, color: "#999",
          lineHeight: 1.65, marginBottom: 36,
          maxWidth: 520,
        }}>
          No es mala suerte. Es que estás usando las herramientas equivocadas.
          Los institucionales ven el mercado diferente. Vos también podés.
        </p>

        <button
          onClick={onCTA}
          style={{
            display: "block", width: "100%", maxWidth: 480,
            padding: "18px 0", background: "#CC0000",
            color: "#fff", fontSize: 15, fontWeight: 700,
            letterSpacing: 2, marginBottom: 14, border: "none",
            cursor: "pointer", transition: "opacity 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          ACCEDER AHORA
        </button>

        <p style={{
          fontSize: 12, color: "#444",
          textAlign: "center", letterSpacing: 0.5,
          maxWidth: 480,
        }}>
          Sin promesas falsas. Sin humo. Solo método.
        </p>
      </div>
    </section>
  );
}
