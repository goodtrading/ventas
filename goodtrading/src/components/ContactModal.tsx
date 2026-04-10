import { useEffect } from "react";

interface Props { open: boolean; onClose: () => void; }

export default function ContactModal({ open, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.75)",
        display: "flex", alignItems: "flex-end", justifyContent: "center",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#141414", width: "100%", maxWidth: 600,
          padding: "20px 24px 48px",
          animation: "modalIn 0.3s ease both",
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{
          width: 40, height: 4, background: "#333",
          borderRadius: 2, margin: "0 auto 24px",
        }} />

        <p style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 8 }}>
          Contacto
        </p>
        <p style={{ fontSize: 14, color: "#888", marginBottom: 28 }}>
          Elegí cómo querés hablar con nosotros.
        </p>

        <a
          href="https://t.me/chinirabanal"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          style={{
            display: "block",
            border: "1px solid #CC0000",
            background: "#1a0000",
            padding: 18, marginBottom: 12,
            transition: "opacity 0.2s", textDecoration: "none",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.8")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          <p style={{ fontSize: 14, fontWeight: 700, letterSpacing: 2, color: "#CC0000", marginBottom: 4 }}>
            TELEGRAM
          </p>
          <p style={{ fontSize: 13, color: "#666" }}>@chinirabanal — Respuesta en menos de 24hs</p>
        </a>

        <a
          href="https://instagram.com/goodtrading_academy"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          style={{
            display: "block",
            border: "1px solid #333",
            padding: 18, marginBottom: 12,
            transition: "opacity 0.2s", textDecoration: "none",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.8")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          <p style={{ fontSize: 14, fontWeight: 700, letterSpacing: 2, color: "#fff", marginBottom: 4 }}>
            INSTAGRAM
          </p>
          <p style={{ fontSize: 13, color: "#666" }}>@goodtrading_academy — DM directo</p>
        </a>

        <button
          onClick={onClose}
          style={{
            display: "block", width: "100%", paddingTop: 16, paddingBottom: 16,
            marginTop: 8, background: "none", border: "none",
            color: "#555", fontSize: 14, fontWeight: 500, cursor: "pointer",
          }}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
