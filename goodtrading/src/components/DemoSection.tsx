const tools = [
  {
    name: "Order Flow",
    description:
      "Ves cada orden que entra al mercado en tiempo real. Sabés si los compradores o vendedores están dominando antes de que el precio se mueva.",
  },
  {
    name: "Bookmap",
    description:
      "Visualizás la liquidez: dónde hay órdenes límite, dónde están los stops, qué niveles defienden los grandes. El mapa del mercado invisible.",
  },
  {
    name: "Perfil de Mercado",
    description:
      "Entendés qué niveles de precio aceptó el mercado y cuáles rechazó. Operás desde zonas de valor, no desde intuición.",
  },
];

export default function DemoSection() {
  return (
    <section style={{ padding: "56px 24px", background: "#0a0a0a" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">HERRAMIENTAS</span>
        </div>

        <h2 className="section-heading">
          Dejás los indicadores. Empezás a ver lo que ven los institucionales.
        </h2>

        <p style={{ fontSize: 15, color: "#888", lineHeight: 1.6, marginBottom: 36 }}>
          No son magia. Son herramientas profesionales que el retail ignora porque nadie se las mostró.
        </p>

        {tools.map((tool, i) => (
          <div key={i} style={{
            background: "#141414", border: "1px solid #222",
            padding: 20, marginBottom: 16,
          }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "#CC0000" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ fontSize: 18, fontWeight: 700, color: "#f0f0f0" }}>{tool.name}</span>
            </div>
            <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6 }}>{tool.description}</p>
          </div>
        ))}

        <div style={{ border: "1px solid #222", padding: 20, marginTop: 8 }}>
          <p style={{ fontSize: 15, color: "#f0f0f0", lineHeight: 1.6 }}>
            <strong style={{ color: "#CC0000" }}>Esto no es análisis técnico.</strong>{" "}
            Es leer el mercado como lo hace el dinero institucional. La diferencia es radical.
          </p>
        </div>
      </div>
    </section>
  );
}
