import { useState } from "react";
import "./Timeline.css";

import Reasons from "./components/Reasons";
import KissButton from "./components/KissButton";
import ChargeHeart from "./components/ChargeHeart";
import DateCountdown from "./components/DateCountdown";

export default function Timeline({ onComplete }) {
  const [showSecret, setShowSecret] = useState(false);
  const [timelineStep, setTimelineStep] = useState(1);

  const handleNext = () => {
    setTimelineStep(timelineStep + 1);
  };

  const handleBack = () => {
    setTimelineStep((prev) => Math.max(1, prev - 1));
  };

  const handleComplete = () => {
    setShowSecret(false);
    setTimelineStep(1);
    onComplete && onComplete();
  };

  const timelineEvents = [
    {
      title: "✨ The Day We Met",
      text: "I never knew a single moment could change everything. But you walked into my life, and suddenly the world felt different.",
      position: "left"
    },
    {
      title: "💬 Our First Conversation",
      text: "I remember smiling at my phone like a fool. Every word you said made my heart race. I still feel that way.",
      position: "right"
    },
    {
      title: "❤️ When I Fell For You",
      text: "It wasn't one moment—it was a thousand little ones. Your laugh, your kindness, the way you made me feel seen.",
      position: "left"
    },
    {
      title: "🌙 Late Night Talks",
      text: "Those endless conversations under the stars, sharing dreams and fears. With you, 3 AM never felt too late.",
      position: "right"
    }
  ];

  return (
    <div className="timeline-container">

      <h1 className="timeline-title">💖 Our Love Story 💖</h1>

      {/* Timeline Events - Show one at a time */}
      {timelineStep >= 1 && timelineStep <= 4 && (
        <div className="timeline" style={{ minHeight: "300px" }}>
          <div className={`timeline-item ${timelineEvents[timelineStep - 1].position} fade-in`}>
            <h3>{timelineEvents[timelineStep - 1].title}</h3>
            <p>{timelineEvents[timelineStep - 1].text}</p>
          </div>
          
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 40 }}>
            <button
              className="btn timeline-btn"
              onClick={handleBack}
              disabled={timelineStep === 1}
              style={{ opacity: timelineStep === 1 ? 0.6 : 1 }}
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

      {/* 10 Reasons Section */}
      {timelineStep === 5 && (
        <div className="fade-in">
          <Reasons onComplete={handleNext} onBack={handleBack} />
        </div>
      )}

      {/* Interactive Features */}
      {timelineStep === 6 && (
        <div className="fade-in">
          <div className="interact-row">
            <div>
              <h3 className="pink">Tap to Kiss</h3>
              <KissButton label="Send a Kiss 💋" />
            </div>

            <div>
              <h3 className="pink">Hold to Charge Heart</h3>
              <ChargeHeart />
            </div>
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

      {/* Important Dates Countdown */}
      {timelineStep === 7 && (
        <div className="fade-in">
          <DateCountdown onNext={handleNext} onBack={handleBack} />
        </div>
      )}

      {/* Secret Message */}
      {timelineStep === 8 && (
        <div className="secret-section fade-in">
          <button className="secret-btn" onClick={() => setShowSecret(!showSecret)}>
            {showSecret ? "Hide Secret" : "Tap to Reveal Secret 💌"}
          </button>

          {showSecret && (
            <p className="secret-message">
              Chaitra, you are the best part of my life ❤️  
              Thank you for being mine forever.
            </p>
          )}

          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24 }}>
            <button
              className="btn timeline-btn"
              onClick={handleBack}
            >
              Back
            </button>
            <button
              className="btn timeline-btn"
              onClick={handleComplete}
            >
              Complete ✅
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
