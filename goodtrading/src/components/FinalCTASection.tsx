interface Props { onCTA: () => void; }

export default function FinalCTASection({ onCTA }: Props) {
  return (
    <div style={{ background: "#0a0a0a" }}>
      <section style={{ padding: "56px 24px 64px", maxWidth: 680, margin: "0 auto" }}>
        <div style={{ width: 48, height: 3, background: "#CC0000", marginBottom: 40 }} />

        <p style={{
          fontSize: "clamp(26px, 5vw, 34px)",
          fontWeight: 700, color: "#fff",
          lineHeight: 1.25, letterSpacing: -0.5,
        }}>
          Si seguís haciendo lo mismo,
        </p>
        <p style={{
          fontSize: "clamp(26px, 5vw, 34px)",
          fontWeight: 700, color: "#CC0000",
          lineHeight: 1.35, letterSpacing: -0.5, marginBottom: 28,
        }}>
          vas a seguir perdiendo.
        </p>

        <p style={{ fontSize: 15, color: "#777", lineHeight: 1.73, marginBottom: 40, maxWidth: 520 }}>
          Hay una forma diferente de ver el mercado. Ya la probamos. Funciona.
          La pregunta es si estás dispuesto a aprenderla.
        </p>

        <button
          onClick={onCTA}
          style={{
            display: "block", width: "100%", maxWidth: 480,
            padding: "20px 0", background: "#CC0000",
            color: "#fff", fontSize: 15, fontWeight: 700,
            letterSpacing: 3, border: "none",
            cursor: "pointer", marginBottom: 14,
            animation: "pulse 2.4s ease-in-out infinite",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          ACCEDER AHORA
        </button>

        <p style={{ fontSize: 12, color: "#3a3a3a", textAlign: "center", maxWidth: 480 }}>
          Sin compromisos. Sin promesas vacías. Sin suerte.
        </p>
      </section>

      <footer style={{
        borderTop: "1px solid #1c1c1c",
        paddingTop: 56, paddingBottom: 0,
        paddingLeft: 24, paddingRight: 24,
        background: "#080808",
        display: "flex", flexDirection: "column", alignItems: "center",
      }}>
        <div style={{ position: "relative", width: 100, height: 100, marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{
            position: "absolute", width: 108, height: 108,
            borderRadius: "50%", border: "1.5px solid #CC0000",
            animation: "glow 4s ease-in-out infinite",
          }} />
          <img
            src="/logo.png"
            alt="GoodTrading Logo"
            style={{ width: 84, height: 84, objectFit: "contain", position: "relative", zIndex: 1 }}
          />
        </div>

        <p style={{ fontSize: 18, fontWeight: 700, color: "#fff", letterSpacing: 6, marginBottom: 8 }}>
          GOODTRADING
        </p>
        <p style={{ fontSize: 12, color: "#444", letterSpacing: 1, marginBottom: 40 }}>
          Trading institucional para el retail
        </p>

        <div style={{ height: 1, width: "100%", maxWidth: 680, background: "#1c1c1c", marginBottom: 32 }} />

        <p style={{
          fontSize: 13, color: "#3a3a3a", textAlign: "center",
          lineHeight: 1.7, fontStyle: "italic", letterSpacing: 0.2,
          paddingLeft: 8, paddingRight: 8, marginBottom: 40, maxWidth: 480,
        }}>
          "El mercado no se mueve por indicadores.<br />
          Se mueve por liquidez, posicionamiento y ejecución."
        </p>

        <div style={{
          borderTop: "1px solid #161616", width: "100%",
          paddingTop: 20, paddingBottom: 32, textAlign: "center",
        }}>
          <p style={{ fontSize: 11, color: "#2e2e2e", letterSpacing: 0.5 }}>
            © 2026 GoodTrading — Todos los derechos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}
