import { useState } from "react";
import "./Reasons.css";

const reasons = [
  "Your smile has the power to turn my worst days into the best ones.",
  "You understand my silence and my words equally well.",
  "Every moment with you feels like a blessing I never knew I deserved.",
  "You inspire me to dream bigger and be braver.",
  "Your kindness and compassion make the world beautiful.",
  "You laugh at my terrible jokes and make me feel like a comedian.",
  "With you, I've found my safe place, my home.",
  "You believe in me even when I doubt myself.",
  "You love me for who I am, flaws and all.",
  "You are my today and all of my tomorrows."
];

export default function Reasons({ onComplete, onBack }) {
  const [currentReason, setCurrentReason] = useState(0);

  const handleNext = () => {
    if (currentReason < reasons.length - 1) {
      setCurrentReason(currentReason + 1);
    } else {
      onComplete && onComplete();
    }
  };

  return (
    <div className="reasons-wrap">
      <h2>10 Reasons Why I Love You</h2>
      <div className="reasons-list" style={{ minHeight: "200px" }}>
        <div className="reason-card fade-in" key={currentReason} style={{ 
          animation: "fadeIn 0.8s ease-in",
          maxWidth: "600px",
          margin: "0 auto"
        }}>
          <div className="reason-num">{currentReason + 1}</div>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.6" }}>{reasons[currentReason]}</p>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 30 }}>
        {onBack && (
          <button
            className="btn timeline-btn"
            onClick={onBack}
          >
            Back
          </button>
        )}
        <button
          className="btn timeline-btn"
          onClick={handleNext}
        >
          {currentReason < reasons.length - 1 ? "Next 💖" : "Continue 💖"}
        </button>
      </div>
    </div>
  );
}
