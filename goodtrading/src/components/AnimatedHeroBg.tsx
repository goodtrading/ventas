export default function AnimatedHeroBg() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      overflow: "hidden", pointerEvents: "none", zIndex: 0,
    }}>
      <div style={{ position: "absolute", inset: 0, background: "#000" }} />
      <div style={{
        position: "absolute", top: "10%", left: "-20%",
        width: "140%", height: "40%",
        background: "#120000", opacity: 0.6,
      }} />
      <div style={{
        position: "absolute", top: "50%", left: "-20%",
        width: "140%", height: "40%",
        background: "#0a0000", opacity: 0.6,
      }} />

      {[
        { x: 60,  y: 120, size: 180, delay: "0s",    minOp: 0.05 },
        { x: 340, y: 260, size: 220, delay: "0.8s",  minOp: 0.03 },
        { x: 180, y: 480, size: 160, delay: "1.6s",  minOp: 0.04 },
        { x: 380, y: 560, size: 120, delay: "0.4s",  minOp: 0.02 },
      ].map((orb, i) => (
        <div key={i} style={{
          position: "absolute",
          left: orb.x - orb.size / 2,
          top: orb.y - orb.size / 2,
          width: orb.size, height: orb.size,
          borderRadius: "50%",
          background: "#cc0000",
          opacity: orb.minOp,
          animation: `orbPulse ${3 + i * 0.7}s ease-in-out ${orb.delay} infinite`,
        }} />
      ))}

      {[
        { y: 90,  op: 0.18, dur: "18s", delay: "0s",   h: 1,   angle: -3 },
        { y: 130, op: 0.10, dur: "22s", delay: "3s",   h: 0.8, angle: -5 },
        { y: 200, op: 0.22, dur: "16s", delay: "1.5s", h: 1.2, angle: -2 },
        { y: 280, op: 0.08, dur: "25s", delay: "0.5s", h: 0.7, angle: -6 },
        { y: 350, op: 0.16, dur: "20s", delay: "2s",   h: 1,   angle: -4 },
        { y: 420, op: 0.12, dur: "19s", delay: "4s",   h: 0.9, angle: -3 },
        { y: 490, op: 0.07, dur: "24s", delay: "1s",   h: 0.6, angle: -5 },
        { y: 560, op: 0.14, dur: "21s", delay: "2.5s", h: 1,   angle: -2 },
      ].map((line, i) => (
        <div key={i} style={{
          position: "absolute",
          top: line.y,
          left: "-75%",
          width: "250%",
          height: line.h,
          background: "#cc0000",
          opacity: line.op,
          transform: `rotate(${line.angle}deg)`,
          animation: `waveMove ${line.dur} linear ${line.delay} infinite`,
        }} />
      ))}
    </div>
  );
}
