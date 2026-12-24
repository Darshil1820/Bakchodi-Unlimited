import { useId, useRef, useState } from "react";
import "./RoastMachine.css";

type RoastMachineProps = {
  mild: string[];
  savage: string[];
  nuclear: string[];
  onRoast: (line: string) => void;
};

export default function RoastMachine({
  mild,
  savage,
  nuclear,
  onRoast,
}: RoastMachineProps) {
  const levels = { Mild: mild, Savage: savage, Nuclear: nuclear };
  const [level, setLevel] = useState<keyof typeof levels>("Mild");
  const [roast, setRoast] = useState("");
  const history = useRef<Record<string, string[]>>({});
  const group = useId();

  function generateRoast() {
    const used = (history.current[level] ??= []);
    const lines = [...new Set(levels[level])];
    let choices = lines.filter((line) => !used.includes(line));
    if (!choices.length) {
      const last = used.at(-1);
      used.length = 0;
      choices =
        lines.length > 1 ? lines.filter((line) => line !== last) : lines;
    }
    const line = choices[Math.floor(Math.random() * choices.length)];
    used.push(line);
    setRoast(line);
    onRoast(line);
  }

  return (
    <div className="roast-card">
      <span className="roast-quote-mark" aria-hidden="true">
        “
      </span>
      <div aria-live="polite">
        <p key={roast} className={roast ? "roast-output" : "roast-placeholder"}>
          {roast || "Teri roast report yahan aayegi. Ready reh."}
        </p>
      </div>
      <div
        className="roast-levels"
        role="radiogroup"
        aria-label="Roast intensity"
      >
        {(["Mild", "Savage", "Nuclear"] as const).map((name) => (
          <label key={name}>
            <input
              type="radio"
              name={group}
              value={name}
              checked={level === name}
              onChange={() => {
                setLevel(name);
                setRoast("");
              }}
            />
            {name}
          </label>
        ))}
      </div>
      <button
        className="surprise-button roast-button"
        type="button"
        disabled={!levels[level].length}
        onClick={generateRoast}
      >
        Roast Kar Mujhe 😂 <span aria-hidden="true">→</span>
      </button>
      <span className="roast-footnote">
        Repeat tabhi jab iss level ka poora set ho jaaye.
      </span>
    </div>
  );
}
