import { useRef, useState } from "react";
import "./ChargeHeart.css";

export default function ChargeHeart() {
  const [progress, setProgress] = useState(0);
  const [charged, setCharged] = useState(false);
  let timer = useRef(null);

  const start = () => {
    if (charged) return;
    let p = 0;

    timer.current = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(timer.current);
        setCharged(true);
      }
    }, 40);
  };

  const stop = () => {
    clearInterval(timer.current);
    if (!charged) setProgress(0);
  };

  const reset = () => {
    setProgress(0);
    setCharged(false);
  };

  return (
    <div className="charge-wrap">
      <div
        className={`charge-box ${charged ? "charged" : ""}`}
        onMouseDown={start}
        onMouseUp={stop}
        onMouseLeave={stop}
        onTouchStart={start}
        onTouchEnd={stop}
      >
        <div className="heart-icon">❤️</div>
        <div className="charge-bar">
          <div className="charge-fill" style={{ width: progress + "%" }} />
        </div>
      </div>

      {charged ? (
        <button className="mini-btn" onClick={reset}>Reset</button>
      ) : (
        <small>Hold the heart to charge it!</small>
      )}
    </div>
  );
}
