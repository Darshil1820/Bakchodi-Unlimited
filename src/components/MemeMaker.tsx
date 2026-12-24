import { useState } from "react";
import { getMuseumForProfile } from "../data/museum";
import type { PersonalProfile } from "../data/users";
import "./MemeMaker.css";

const captions: Record<string, string[]> = {
  king: ["GROUP KA ADMIN BANTE HI", "PRAJA, ATTENDANCE LAGAO"],
  villain: ["SABKA PLAN FINAL?", "AB CANCEL KARNE KA TIME HAI"],
  gangster: ["MERE ₹12 KA KYA HUA?", "SPLITWISE SAB YAAD RAKHTA HAI"],
  politician: ["ISS BAAR GOA PAKKA", "HAR SAAL KA CHUNAVI VAADA"],
  alien: ["GROUP MEIN 843 MESSAGES", "PLAN ABHI BHI NAHI BANA"],
  bodybuilder: ["GYM KA PEHLA DIN", "BIO MEIN FITNESS COACH"],
  other: ["MUMMY KO LAGA PADHAI HAI", "YAHAAN SIDE QUEST CHALU HAI"],
};

function makePng(image: HTMLImageElement, lines: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = Math.round((800 * image.naturalHeight) / image.naturalWidth);
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.drawImage(image, 0, 0, 800, canvas.height);
  ctx.font = "900 56px Impact, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.lineJoin = "round";
  ctx.lineWidth = 10;
  ctx.fillStyle = "white";
  lines.forEach((line, index) => {
    const y = index ? canvas.height - 28 : 65;
    ctx.strokeText(line, 400, y, 750);
    ctx.fillText(line, 400, y, 750);
  });
  return canvas.toDataURL();
}

export default function MemeMaker({ profile }: { profile: PersonalProfile }) {
  const items = getMuseumForProfile(profile).multiverse.items;
  const [index, setIndex] = useState(() =>
    Math.floor(Math.random() * items.length),
  );
  const [png, setPng] = useState<string | null>(null);
  const item = items[index];
  const lines = captions[item.id];

  function shuffle() {
    setPng(null);
    setIndex(
      (index + 1 + Math.floor(Math.random() * (items.length - 1))) %
        items.length,
    );
  }

  return (
    <div className="meme-maker">
      <div aria-live="polite">
        <img
          key={item.image}
          hidden
          src={item.image}
          alt=""
          onLoad={(event) => setPng(makePng(event.currentTarget, lines))}
          onError={() => setPng("")}
        />
        {png ? (
          <img
            src={png}
            alt={`${profile.firstName} as ${item.title}. ${lines.join(". ")}`}
          />
        ) : png === null ? (
          "Making meme…"
        ) : (
          "Meme load nahi hua. Shuffle karo."
        )}
      </div>
      <div className="meme-controls">
        <h3>{profile.firstName} Meme Studio</h3>
        <button className="surprise-button" type="button" onClick={shuffle}>
          Shuffle meme
        </button>
        {png && (
          <a href={png} download={`${profile.id}-${item.id}.png`}>
            Download PNG
          </a>
        )}
      </div>
    </div>
  );
}
