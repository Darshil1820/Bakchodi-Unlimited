import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { PersonalProfile } from "../data/users";
import { getMuseumForProfile, type MuseumItem } from "../data/museum";
import { getExperienceDesign } from "../data/experience";
import "./PersonalMuseum.css";

type GalleryImage = MuseumItem & { section: string };

type PersonalMuseumProps = {
  profile: PersonalProfile;
  onBack: () => void;
  onContinue: () => void;
};

function MuseumImage({
  item,
  nickname,
  index,
  onOpen,
}: {
  item: GalleryImage;
  nickname: string;
  index: number;
  onOpen: (index: number) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <button
      className={`museum-image${loaded ? " is-loaded" : ""}`}
      type="button"
      onClick={() => onOpen(index)}
      disabled={!loaded}
      aria-label={`Open ${item.title} image in full screen`}
    >
      {!failed && (
        <img
          src={item.image}
          alt={`${nickname} — ${item.title}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {!loaded && (
        <span className="museum-image-placeholder">
          <span className="museum-placeholder-mark" aria-hidden="true">
            ✳
          </span>
          <strong>{item.title}</strong>
          <span>Add {item.image.split("/").at(-1)} to this archive</span>
        </span>
      )}
      {loaded && (
        <span className="museum-image-zoom" aria-hidden="true">
          ↗
        </span>
      )}
    </button>
  );
}

export default function PersonalMuseum({
  profile,
  onBack,
  onContinue,
}: PersonalMuseumProps) {
  const museum = getMuseumForProfile(profile);
  const design = getExperienceDesign(profile);
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const galleryImages = useMemo<GalleryImage[]>(() => {
    if (!museum) return [];
    return [
      {
        id: "original",
        title: "Original portrait",
        image: museum.original.image,
        caption: museum.original.caption,
        section: museum.original.heading,
      },
      ...museum.comparison.items.map((item) => ({
        ...item,
        section: museum.comparison.heading,
      })),
      ...museum.multiverse.items.map((item) => ({
        ...item,
        section: museum.multiverse.heading,
      })),
      {
        id: "future",
        title: "Future version",
        image: museum.future.image,
        caption: museum.future.caption,
        section: museum.future.heading,
      },
      {
        id: "weirdest",
        title: "Most questionable",
        image: museum.weirdest.image,
        caption: museum.weirdest.caption,
        section: museum.weirdest.heading,
      },
    ];
  }, [museum]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".museum-reveal");
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [profile.id]);

  useEffect(() => {
    if (activeImage === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowLeft")
        setActiveImage((current) =>
          current === null ? null : Math.max(0, current - 1),
        );
      if (event.key === "ArrowRight")
        setActiveImage((current) =>
          current === null
            ? null
            : Math.min(galleryImages.length - 1, current + 1),
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeImage, galleryImages.length]);

  if (!museum || !design) return null;

  const openImage = (index: number) => setActiveImage(index);
  const archiveLabel = profile.firstName;

  return (
    <section
      className={`museum-stage museum-theme museum-${profile.id} museum-layout-${design.museumLayout}`}
      style={
        {
          "--museum-background": design.palette.background,
          "--museum-ink": design.palette.ink,
          "--museum-muted": design.palette.muted,
          "--museum-accent": design.palette.accent,
          "--museum-copy": design.palette.copy,
          "--museum-line": design.palette.line,
          "--museum-frame": design.palette.frame,
          "--museum-panel": design.palette.panel,
          "--museum-display": design.palette.displayFont,
        } as CSSProperties
      }
      aria-labelledby="museum-title"
    >
      <div className="museum-hero museum-reveal is-visible">
        <div className="museum-kicker">
          <span /> {design.archiveCode} <span />{" "}
          {design.themeName.toUpperCase()}
        </div>
        <p className="museum-welcome">Welcome to your own museum,</p>
        <h1 id="museum-title">
          <span>
            {archiveLabel}, नमूने! <b aria-hidden="true">💀</b>
          </span>
        </h1>
        <p className="museum-subtitle">
          {museum.intro.subtitle ||
            "Yahan teri zindagi ke kuch aise raaz hain jo shayad tujhe bhi nahi pata."}
        </p>
        <p className="museum-theme-title">
          <span aria-hidden="true">{design.icon}</span>
          {design.museumMood}
        </p>
        <a className="museum-scroll-cue" href="#original-specimen">
          ENTER THE EXHIBITION <span aria-hidden="true">↓</span>
        </a>
        <div className="museum-stamp" aria-hidden="true">
          THE
          <br />
          SPECIMEN
          <br />
          ARCHIVE
        </div>
      </div>

      <div className="museum-content">
        <section
          className="museum-section museum-reveal"
          id="original-specimen"
          aria-labelledby="original-heading"
        >
          <div className="museum-section-heading">
            <span className="museum-section-number">01 / THE PORTRAIT</span>
            <h2 id="original-heading">{museum.original.heading}</h2>
            <p>
              {museum.original.description ||
                `The official ${archiveLabel} archive portrait. Add a caption when the image is ready.`}
            </p>
          </div>
          <div className="museum-feature-frame">
            <MuseumImage
              item={{
                id: "original",
                title: "Original portrait",
                image: museum.original.image,
                caption: museum.original.caption,
                section: museum.original.heading,
              }}
              nickname={archiveLabel}
              index={galleryImages.findIndex(
                (image) => image.id === "original",
              )}
              onOpen={openImage}
            />
            <div className="museum-feature-label">
              <span>EXHIBIT A</span>
              <span>{archiveLabel.toUpperCase()} / ORIGINAL</span>
            </div>
          </div>
          <p className="museum-caption">
            {museum.original.caption ||
              `Caption pending — add ${archiveLabel}'s line in src/data/museum.ts.`}
          </p>
        </section>

        <section
          className="museum-section museum-reveal"
          aria-labelledby="comparison-heading"
        >
          <div className="museum-section-heading">
            <span className="museum-section-number">02 / THEN &amp; NOW</span>
            <h2 id="comparison-heading">{museum.comparison.heading}</h2>
            <p>
              {museum.comparison.description ||
                "Two frames from the same very confidential archive."}
            </p>
          </div>
          <div className="museum-comparison-grid">
            {museum.comparison.items.map((item) => {
              const galleryIndex = galleryImages.findIndex(
                (image) => image.id === item.id,
              );
              return (
                <article className="museum-comparison-card" key={item.id}>
                  <div className="museum-card-image">
                    <MuseumImage
                      item={{ ...item, section: museum.comparison.heading }}
                      nickname={archiveLabel}
                      index={galleryIndex}
                      onOpen={openImage}
                    />
                    <span className="museum-image-label">{item.title}</span>
                  </div>
                  <p className="museum-caption">
                    {item.caption ||
                      `Add ${archiveLabel}'s ${item.title.toLowerCase()} caption here.`}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="museum-section museum-reveal"
          aria-labelledby="multiverse-heading"
        >
          <div className="museum-section-heading">
            <span className="museum-section-number">
              03 / ALTERNATE TIMELINES
            </span>
            <h2 id="multiverse-heading">{museum.multiverse.heading}</h2>
            <p>
              {museum.multiverse.description ||
                "Seven alternate-universe exhibits. Upload this archive's own images to bring them to life."}
            </p>
          </div>
          <div className="museum-multiverse-grid">
            {museum.multiverse.items.map((item) => {
              const galleryIndex = galleryImages.findIndex(
                (image) => image.id === item.id,
              );
              return (
                <article className="museum-transform-card" key={item.id}>
                  <MuseumImage
                    item={{ ...item, section: museum.multiverse.heading }}
                    nickname={archiveLabel}
                    index={galleryIndex}
                    onOpen={openImage}
                  />
                  <div className="museum-transform-meta">
                    <span>{item.title}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <p className="museum-caption">
                    {item.caption ||
                      `Add ${archiveLabel}'s ${item.title.toLowerCase()} caption here.`}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="museum-section museum-future-section museum-reveal"
          aria-labelledby="future-heading"
        >
          <div className="museum-section-heading">
            <span className="museum-section-number">
              04 / CLASSIFIED FORECAST
            </span>
            <h2 id="future-heading">{museum.future.heading}</h2>
            <p>
              {museum.future.description ||
                "Future exhibit under wraps. Add the prediction when you're ready."}
            </p>
          </div>
          <div className="museum-future-frame">
            <MuseumImage
              item={{
                id: "future",
                title: "Future version",
                image: museum.future.image,
                caption: museum.future.caption,
                section: museum.future.heading,
              }}
              nickname={archiveLabel}
              index={galleryImages.findIndex((image) => image.id === "future")}
              onOpen={openImage}
            />
            <span className="museum-future-overlay">
              FORECAST: PENDING
              <br />
              <small>IMAGE + PREDICTION TO BE ADDED</small>
            </span>
          </div>
          <p className="museum-caption">
            {museum.future.caption ||
              `Add ${archiveLabel}'s future prediction in src/data/museum.ts.`}
          </p>
        </section>

        <section
          className="museum-section museum-weird-section museum-reveal"
          aria-labelledby="weirdest-heading"
        >
          <div className="museum-section-heading">
            <span className="museum-section-number">
              05 / EVIDENCE WE CANNOT EXPLAIN
            </span>
            <h2 id="weirdest-heading">{museum.weirdest.heading}</h2>
            <p>
              {museum.weirdest.description ||
                "This exhibit is awaiting its most questionable contribution."}
            </p>
          </div>
          <div className="museum-weird-frame">
            <span className="museum-weird-sticker" aria-hidden="true">
              ??
            </span>
            <MuseumImage
              item={{
                id: "weirdest",
                title: "Most questionable transformation",
                image: museum.weirdest.image,
                caption: museum.weirdest.caption,
                section: museum.weirdest.heading,
              }}
              nickname={archiveLabel}
              index={galleryImages.findIndex(
                (image) => image.id === "weirdest",
              )}
              onOpen={openImage}
            />
          </div>
          <p className="museum-caption museum-weird-caption">
            {museum.weirdest.caption ||
              `The caption for ${archiveLabel}'s questionable masterpiece is still classified.`}
          </p>
        </section>
      </div>

      <div className="museum-endnote">
        <span>END OF CURRENT EXHIBITION</span>
        <span>MORE NONSENSE TO BE CATALOGUED</span>
        <button className="museum-endnote-back" type="button" onClick={onBack}>
          ← Back to the entry gate
        </button>
        <button
          className="museum-endnote-next"
          type="button"
          onClick={onContinue}
        >
          Continue to the surprise zone →
        </button>
      </div>

      {activeImage !== null && (
        <div
          className="museum-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="museum-lightbox-close"
            aria-label="Close image viewer"
            onClick={() => setActiveImage(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="museum-lightbox-nav museum-lightbox-previous"
            aria-label="Previous image"
            disabled={activeImage === 0}
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((current) =>
                current === null ? null : Math.max(0, current - 1),
              );
            }}
          >
            ←
          </button>
          <figure
            className="museum-lightbox-figure"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={galleryImages[activeImage].image}
              alt={`${archiveLabel} — ${galleryImages[activeImage].title}`}
            />
            <figcaption>
              <span>{galleryImages[activeImage].section}</span>
              <strong>{galleryImages[activeImage].title}</strong>
              {galleryImages[activeImage].caption && (
                <p>{galleryImages[activeImage].caption}</p>
              )}
            </figcaption>
          </figure>
          <button
            type="button"
            className="museum-lightbox-nav museum-lightbox-next"
            aria-label="Next image"
            disabled={activeImage === galleryImages.length - 1}
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((current) =>
                current === null
                  ? null
                  : Math.min(galleryImages.length - 1, current + 1),
              );
            }}
          >
            →
          </button>
          <span className="museum-lightbox-count">
            {String(activeImage + 1).padStart(2, "0")} /{" "}
            {String(galleryImages.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </section>
  );
}
