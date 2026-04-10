const problems = [
  {
    number: "01",
    title: "Usás indicadores.",
    body: "RSI, MACD, Bollinger Bands. Estudias patrones. Buscas la vela perfecta. Y aun así perdés.",
  },
  {
    number: "02",
    title: "Seguís señales de terceros.",
    body: "Pagás señales. Las ejecutás tarde. El mercado ya se movió. Tu stop salta.",
  },
  {
    number: "03",
    title: "No entendés por qué te mueven el stop.",
    body: "Tu stop es exactamente donde los institucionales buscan liquidez. No es casualidad.",
  },
  {
    number: "04",
    title: "Comprás cuando sube. Vendés cuando baja.",
    body: "El retail siempre llega tarde. Los institucionales ya están adentro cuando vos comprás.",
  },
];

export default function ProblemSection() {
  return (
    <section style={{ padding: "56px 24px", background: "#0a0a0a" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">EL PROBLEMA</span>
        </div>

        <h2 className="section-heading">Por qué el 90% del retail pierde.</h2>

        <p style={{ fontSize: 15, color: "#888", lineHeight: 1.6, marginBottom: 36 }}>
          No es que el trading es imposible. Es que nadie te enseñó cómo funciona realmente.
        </p>

        {problems.map((item) => (
          <div key={item.number} style={{
            border: "1px solid #222",
            padding: 20, marginBottom: 16,
          }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "#CC0000", marginBottom: 8 }}>
              {item.number}
            </p>
            <p style={{ fontSize: 17, fontWeight: 700, color: "#f0f0f0", marginBottom: 8 }}>
              {item.title}
            </p>
            <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6 }}>
              {item.body}
            </p>
          </div>
        ))}

        <div style={{
          borderLeft: "3px solid #CC0000",
          paddingLeft: 16, paddingTop: 16, paddingBottom: 16,
          paddingRight: 16,
          background: "#141414", marginTop: 8,
        }}>
          <p style={{ fontSize: 15, color: "#f0f0f0", lineHeight: 1.6, fontStyle: "italic" }}>
            "Si seguís haciendo lo mismo que siempre, vas a seguir perdiendo lo mismo que siempre."
          </p>
        </div>
      </div>
    </section>
  );
}
