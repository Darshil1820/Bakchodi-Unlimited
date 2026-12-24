import { useState, type PointerEvent } from "react";

function paintCover(canvas: HTMLCanvasElement | null) {
  const ctx = canvas?.getContext("2d", { willReadFrequently: true });
  if (!canvas || !ctx) return;

  const theme = getComputedStyle(canvas);
  const { width, height } = canvas;
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = theme.getPropertyValue("--surprise-panel");
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = theme.getPropertyValue("--surprise-accent");
  ctx.globalAlpha = 0.18;
  for (let x = 8; x < width; x += 16) {
    for (let y = 8; y < height; y += 16) ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = "center";
  ctx.font = "bold 48px serif";
  ctx.fillText("✦", width / 2, height / 2 - 8);
  ctx.fillStyle = theme.getPropertyValue("--surprise-ink");
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 + 28);
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = 64;
  ctx.lineCap = "round";
}

type ScratchCardProps = {
  src: string;
  nickname: string;
  revealed: boolean;
  onReveal: () => void;
};

export default function ScratchCard({
  src,
  nickname,
  revealed,
  onReveal,
}: ScratchCardProps) {
  const [image, setImage] = useState<{ src: string; loaded: boolean }>();
  const loaded = image?.src === src ? image.loaded : undefined;

  function scratch(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    if (!event.isPrimary) return;
    if (event.type === "pointerdown" && event.button === 0) {
      canvas.setPointerCapture(event.pointerId);
    }
    if (!canvas.hasPointerCapture(event.pointerId)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) * width) / rect.width;
    const y = ((event.clientY - rect.top) * height) / rect.height;
    if (event.type === "pointerdown") {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);

    // Sample the alpha channel on an 8px grid so repeated strokes count only once.
    const { data } = ctx.getImageData(0, 0, width, height);
    let cleared = 0;
    for (let row = 4; row < height; row += 8) {
      for (let col = 4; col < width; col += 8) {
        if (data[(row * width + col) * 4 + 3] < 128) cleared++;
      }
    }
    if (cleared >= (width * height * 0.4) / 64) onReveal();
  }

  return (
    <div
      className="secret-image-frame"
      style={{ position: "relative", background: "var(--surprise-panel)" }}
    >
      <img
        key={src}
        src={src}
        alt={revealed ? `${nickname}'s secret AI image` : ""}
        loading="lazy"
        decoding="async"
        onLoad={() => setImage({ src, loaded: true })}
        onError={() => setImage({ src, loaded: false })}
        className={loaded ? "is-loaded" : ""}
      />
      {loaded === undefined && (
        <div className="secret-loading" role="status">
          Secret loading...
        </div>
      )}
      {loaded === false && (
        <div className="secret-placeholder" role="status">
          Secret image unavailable.
        </div>
      )}
      {!revealed && loaded && (
        <canvas
          ref={paintCover}
          width={360}
          height={480}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            touchAction: "none",
            cursor: "crosshair",
          }}
          onPointerDown={scratch}
          onPointerMove={scratch}
        />
      )}
    </div>
  );
}
