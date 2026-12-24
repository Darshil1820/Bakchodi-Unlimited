import type { ExperienceDesign } from "../data/experience";

export async function saveAward({
  nickname,
  title,
  result,
  verdict,
  portrait,
  design,
}: {
  nickname: string;
  title: string;
  result: string;
  verdict: string;
  portrait: string;
  design: ExperienceDesign;
}) {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = portrait;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");

  const { panel, ink, accent, copy, displayFont } = design.palette;
  ctx.fillStyle = panel;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.strokeRect(36, 36, 1008, 1278);
  ctx.lineWidth = 1;
  ctx.strokeRect(50, 50, 980, 1250);

  ctx.save();
  ctx.beginPath();
  ctx.arc(540, 400, 156, 0, 2 * Math.PI);
  ctx.clip();
  const side = Math.min(image.width, image.height);
  ctx.drawImage(
    image,
    (image.width - side) / 2,
    (image.height - side) / 2,
    side,
    side,
    384,
    244,
    312,
    312,
  );
  ctx.restore();
  ctx.beginPath();
  ctx.arc(540, 400, 166, 0, 2 * Math.PI);
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.textAlign = "center";
  const line = (text: string, y: number, font: string, color = ink) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, 540, y, 880);
  };
  const label = "bold 25px Arial, sans-serif";
  line("BAKCHODI UNLIMITED", 115, label, accent);
  line("Honorary Award", 191, `bold 64px ${displayFont}`);
  line("Presented to", 630, "italic 34px Georgia, serif", copy);
  line(nickname, 732, `bold 96px ${displayFont}`);
  line(title, 809, `bold 47px ${displayFont}`, accent);
  line("QUIZ RESULT", 908, label, accent);
  line(result, 970, `bold 44px ${displayFont}`);

  const body = "32px Arial, sans-serif";
  ctx.font = body;
  const lines = [""];
  for (const word of verdict.trim().split(/\s+/)) {
    const i = lines.length - 1;
    const next = lines[i] ? lines[i] + " " + word : word;
    if (lines[i] && ctx.measureText(next).width > 860) lines.push(word);
    else lines[i] = next;
  }
  const spacing = Math.min(44, 208 / lines.length);
  lines.forEach((text, i) =>
    line(text, 1114 + (i - (lines.length - 1) / 2) * spacing, body, copy),
  );
  line(design.archiveCode, 1260, label, accent);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve),
  );
  if (!blob) throw new Error("Could not encode award PNG");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${nickname}-award.png`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
