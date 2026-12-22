import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PersonalProfile } from "../data/users";
import { userSurprises } from "../data/surprises";
import { getExperienceDesign } from "../data/experience";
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
  const [roast, setRoast] = useState("");
  const [roastRevision, setRoastRevision] = useState(0);
  const [secretRevealed, setSecretRevealed] = useState(false);
  const [secretLoaded, setSecretLoaded] = useState(false);
  const [secretFailed, setSecretFailed] = useState(false);
  const roastQueue = useRef<number[]>([]);
  const lastRoastIndex = useRef<number | null>(null);

  useEffect(() => {
    if (scanStage < 0 || scanStage >= scanStages.length) return;
    const timer = window.setTimeout(
      () => setScanStage((stage) => stage + 1),
      720,
    );
    return () => window.clearTimeout(timer);
  }, [scanStage]);

  if (!config || !design) return null;

  const generateRoast = () => {
    if (roastQueue.current.length === 0) {
      const nextCycle = config.roasts.map((_, index) => index);
      for (let index = nextCycle.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [nextCycle[index], nextCycle[swapIndex]] = [
          nextCycle[swapIndex],
          nextCycle[index],
        ];
      }
      if (nextCycle.length > 1 && nextCycle[0] === lastRoastIndex.current) {
        [nextCycle[0], nextCycle[1]] = [nextCycle[1], nextCycle[0]];
      }
      roastQueue.current = nextCycle;
    }

    const nextIndex = roastQueue.current.shift();
    if (nextIndex === undefined) return;
    lastRoastIndex.current = nextIndex;
    setRoast(config.roasts[nextIndex]);
    setRoastRevision((revision) => revision + 1);
  };

  const scanComplete = scanStage >= scanStages.length;
  const nickname = profile.firstName;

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
        <p className="surprise-subtitle">
          Tujhe laga bach gaya? Bhai, asli bakchodi toh ab shuru hogi.
        </p>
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

      <div className="surprise-content">
        <section
          className="surprise-section surprise-reveal"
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
            <div
              className={`scanner-visual${scanStage >= 0 && !scanComplete ? " is-scanning" : ""}`}
              aria-hidden="true"
            >
              <div className="scanner-ring scanner-ring-one" />
              <div className="scanner-ring scanner-ring-two" />
              <div className="scanner-core">{scanComplete ? "✓" : "✳"}</div>
              {scanStage >= 0 && !scanComplete && (
                <div className="scanner-beam" />
              )}
            </div>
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
                ? "Start the fake scan"
                : scanComplete
                  ? "Scan phir se kar"
                  : "System ko jhel..."}{" "}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>

        <section
          className="surprise-section surprise-reveal"
          aria-labelledby="roast-title"
        >
          <div className="surprise-section-heading">
            <span className="surprise-index">
              {config.sections.roast.kicker}
            </span>
            <h2 id="roast-title">{config.sections.roast.heading}</h2>
            <p>{config.sections.roast.description}</p>
          </div>
          <div className="roast-card">
            <span className="roast-quote-mark" aria-hidden="true">
              “
            </span>
            {!roast && (
              <p className="roast-placeholder">
                Teri roast report yahan aayegi. Ready reh.
              </p>
            )}
            {roast && (
              <p
                className="roast-output"
                key={roastRevision}
                aria-live="polite"
              >
                {roast}
              </p>
            )}
            <button
              className="surprise-button roast-button"
              type="button"
              onClick={generateRoast}
            >
              Roast Kar Mujhe 😂 <span aria-hidden="true">→</span>
            </button>
            <span className="roast-footnote">
              {roast
                ? "Naya roast har click pe. Repeat tabhi jab poora set ho jaaye."
                : "Paanch alag lines. Repeat ka scene baad mein."}
            </span>
          </div>
        </section>

        <section
          className="surprise-section surprise-reveal"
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
            <div className="secret-image-frame">
              {secretRevealed && !secretFailed ? (
                <img
                  src={config.secretImage}
                  alt={`${nickname}'s secret AI image`}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setSecretLoaded(true)}
                  onError={() => setSecretFailed(true)}
                  className={secretLoaded ? "is-loaded" : ""}
                />
              ) : null}
              {!secretRevealed || secretFailed ? (
                <div className="secret-placeholder">
                  <span aria-hidden="true">✦</span>
                  <strong>
                    {secretRevealed
                      ? "Secret image pending"
                      : "Classified exhibit"}
                  </strong>
                  <small>
                    {secretRevealed
                      ? `Add ${config.secretImage.split("/").at(-1)} to reveal ${nickname}'s image.`
                      : "No peeking. Button ka wait kar."}
                  </small>
                </div>
              ) : null}
              {secretRevealed && !secretLoaded && !secretFailed && (
                <div className="secret-loading">Secret loading...</div>
              )}
              {!secretRevealed && (
                <div className="secret-veil" aria-hidden="true">
                  <span>?</span>
                  <span>?</span>
                  <span>?</span>
                </div>
              )}
            </div>
            <div className="secret-copy">
              <span className="secret-stamp">
                EYES ONLY · {nickname.toUpperCase()}
              </span>
              <p>
                {secretRevealed
                  ? config.secretCaption
                  : "Ek secret hai tere liye..."}
              </p>
              <button
                type="button"
                className="surprise-button"
                onClick={() => setSecretRevealed(true)}
                disabled={secretRevealed}
              >
                {secretRevealed
                  ? "Raaz khul gaya ✨"
                  : "Dekhte hain kya hai 👀"}
              </button>
            </div>
          </div>
        </section>

        <section
          className="surprise-section surprise-reveal"
          aria-labelledby="award-title"
        >
          <div className="surprise-section-heading">
            <span className="surprise-index">
              {config.sections.award.kicker}
            </span>
            <h2 id="award-title">{config.sections.award.heading}</h2>
            <p>{config.sections.award.description}</p>
          </div>
          <article className="award-certificate">
            <div className="award-corner award-corner-top" aria-hidden="true">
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
            <p className="award-title-label">For outstanding excellence in</p>
            <strong className="award-name">{config.award.title}</strong>
            <p className="award-description">{config.award.description}</p>
            <div className="award-signature">
              <span>THE COMPLETELY UNOFFICIAL JURY</span>
              <span>
                Stamp of bakchodi <b aria-hidden="true">✳</b>
              </span>
            </div>
          </article>
        </section>

        <section
          className="surprise-section surprise-verdict surprise-reveal"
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
        </section>
      </div>

      <nav className="surprise-navigation" aria-label="Experience navigation">
        <button
          type="button"
          className="surprise-nav-button surprise-nav-secondary"
          onClick={onBackToMuseum}
        >
          <span aria-hidden="true">←</span>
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
          <span aria-hidden="true">↺</span>
        </button>
      </nav>
    </section>
  );
}
