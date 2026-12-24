import type { CSSProperties } from "react";
import "./Celebration.css";

export default function Celebration() {
  return (
    <div className="award-confetti" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => (
        <i
          key={i}
          style={
            {
              "--spread": `${i * 2 - 47}cqw`,
              "--rise": `${15 + ((i * 17) % 30)}cqh`,
              animationDelay: `${(i * 37) % 180}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
