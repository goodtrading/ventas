const insights = [
  {
    title: "El mercado busca liquidez.",
    body: "Los grandes actores necesitan ejecutar órdenes enormes. Para hacerlo, necesitan tu stop, tu miedo, tu euforia. Ahí es donde el precio va primero.",
  },
  {
    title: "Los institucionales dejan huella.",
    body: "Cada vez que un banco o fondo entra al mercado, deja rastros en el flujo de órdenes. Si sabés leerlos, sabés adónde va el precio.",
  },
  {
    title: "La ejecución lo es todo.",
    body: "No alcanza con saber el análisis. La diferencia entre ganar y perder está en el nivel de precio donde entrás. Un tick puede cambiar todo.",
  },
];

export default function RevelationSection() {
  return (
    <section style={{ padding: "56px 24px", background: "#0d0d0d" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">LA REVELACIÓN</span>
        </div>

        <h2 className="section-heading">
          El mercado no es aleatorio.<br />Tiene lógica. Pero no la que te enseñaron.
        </h2>

        <p style={{ fontSize: 15, color: "#888", lineHeight: 1.6, marginBottom: 36 }}>
          No hablamos de predicciones. Hablamos de entender cómo fluye el dinero real.
        </p>

        {insights.map((item, i) => (
          <div key={i} style={{
            display: "flex", gap: 16,
            paddingTop: 24, paddingBottom: 24,
            borderBottom: i < insights.length - 1 ? "1px solid #1e1e1e" : "none",
          }}>
            <div style={{
              width: 3, minHeight: 60, background: "#CC0000", flexShrink: 0,
            }} />
            <div>
              <p style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 8 }}>
                {item.title}
              </p>
              <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6 }}>
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
