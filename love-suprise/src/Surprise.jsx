import "./HeartAnimation.css";
import "./Surprise.css";
import Timeline from "./Timeline";
import { useState, useEffect } from "react";

import Odometer from "./components/Odometer";
import ConfettiCanvas from "./components/ConfettiCanvas";

export default function Surprise() {
  const [step, setStep] = useState(0);
  const [days, setDays] = useState(0);
  const [confetti, setConfetti] = useState(false);

  const meetDate = new Date("2023-08-29");

  useEffect(() => {
    const today = new Date();
    const diff = today - meetDate;
    setDays(Math.floor(diff / (1000 * 60 * 60 * 24)));

    // Start first message after 2 seconds
    setTimeout(() => setStep(1), 2000);
  }, []);

  const messages = [
    "You make my world brighter ✨",
    "Every moment with you feels magical 💫",
    "I'm so lucky to have you in my life ❤️"
  ];

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const createHearts = () => {
    const items = [];
    for (let i = 0; i < 20; i++) {
      items.push(
        <div
          key={i}
          className="heart"
          style={{
            left: Math.random() * 100 + "%",
            animationDuration: 3 + Math.random() * 3 + "s",
          }}
        />
      );
    }
    return items;
  };

  useEffect(() => {
    if (step === 5) {
      setConfetti(true);
      const t = setTimeout(() => setConfetti(false), 4000);
      return () => clearTimeout(t);
    }
  }, [step]);

  return (
    <>
      {confetti && <ConfettiCanvas trigger={confetti} />}
      {createHearts()}

      <div className="surprise-container">
        {step >= 1 && step < 4 && (
          <div className="fade-in" style={{ textAlign: "center" }}>
            <p className="fade-message">{messages[step - 1]}</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 30 }}>
              <button
                className="btn timeline-btn"
                onClick={handleBack}
                disabled={step === 1}
                style={{ opacity: step === 1 ? 0.6 : 1 }}
              >
                Back
              </button>
              <button
                className="btn timeline-btn"
                onClick={handleNext}
              >
                Next 💖
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="days-box fade-in">
            <h2>Chaitra, we have been together for</h2>

            <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
              <Odometer value={days} />
              <span style={{ fontSize: "1.6rem", color: "#ff006e" }}>days 💞</span>
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 30 }}>
              <button
                className="btn timeline-btn"
                onClick={handleBack}
              >
                Back
              </button>
              <button
                className="btn timeline-btn"
                onClick={handleNext}
              >
                Next 💖
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="final-screen fade-in">
            <h1 className="love-text">I LOVE YOU ❤️</h1>

            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
              <button
                className="btn timeline-btn"
                onClick={handleBack}
              >
                Back
              </button>
              <button
                className="btn timeline-btn"
                onClick={() => setStep(6)}
              >
                Continue 💖
              </button>
            </div>
          </div>
        )}

        {step === 6 && <Timeline onComplete={() => setStep(1)} />}
      </div>
    </>
  );
}
