import { useRef, useState } from "react";
import "./PersonalityQuiz.css";

type Props = {
  questions: [string, string, string][];
  results: [string, string];
  onResult: (value: string) => void;
};

export default function PersonalityQuiz({
  questions,
  results,
  onResult,
}: Props) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const question = questions[index];
  const first = index % 2 === 0 ? 1 : 2;

  function choose(option: number) {
    heading.current?.focus({ preventScroll: true });
    if (!question) {
      setIndex(0);
      setScore(0);
      onResult("");
      return;
    }

    const next = score + (option === 2 ? 1 : -1);
    setScore(next);
    setIndex(index + 1);
    if (index + 1 === questions.length) onResult(results[next > 0 ? 1 : 0]);
  }

  return (
    <section className="personality-quiz" aria-label="Personality quiz">
      <div aria-live="polite" aria-atomic="true">
        <span className="surprise-index">
          PERSONALITY QUIZ ·{" "}
          {question ? `${index + 1} / ${questions.length}` : "YOUR RESULT"}
        </span>
        <h3 ref={heading} tabIndex={-1}>
          {question ? question[0] : results[score > 0 ? 1 : 0]}
        </h3>
      </div>
      <div className="quiz-choices">
        <button type="button" onClick={() => choose(first)}>
          {question ? question[first] : "Retake quiz"}
        </button>
        {question && (
          <button type="button" onClick={() => choose(3 - first)}>
            {question[3 - first]}
          </button>
        )}
      </div>
    </section>
  );
}
