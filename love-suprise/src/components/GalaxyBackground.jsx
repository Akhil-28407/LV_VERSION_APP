import { useEffect, useRef } from "react";
import "./GalaxyBackground.css";

export default function GalaxyBackground({ enabled = true }) {
  const canvasRef = useRef();

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w, h, stars = [], req;

    function init() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      stars = [];
      const count = Math.floor((w * h) / 8000);

      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 + 0.3,
          alpha: Math.random(),
        });
      }
    }

    function draw() {
      // Romantic gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, '#1a0a2e');
      gradient.addColorStop(0.5, '#3d1a52');
      gradient.addColorStop(1, '#6b2d5c');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      stars.forEach(s => {
        ctx.beginPath();
        ctx.globalAlpha = s.alpha;
        // Mix of white and pink tinted stars
        ctx.fillStyle = Math.random() > 0.7 ? '#ffc0e3' : '#ffffff';
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        s.alpha += (Math.random() - 0.5) * 0.04;
        s.alpha = Math.max(0.2, Math.min(1, s.alpha));
      });

      req = requestAnimationFrame(draw);
    }

    init();
    draw();

    window.addEventListener("resize", init);

    return () => {
      cancelAnimationFrame(req);
      window.removeEventListener("resize", init);
    };
  }, [enabled]);

  return <canvas ref={canvasRef} className="galaxy-canvas" />;
}
