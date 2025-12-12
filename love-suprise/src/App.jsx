import { useState } from "react";
import Surprise from "./Surprise";
import GalaxyBackground from "./components/GalaxyBackground";
import "./App.css";

function App() {
  const [start, setStart] = useState(false);
  const [galaxyOn, setGalaxyOn] = useState(true);

  return (
    <>
      {start && <GalaxyBackground enabled={galaxyOn} />}

      <div className="container">
        {!start ? (
          <div className="center">
            <h1 className="title">Hey Chaitra 💖</h1>
            <p className="subtitle">I made something special for you...</p>

            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button className="btn" onClick={() => setStart(true)}>
                Open Surprise 🎁
              </button>

              <button className="btn secondary" onClick={() => setGalaxyOn(g => !g)}>
                {galaxyOn ? "Galaxy: On" : "Galaxy: Off"}
              </button>
            </div>
          </div>
        ) : (
          <Surprise />
        )}
      </div>
    </>
  );
}

export default App;
