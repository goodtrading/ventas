import { useState } from "react";

const plans = [
  {
    id: "canal",
    badge: null,
    name: "Canal Privado + Terminal",
    tagline: "El primer paso",
    description:
      "Acceso al canal de Telegram + la Terminal institucional de GoodTrading, con contexto de mercado, niveles clave y ejecución en tiempo real.",
    features: [
      "Contexto de mercado diario (gamma + liquidez)",
      "Watchlist semanal con escenarios claros",
      "Ideas de trade en tiempo real",
      "Acceso a la comunidad privada",
      "Acceso a la Terminal GoodTrading",
    ],
    cta: "ACCEDER AHORA",
    highlighted: false,
  },
  {
    id: "bootcamp",
    badge: "MÁS ELEGIDO",
    name: "Bootcamp",
    tagline: "La formación completa",
    description:
      "Aprendés a leer el mercado desde cero usando Order Flow y Perfil de Mercado. Con mentorías en vivo.",
    features: [
      "Módulos estructurados paso a paso",
      "Mentorías en vivo",
      "Acceso al canal privado",
      "Grabaciones de todas las sesiones",
      "Soporte continuo",
    ],
    cta: "EMPEZAR AHORA",
    highlighted: true,
  },
  {
    id: "mentoria",
    badge: null,
    name: "Mentoría 1 a 1",
    tagline: "Acompañamiento directo",
    description:
      "Acompañamiento directo para llevar tu operativa a nivel profesional.",
    features: [
      "Sesiones privadas en vivo",
      "Corrección de operativa en tiempo real",
      "Plan de trading personalizado",
      "Lectura institucional (Order Flow + contexto)",
      "Psicología aplicada a ejecución real",
    ],
    cta: "APLICAR A MENTORÍA",
    highlighted: false,
  },
];

export default function OfferSection({ onCTA }: { onCTA: () => void }) {
  const [selected, setSelected] = useState("bootcamp");
  const plan = plans.find((p) => p.id === selected)!;

  return (
    <section style={{ padding: "56px 24px", background: "#0d0d0d" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">LA OFERTA</span>
        </div>

        <h2 className="section-heading">Elegí tu punto de entrada.</h2>

        <p style={{ fontSize: 15, color: "#888", lineHeight: 1.6, marginBottom: 32 }}>
          Tres niveles. Uno para cada momento de tu proceso. Sin presión.
        </p>

        <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
          {plans.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              style={{
                flex: "1 1 80px",
                border: `1px solid ${selected === p.id ? "#CC0000" : "#222"}`,
                background: selected === p.id ? "#CC0000" : "transparent",
                color: selected === p.id ? "#fff" : "#888",
                padding: "10px 8px",
                fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
                cursor: "pointer", transition: "all 0.18s",
              }}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div style={{
          border: `1px solid ${plan.highlighted ? "#CC0000" : "#222"}`,
          background: "#141414", padding: 24,
        }}>
          {plan.badge && (
            <div style={{
              display: "inline-block", background: "#CC0000",
              padding: "4px 10px", marginBottom: 16,
            }}>
              <span style={{ color: "#fff", fontSize: 10, fontWeight: 700, letterSpacing: 2 }}>
                {plan.badge}
              </span>
            </div>
          )}

          <p style={{ fontSize: 12, fontWeight: 500, color: "#555", letterSpacing: 1.5, marginBottom: 6, textTransform: "uppercase" }}>
            {plan.tagline}
          </p>
          <p style={{ fontSize: 24, fontWeight: 700, color: "#fff", marginBottom: 16 }}>
            {plan.name}
          </p>
          <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6, marginBottom: 20 }}>
            {plan.description}
          </p>

          <div style={{ height: 1, background: "#222", marginBottom: 20 }} />

          {plan.features.map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
              <div style={{
                width: 6, height: 6, background: "#CC0000",
                flexShrink: 0, marginTop: 6,
              }} />
              <span style={{ fontSize: 14, color: "#ccc", lineHeight: 1.45 }}>{f}</span>
            </div>
          ))}

          <button
            onClick={onCTA}
            style={{
              display: "block", width: "100%", marginTop: 24,
              padding: "16px 0",
              background: plan.highlighted ? "#CC0000" : "transparent",
              border: `1px solid ${plan.highlighted ? "#CC0000" : "#444"}`,
              color: plan.highlighted ? "#fff" : "#888",
              fontSize: 13, fontWeight: 700, letterSpacing: 2,
              cursor: "pointer", transition: "opacity 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            {plan.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
