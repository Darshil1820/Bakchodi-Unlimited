import { useEffect, useLayoutEffect, useState, type FormEvent } from "react";
import { findProfileByFirstName, type PersonalProfile } from "./data/users";
import PersonalMuseum from "./components/PersonalMuseum";
import SurpriseZone from "./components/SurpriseZone";
import "./App.css";

const deploymentRoot = import.meta.env.BASE_URL.replace(/\/$/, "");

function getRoutePath() {
  const pathname = window.location.pathname;
  return deploymentRoot && pathname.startsWith(deploymentRoot)
    ? pathname.slice(deploymentRoot.length) || "/"
    : pathname;
}

function getPageUrl(path: string) {
  return `${deploymentRoot}${path}` || "/";
}

function App() {
  const [name, setName] = useState("");
  const [profile, setProfile] = useState<PersonalProfile | null>(null);
  const [currentPage, setCurrentPage] = useState<
    "entry" | "museum" | "surprise"
  >("entry");
  const [hasError, setHasError] = useState(false);
  const enteredName = name.trim();

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const resetScroll = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    resetScroll();
    // Mobile browsers can reposition the viewport after the form disappears.
    const frame = requestAnimationFrame(resetScroll);
    return () => cancelAnimationFrame(frame);
  }, [currentPage, profile]);

  useEffect(() => {
    if (!profile && getRoutePath() !== "/") {
      window.history.replaceState({}, "", getPageUrl("/"));
    }

    const handlePopState = () => {
      const path = getRoutePath();
      if (!profile) {
        setCurrentPage("entry");
        if (path !== "/") window.history.replaceState({}, "", getPageUrl("/"));
      } else if (path === "/surprise") {
        setCurrentPage("surprise");
      } else if (path === "/personal") {
        setCurrentPage("museum");
      } else {
        setProfile(null);
        setCurrentPage("entry");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [profile]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const match = findProfileByFirstName(name);

    if (!match) {
      setHasError(true);
      return;
    }

    event.currentTarget.querySelector<HTMLElement>(":focus")?.blur();
    setHasError(false);
    setProfile(match);
    setCurrentPage("museum");
    window.history.pushState({}, "", getPageUrl("/personal"));
  };

  const handleShowSurprise = () => {
    setCurrentPage("surprise");
    window.history.pushState({}, "", getPageUrl("/surprise"));
  };

  const handleBackToMuseum = () => {
    setCurrentPage("museum");
    window.history.pushState({}, "", getPageUrl("/personal"));
  };

  const handleSignOut = () => {
    setProfile(null);
    setName("");
    setHasError(false);
    setCurrentPage("entry");
    window.history.pushState({}, "", getPageUrl("/"));
  };

  return (
    <main
      className={`app-shell${profile ? ` museum-shell profile-${profile.id}` : ""}`}
    >
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar" aria-label="Welcome">
        <a
          className="wordmark"
          href="/"
          onClick={(event) => {
            event.preventDefault();
            handleSignOut();
          }}
        >
          <span className="wordmark-icon" aria-hidden="true">
            🖕
          </span>
          <span>Bakchodi Unlimited</span>
        </a>
        <span className="topbar-note">Yahan logic ki entry mana hai.</span>
      </header>

      {!profile || currentPage === "entry" ? (
        <section className="entry-stage" aria-labelledby="entry-title">
          <div className="entry-card" key="entry">
            <div className="entry-intro">
              <span className="entry-tag">
                ENTRY GATE <i aria-hidden="true">·</i> DRAMA OPTIONAL
              </span>
              <span className="entry-doodle" aria-hidden="true">
                🖕
              </span>
              <h1 id="entry-title">
                <span>Oye, tu</span>
                <span className="entry-headline-punch">
                  aa gaya? <b>💀</b>
                </span>
              </h1>
              <p className="entry-copy">
                Naam daal apna, phir dekhte hain tere saath kya bakchodi hone
                wali hai.
              </p>
            </div>

            <form className="name-form" onSubmit={handleSubmit} noValidate>
              <label className="sr-only" htmlFor="first-name">
                First name
              </label>
              <div className={`input-wrap${hasError ? " input-error" : ""}`}>
                <input
                  id="first-name"
                  name="firstName"
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setHasError(false);
                  }}
                  placeholder="Your first name"
                  autoComplete="given-name"
                  autoCapitalize="words"
                  spellCheck={false}
                  aria-invalid={hasError}
                  aria-describedby={hasError ? "name-error" : undefined}
                  required
                />
                <span className="input-mark" aria-hidden="true">
                  ↗
                </span>
              </div>
              {hasError && (
                <p className="error-message" id="name-error" role="alert">
                  {enteredName
                    ? `Arey ${enteredName} yaar! Tera naam toh list mein hi nahi hai. Kuch aur naam try kar na yaar! 🤣`
                    : "Arey yaar! Tera naam toh list mein hi nahi hai. Kuch aur naam try kar na yaar! 🤣"}
                </p>
              )}
              <button className="continue-button" type="submit">
                <span>Continue</span>
                <span className="button-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </form>
            <p className="privacy-note">
              <span aria-hidden="true">✧</span> Your name is only used to find
              your space.
            </p>
          </div>
          <div className="page-index" aria-hidden="true">
            <span>01</span>
            <i /> 02
          </div>
        </section>
      ) : currentPage === "museum" ? (
        <PersonalMuseum
          profile={profile}
          onBack={handleSignOut}
          onContinue={handleShowSurprise}
        />
      ) : (
        <SurpriseZone
          profile={profile}
          onBackToMuseum={handleBackToMuseum}
          onRestart={handleSignOut}
        />
      )}

      <footer className="site-footer">
        <span>BAKCHODI UNLIMITED</span>
        <span>✳</span>
        <span>YAHAN LOGIC KI ENTRY MANA HAI</span>
      </footer>
    </main>
  );
}

export default App;
