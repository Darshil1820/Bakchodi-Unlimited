import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PersonalProfile } from "../data/users";
import { userSurprises } from "../data/surprises";
import { getExperienceDesign } from "../data/experience";
import { challenges } from "../data/challenges";
import { getMuseumForProfile } from "../data/museum";
import PortraitScan from "./PortraitScan";
import PersonalityQuiz from "./PersonalityQuiz";
import RoastMachine from "./RoastMachine";
import MemeMaker from "./MemeMaker";
import ScratchCard from "./ScratchCard";
import Celebration from "./Celebration";
import { saveAward } from "./saveAward";
import "./SurpriseZone.css";

const scanStages = [
  "Scanning personality...",
  "Checking dimaag...",
  "Detecting common sense...",
  "Searching for intelligence...",
  "Finalizing report...",
];

type SurpriseZoneProps = {
  profile: PersonalProfile;
  onBackToMuseum: () => void;
  onRestart: () => void;
};

export default function SurpriseZone({
  profile,
  onBackToMuseum,
  onRestart,
}: SurpriseZoneProps) {
  const config = userSurprises[profile.id];
  const design = getExperienceDesign(profile);
  const [scanStage, setScanStage] = useState(-1);
  const [quiz, setQuiz] = useState("");
  const [roasted, setRoasted] = useState(false);
  const [secretRevealed, setSecretRevealed] = useState(false);
  const [ending, setEnding] = useState("");
  const [downloadError, setDownloadError] = useState(false);
  const award = useRef<HTMLElement>(null);
  const game = challenges[profile.id];
  const portrait = getMuseumForProfile(profile).original.image;

  useEffect(() => {
    if (ending) award.current?.focus();
  }, [ending]);

  useEffect(() => {
    if (scanStage < 0 || scanStage >= scanStages.length) return;
    const timer = window.setTimeout(
      () => setScanStage((stage) => stage + 1),
      720,
    );
    return () => window.clearTimeout(timer);
  }, [scanStage]);

  if (!config || !design) return null;

  const scanComplete = scanStage >= scanStages.length;
  const nickname = profile.firstName;
  const steps = [
    { id: "personality-scan", label: "Scan", done: scanComplete },
    { id: "quiz", label: "Quiz", done: Boolean(quiz) },
    { id: "roast", label: "Roast", done: roasted },
    { id: "secret", label: "Reveal", done: secretRevealed },
  ];
  const done = steps.filter((step) => step.done).length;
  const next = steps.find((step) => !step.done);

  async function download() {
    setDownloadError(false);
    try {
      await saveAward({
        nickname,
        title: config.award.title,
        result: quiz,
        verdict: ending,
        portrait,
        design,
      });
    } catch {
      setDownloadError(true);
    }
  }

  return (
    <section
      className={`surprise-zone surprise-theme surprise-${profile.id} surprise-layout-${design.surpriseLayout}`}
      style={
        {
          "--surprise-background": design.palette.background,
          "--surprise-ink": design.palette.ink,
          "--surprise-muted": design.palette.muted,
          "--surprise-accent": design.palette.accent,
          "--surprise-copy": design.palette.copy,
          "--surprise-line": design.palette.line,
          "--surprise-frame": design.palette.frame,
          "--surprise-panel": design.palette.panel,
          "--surprise-display": design.palette.displayFont,
        } as CSSProperties
      }
      aria-labelledby="surprise-title"
    >
      <header className="surprise-hero surprise-reveal is-visible">
        <p className="surprise-kicker">
          <span /> {design.archiveCode} <span />{" "}
          {design.themeName.toUpperCase()}
        </p>
        <p className="surprise-welcome">
          The museum was just the warm-up, {nickname}.
        </p>
        <h1 id="surprise-title">
          Abhi toh party
          <br />
          <em>shuru hui hai!</em> <b aria-hidden="true">💀</b>
        </h1>
        <p className="surprise-subtitle">{game.title}</p>
        <p className="surprise-theme-title">
          <span aria-hidden="true">{design.icon}</span>
          {design.surpriseMood}
        </p>
        <span className="surprise-ticket" aria-hidden="true">
          ADMIT ONE
          <br />
          {nickname.toUpperCase()}
        </span>
        <a className="surprise-scroll" href="#personality-scan">
          SCROLL KAR, DAR MAT <span aria-hidden="true">↓</span>
        </a>
      </header>

      <nav className="mission-progress" aria-label="Challenge progress">
        <strong aria-live="polite">
          {done} / {steps.length} complete
        </strong>
        {steps.map((step) => (
          <a key={step.id} href={`#${step.id}`} data-done={step.done}>
            {step.done && "✓ "}
            {step.label}
          </a>
        ))}
        <a href="#challenge">Finale ↓</a>
      </nav>
      <div className="surprise-content">
        <section
          className="surprise-section"
          id="personality-scan"
          aria-labelledby="scan-title"
        >
          <div className="surprise-section-heading">
            <span className="surprise-index">
              {config.sections.scanner.kicker}
            </span>
            <h2 id="scan-title">{config.sections.scanner.heading}</h2>
            <p>{config.sections.scanner.description}</p>
          </div>
          <div className="scanner-card">
            <div className="scanner-topline">
              <span>SPECIMEN: {nickname.toUpperCase()}</span>
              <span className="scanner-status">
                <i /> FICTIONAL SCAN
              </span>
            </div>
            <PortraitScan
              src={portrait}
              scanning={scanStage >= 0}
              complete={scanComplete}
            />
            <div
              className="scanner-readout"
              aria-live="polite"
              aria-atomic="true"
            >
              {scanStage < 0 ? (
                <p className="scanner-prompt">
                  Subject ready. Science questionable.
                </p>
              ) : scanComplete ? (
                <div className="scanner-report" key="report">
                  <div className="scanner-report-heading">
                    <span>SCAN COMPLETE</span>
                    <strong>Certified Bakchodi Report</strong>
                  </div>
                  {config.scanner.map((reading) => (
                    <div className="scanner-reading" key={reading.label}>
                      <span>{reading.label}</span>
                      <strong>{reading.value}</strong>
                    </div>
                  ))}
                  <p className="scanner-note">{config.scannerNote}</p>
                  <small>
                    FICTIONAL ENTERTAINMENT REPORT · NOT A REAL ASSESSMENT
                  </small>
                </div>
              ) : (
                <p className="scanner-stage" key={scanStage}>
                  <span className="scanner-pulse" />
                  {scanStages[scanStage]}
                </p>
              )}
            </div>
            <button
              type="button"
              className="surprise-button scanner-button"
              onClick={() => setScanStage(0)}
              disabled={scanStage >= 0 && !scanComplete}
            >
              {scanStage < 0
                ? "Start to scannn"
                : scanComplete
                  ? "Scan phir se kar"
                  : "System ko jhel..."}
            </button>
          </div>
          <div id="quiz">
            <PersonalityQuiz
              questions={game.questions}
              results={game.results}
              onResult={(value) => {
                setQuiz(value);
                setEnding("");
              }}
            />
            {quiz && (
              <a className="mission-next" href="#roast">
                Choose your roast ↓
              </a>
            )}
          </div>
        </section>

        <section
          className="surprise-section"
          id="roast"
          aria-labelledby="roast-title"
        >
          <div className="surprise-section-heading">
            <span className="surprise-index">
              {config.sections.roast.kicker}
            </span>
            <h2 id="roast-title">{config.sections.roast.heading}</h2>
            <p>{config.sections.roast.description}</p>
          </div>
          <RoastMachine
            mild={config.roasts}
            savage={game.savage}
            nuclear={game.nuclear}
            onRoast={() => setRoasted(true)}
          />
          <MemeMaker profile={profile} />
          {roasted && (
            <a className="mission-next" href="#secret">
              Find the secret ↓
            </a>
          )}
        </section>

        <section
          className="surprise-section"
          id="secret"
          aria-labelledby="secret-title"
        >
          <div className="surprise-section-heading">
            <span className="surprise-index">
              {config.sections.secret.kicker}
            </span>
            <h2 id="secret-title">{config.sections.secret.heading}</h2>
            <p>{config.sections.secret.description}</p>
          </div>
          <div className={`secret-card${secretRevealed ? " is-revealed" : ""}`}>
            <ScratchCard
              src={config.secretImage}
              nickname={nickname}
              revealed={secretRevealed}
              onReveal={() => setSecretRevealed(true)}
            />
            <div className="secret-copy">
              <span className="secret-stamp">
                EYES ONLY · {nickname.toUpperCase()}
              </span>
              <p>
                {secretRevealed
                  ? config.secretCaption
                  : "Scratch the card or tap below to reveal your secret."}
              </p>
              {secretRevealed ? (
                <a className="mission-next" href="#challenge">
                  Final challenge ↓
                </a>
              ) : (
                <button
                  type="button"
                  className="surprise-button"
                  onClick={() => setSecretRevealed(true)}
                >
                  Reveal secret
                </button>
              )}
            </div>
          </div>
        </section>

        <section
          className="surprise-section"
          id="challenge"
          aria-labelledby="challenge-title"
        >
          <div className="surprise-section-heading">
            <span className="surprise-index">
              {ending ? config.sections.award.kicker : "04 / FINAL CHALLENGE"}
            </span>
            <h2 id="challenge-title" tabIndex={-1}>
              {ending ? config.sections.award.heading : game.title}
            </h2>
          </div>
          {!ending ? (
            <div className="challenge-panel">
              {next ? (
                <>
                  <p>
                    {done} / {steps.length} complete. Finish the remaining
                    activities to unlock your award.
                  </p>
                  <a className="surprise-button" href={`#${next.id}`}>
                    Next · {next.label} ↑
                  </a>
                </>
              ) : (
                <>
                  <p>{game.challenge}</p>
                  <div className="quiz-choices">
                    {game.choices.map(([action, outcome]) => (
                      <button
                        type="button"
                        key={action}
                        onClick={() => setEnding(outcome)}
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <article
                ref={award}
                tabIndex={-1}
                className="award-certificate"
                aria-label={config.award.title}
              >
                <Celebration />
                <div
                  className="award-corner award-corner-top"
                  aria-hidden="true"
                >
                  ✳
                </div>
                <div
                  className="award-corner award-corner-bottom"
                  aria-hidden="true"
                >
                  ✳
                </div>
                <div className="award-seal" aria-hidden="true">
                  🏆
                </div>
                <span className="award-overline">
                  BAKCHODI UNLIMITED · HONORARY CITATION
                </span>
                <p className="award-presented">
                  This certificate is proudly presented to
                </p>
                <h3>{nickname}</h3>
                <span className="award-recipient-rule" />
                <p className="award-title-label">
                  For outstanding excellence in
                </p>
                <strong className="award-name">{config.award.title}</strong>
                <p className="award-description">{config.award.description}</p>
                <strong>{quiz}</strong>
                <p>{ending}</p>
                <div className="award-signature">
                  <span>THE COMPLETELY UNOFFICIAL JURY</span>
                  <span>
                    Stamp of bakchodi <b aria-hidden="true">✳</b>
                  </span>
                </div>
              </article>
              <div className="award-actions">
                <button
                  type="button"
                  className="surprise-button"
                  onClick={download}
                >
                  Save award · PNG
                </button>
                <button
                  type="button"
                  className="mission-retry"
                  onClick={() => {
                    setEnding("");
                    setDownloadError(false);
                    document.getElementById("challenge-title")?.focus();
                  }}
                >
                  Try another ending
                </button>
              </div>
              {downloadError && (
                <p role="alert">
                  Download failed. Please retry or take a screenshot.
                </p>
              )}
            </>
          )}
        </section>

        {ending && (
          <section
            className="surprise-section surprise-verdict"
            aria-labelledby="verdict-title"
          >
            <span className="surprise-index">
              {config.sections.verdict.kicker}
            </span>
            <div className="verdict-clapper" aria-hidden="true">
              <span>FINAL CUT</span>
              <b>✳</b>
            </div>
            <h2 id="verdict-title">{config.sections.verdict.heading}</h2>
            <p className="verdict-nickname">
              {config.sections.verdict.description}
            </p>
            <p className="verdict-main">{config.verdict.message}</p>
            <p className="verdict-encore">{config.verdict.encore}</p>
            <div className="friend-note">
              <span className="surprise-index">ROAST OVER · DIL SE</span>
              <p>{game.friendship}</p>
            </div>
          </section>
        )}
      </div>

      <nav className="surprise-navigation" aria-label="Experience navigation">
        <button
          type="button"
          className="surprise-nav-button surprise-nav-secondary"
          onClick={onBackToMuseum}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 12H4m7-7-7 7 7 7" />
          </svg>
          <span>
            <small>PAGE 02</small>Back to the museum
          </span>
        </button>
        <span className="surprise-nav-seal" aria-hidden="true">
          ✳
        </span>
        <button
          type="button"
          className="surprise-nav-button surprise-nav-primary"
          onClick={onRestart}
        >
          <span>
            <small>START OVER</small>Wapas entry gate pe
          </span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4v6h6M3 10a9 9 0 1 1 2 8" />
          </svg>
        </button>
      </nav>
    </section>
  );
}
