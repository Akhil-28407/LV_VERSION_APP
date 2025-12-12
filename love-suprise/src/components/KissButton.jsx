import { useState } from "react";
import "./KissButton.css";

export default function KissButton({ label = "Send a Kiss 💋" }) {
  const [kisses, setKisses] = useState([]);

  function spawnKiss() {
    const id = Date.now();
    setKisses(k => [...k, { id, left: Math.random() * 80 + 10 }]);
    setTimeout(() => {
      setKisses(k => k.filter(x => x.id !== id));
    }, 2500);
  }

  return (
    <div className="kiss-area">
      <button className="kiss-btn" onClick={spawnKiss}>{label}</button>

      {kisses.map(k => (
        <div key={k.id} className="kiss-emoji" style={{ left: `${k.left}%` }}>
          💋
        </div>
      ))}
    </div>
  );
}
