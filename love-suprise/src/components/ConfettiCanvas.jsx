import { useEffect, useRef } from "react";
import "./ConfettiCanvas.css";

export default function ConfettiCanvas({ trigger }) {
  const ref = useRef();

  useEffect(() => {
    if (!trigger) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    let confetti = [];
    const colors = ["#ff6aa2", "#ffd166", "#6ee7b7", "#a78bfa", "#ff85c1"];

    for (let i = 0; i < 120; i++) {
      confetti.push({
        x: Math.random() * w,
        y: Math.random() * -h,
        r: Math.random() * 8 + 3,
        c: colors[Math.floor(Math.random() * colors.length)],
        vx: Math.random() * 2 - 1,
        vy: Math.random() * 3 + 2,
      });
    }

    function update() {
      ctx.clearRect(0, 0, w, h);
      confetti.forEach(c => {
        ctx.fillStyle = c.c;
        ctx.fillRect(c.x, c.y, c.r, c.r * 0.6);

        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.03; // gravity
      });

      confetti = confetti.filter(c => c.y < h + 20);
      if (confetti.length > 0) requestAnimationFrame(update);
    }

    update();
  }, [trigger]);

  return <canvas ref={ref} className="confetti-canvas" />;
}
