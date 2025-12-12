import { useEffect, useState } from "react";
import "./Odometer.css";

export default function Odometer({ value }) {
  const [digits, setDigits] = useState([]);

  useEffect(() => {
    setDigits(String(value).split(""));
  }, [value]);

  return (
    <div className="odometer">
      {digits.map((d, i) => (
        <Digit key={i} digit={d} />
      ))}
    </div>
  );
}

function Digit({ digit }) {
  const numbers = "0123456789".split("");
  const index = numbers.indexOf(digit);

  return (
    <div className="digit">
      <div
        className="digit-strip"
        style={{ transform: `translateY(-${index}em)` }}
      >
        {numbers.map(n => (
          <div key={n} className="digit-num">{n}</div>
        ))}
      </div>
    </div>
  );
}
