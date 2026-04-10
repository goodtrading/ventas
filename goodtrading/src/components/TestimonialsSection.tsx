const testimonials = [
  {
    id: "t1",
    message: "Lo que transmiten es precisión y seguridad, gracias por el buen contenido !!!",
    highlight: "precisión y seguridad",
    label: "Miembro GoodTrading",
    time: "11:05 p.m.",
  },
  {
    id: "t2",
    message: "Que hay miles de cursos por ahí, pero como este no vas a encontrar... No vi que enseñen esto en ningún lado. Es todo lo mismo desde diferentes puntos de vista nada mas.",
    highlight: "como este no vas a encontrar",
    label: "Alumno Bootcamp",
    time: "4:49 p.m.",
  },
  {
    id: "t3",
    message: "Es comunidad vip hermano, mucha información premium. Es muy barato lo que sale. En ningún lado de habla hispana te dan esa info a ese precio.",
    highlight: "mucha información premium",
    label: "Miembro comunidad",
    time: "4:28 p.m.",
  },
  {
    id: "t4",
    message: "Si hacés el curso y hacés lo que aprendés, y no seguís tus emociones... Es el paso a ser rentable.",
    highlight: "Es el paso a ser rentable",
    label: "Alumno Mentoría",
    time: "11:13 a.m.",
  },
];

function HighlightedMessage({ message, highlight }: { message: string; highlight: string }) {
  const parts = message.split(highlight);
  return (
    <p style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 10, color: "#999" }}>
      {parts.map((part, i, arr) => (
        <span key={i}>
          {part}
          {i < arr.length - 1 && (
            <strong style={{ color: "#fff", fontWeight: 600 }}>{highlight}</strong>
          )}
        </span>
      ))}
    </p>
  );
}

export default function TestimonialsSection() {
  return (
    <section style={{ padding: "56px 24px", background: "#0d0d0d" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">COMUNIDAD</span>
        </div>

        <h2 className="section-heading">Resultados que no se inventan.</h2>

        <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, marginBottom: 40 }}>
          Prueba social real de traders que cambiaron su forma de leer el mercado.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 40 }}>
          {testimonials.map((item) => (
            <div key={item.id} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{
                display: "flex", alignItems: "center",
                gap: 8, paddingLeft: 20,
              }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#CC0000" }} />
                <span style={{ fontSize: 11, fontWeight: 500, color: "#888", letterSpacing: 0.5 }}>
                  Canal GoodTrading · {item.label}
                </span>
              </div>

              <div style={{
                position: "relative",
                background: "#1a1a1a", border: "1px solid #242424",
                borderRadius: 2, padding: "16px 18px 16px 22px",
                marginLeft: 12,
              }}>
                <div style={{
                  position: "absolute", left: 0, top: 0, bottom: 0,
                  width: 2, background: "#CC0000",
                }} />
                <HighlightedMessage message={item.message} highlight={item.highlight} />
                <p style={{ fontSize: 11, color: "#444", textAlign: "right", letterSpacing: 0.3 }}>
                  {item.time} · leído
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: "1px solid #1e1e1e", paddingTop: 28,
          display: "flex", alignItems: "flex-start", gap: 14,
        }}>
          <div style={{ width: 20, height: 1.5, background: "#CC0000", marginTop: 9, flexShrink: 0 }} />
          <p style={{ fontSize: 13, color: "#444", lineHeight: 1.65, fontStyle: "italic", letterSpacing: 0.2 }}>
            Menos ruido. Más contexto. Mejores decisiones.
          </p>
        </div>
      </div>
    </section>
  );
}
