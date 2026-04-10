const stats = [
  { value: "5+",   label: "años operando mercados" },
  { value: "100%", label: "enfoque institucional" },
  { value: "3",    label: "mercados en simultáneo" },
];

export default function AuthoritySection() {
  return (
    <section style={{ padding: "56px 24px", background: "#0a0a0a" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">QUIÉNES SOMOS</span>
        </div>

        <h2 className="section-heading">No somos influencers. Somos traders.</h2>

        <p style={{ fontSize: 15, color: "#888", lineHeight: 1.73, marginBottom: 16 }}>
          GoodTrading nació de la frustración de operar mal durante años siguiendo lo que enseña la mayoría. Después de perder dinero con indicadores, señales y "setups", tomamos otro camino.
        </p>

        <p style={{ fontSize: 15, color: "#888", lineHeight: 1.73, marginBottom: 32 }}>
          Estudiamos cómo operan los institucionales. Aprendimos a leer el flujo de órdenes. Empezamos a ver el mercado como es, no como nos dijeron que era.
        </p>

        <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
          {stats.map((stat, i) => (
            <div key={i} style={{
              flex: "1 1 80px", minWidth: 80,
              background: "#141414", border: "1px solid #222",
              padding: 16, textAlign: "center",
            }}>
              <p style={{ fontSize: 26, fontWeight: 700, color: "#CC0000", marginBottom: 6 }}>
                {stat.value}
              </p>
              <p style={{ fontSize: 11, color: "#888", lineHeight: 1.45 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div style={{ border: "1px solid #222", padding: 16 }}>
          <p style={{ fontSize: 12, color: "#888", lineHeight: 1.65 }}>
            No prometemos resultados garantizados. El trading tiene riesgo. Lo que ofrecemos es un método, visión y herramientas. Los resultados dependen de vos.
          </p>
        </div>
      </div>
    </section>
  );
}
