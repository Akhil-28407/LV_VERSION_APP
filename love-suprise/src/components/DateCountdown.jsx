import { useState, useEffect, useMemo } from "react";
import "./DateCountdown.css";

export default function DateCountdown({ onNext, onBack }) {
  const [countdowns, setCountdowns] = useState({});

  // Define your important dates here
  const importantDates = useMemo(() => [
    {
      name: "Our First Meet",
      date: new Date("2024-08-29"),
      emoji: "💕",
      recurring: true,
    },
    {
      name: "Our Anniversary",
      date: new Date("2024-09-11"),
      emoji: "💕",
      recurring: true,
    },
    {
      name: "Valentine's Day",
      date: new Date("2026-02-14"),
      emoji: "💝",
      recurring: true,
    },
    {
      name: "Your Birthday",
      date: new Date("2026-10-09"),
      emoji: "🎂",
      recurring: true,
    },
    {
      name: "My Birthday",
      date: new Date("2026-04-28"),
      emoji: "🎉",
      recurring: true,
    }
  ], []);

  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const newCountdowns = {};

      importantDates.forEach((event) => {
        let targetDate = new Date(event.date);
        
        if (event.recurring) {
          // For recurring events, find the next occurrence
          targetDate.setFullYear(now.getFullYear());
          if (targetDate < now) {
            targetDate.setFullYear(now.getFullYear() + 1);
          }
        }

        const diff = targetDate - now;
        
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);

          newCountdowns[event.name] = {
            days,
            hours,
            minutes,
            seconds,
            emoji: event.emoji,
            date: targetDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
          };
        }
      });

      setCountdowns(newCountdowns);
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);

    return () => clearInterval(interval);
  }, [importantDates]);

  return (
    <div className="countdown-container">
      <h2 className="countdown-title">✨ Counting Down to Special Moments ✨</h2>

      <div className="countdown-scroll">
        <div className="countdown-grid">
          {Object.entries(countdowns).map(([name, data]) => (
            <div key={name} className="countdown-card">
              <div className="countdown-emoji">{data.emoji}</div>
              <h3 className="countdown-name">{name}</h3>
              <p className="countdown-date">{data.date}</p>
              
              <div className="countdown-timer">
                <div className="time-unit">
                  <div className="time-value">{data.days}</div>
                  <div className="time-label">Days</div>
                </div>
                <div className="time-separator">:</div>
                <div className="time-unit">
                  <div className="time-value">{String(data.hours).padStart(2, '0')}</div>
                  <div className="time-label">Hours</div>
                </div>
                <div className="time-separator">:</div>
                <div className="time-unit">
                  <div className="time-value">{String(data.minutes).padStart(2, '0')}</div>
                  <div className="time-label">Minutes</div>
                </div>
                <div className="time-separator">:</div>
                <div className="time-unit">
                  <div className="time-value">{String(data.seconds).padStart(2, '0')}</div>
                  <div className="time-label">Seconds</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {(onNext || onBack) && (
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
          {onBack && (
            <button
              className="btn timeline-btn"
              onClick={onBack}
            >
              Back
            </button>
          )}
          {onNext && (
            <button
              className="btn timeline-btn"
              onClick={onNext}
            >
              Next 💖
            </button>
          )}
        </div>
      )}
    </div>
  );
}
