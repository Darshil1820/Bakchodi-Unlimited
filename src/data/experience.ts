import type { PersonalProfile } from "./users";

export type ExperienceDesign = {
  themeName: string;
  museumMood: string;
  surpriseMood: string;
  icon: string;
  archiveCode: string;
  museumLayout: string;
  surpriseLayout: string;
  palette: {
    background: string;
    ink: string;
    muted: string;
    accent: string;
    copy: string;
    line: string;
    frame: string;
    panel: string;
    displayFont: string;
  };
};

export const experienceDesigns: Record<string, ExperienceDesign> = {
  "pradeep-bula": {
    themeName: "Royal Bakchodi Museum",
    museumMood: "The Royal Court of Unnecessary Importance",
    surpriseMood: "The Royal Decree of Bakchodi",
    icon: "♛",
    archiveCode: "ROYAL / 001",
    museumLayout: "palace-gallery",
    surpriseLayout: "royal-ceremony",
    palette: {
      background:
        "radial-gradient(ellipse at 50% 0, #612433 0, #32151e 44%, #1b1015 100%)",
      ink: "#f7e9c2",
      muted: "#d3b86e",
      accent: "#d8b65f",
      copy: "#ddcfb3",
      line: "rgba(215,184,107,.3)",
      frame: "#b89345",
      panel: "#431923",
      displayFont: "Georgia, 'Times New Roman', serif",
    },
  },
  "bhavesh-joshi": {
    themeName: "Kalesh Department",
    museumMood: "Department of Unresolved Kalesh",
    surpriseMood: "Active Investigation: Bhadve",
    icon: "⌕",
    archiveCode: "CASE / 002",
    museumLayout: "evidence-board",
    surpriseLayout: "investigation-dossier",
    palette: {
      background: "radial-gradient(ellipse at top, #302324, #171616 56%)",
      ink: "#f1eee9",
      muted: "#a4a09a",
      accent: "#f05e53",
      copy: "#c4c0ba",
      line: "rgba(225,75,67,.28)",
      frame: "#70413f",
      panel: "#201d1d",
      displayFont: "'Courier New', monospace",
    },
  },
  "mahendra-choudhary": {
    themeName: "Corporate Empire",
    museumMood: "Kaluram Global: Annual Bakchodi Report",
    surpriseMood: "Executive Review: Chaos Division",
    icon: "▥",
    archiveCode: "CEO / 003",
    museumLayout: "executive-dashboard",
    surpriseLayout: "quarterly-review",
    palette: {
      background: "linear-gradient(135deg, #152335, #1d2b3a 58%, #16202c)",
      ink: "#eff3f8",
      muted: "#9eacbd",
      accent: "#9fc2e8",
      copy: "#c0cbd8",
      line: "rgba(159,194,232,.24)",
      frame: "#586d86",
      panel: "#202c3b",
      displayFont: "'Segoe UI', Arial, sans-serif",
    },
  },
  abhishek: {
    themeName: "Classified Files",
    museumMood: "Abhishek: The Unreleased Dossier",
    surpriseMood: "Confidential Operations Bureau",
    icon: "▣",
    archiveCode: "FILE / 004",
    museumLayout: "classified-files",
    surpriseLayout: "confidential-console",
    palette: {
      background:
        "radial-gradient(ellipse at 75% 4%, #182b47, #0b111c 64%, #080c13)",
      ink: "#e4ecf7",
      muted: "#91a1bb",
      accent: "#7fd8e9",
      copy: "#b8c5d5",
      line: "rgba(89,166,201,.23)",
      frame: "#395a77",
      panel: "#111d2a",
      displayFont: "'Courier New', monospace",
    },
  },
  "khushi-jain": {
    themeName: "Drama Queen's Palace",
    museumMood: "The Grand Palace of Plot Twists",
    surpriseMood: "Royal Drama: The Coronation",
    icon: "♕",
    archiveCode: "PALACE / 005",
    museumLayout: "palace-editorial",
    surpriseLayout: "royal-magazine",
    palette: {
      background:
        "radial-gradient(ellipse at top, #fae9ee, #f8f2ed 52%, #f5e9ef)",
      ink: "#4a263c",
      muted: "#987b8d",
      accent: "#a6537e",
      copy: "#765d6c",
      line: "rgba(175,116,150,.28)",
      frame: "#c8a667",
      panel: "#fff8f6",
      displayFont: "'Cormorant Garamond', Georgia, serif",
    },
  },
  "piti-jain": {
    themeName: "Chaos Laboratory",
    museumMood: "Institute of Unplanned Experiments",
    surpriseMood: "Lab 06: Chaos in Progress",
    icon: "⌬",
    archiveCode: "LAB / 006",
    museumLayout: "experimental-bento",
    surpriseLayout: "chaos-lab-grid",
    palette: {
      background: "radial-gradient(ellipse at 80% 0, #302447, #171625 60%)",
      ink: "#f0ffe0",
      muted: "#b4c39f",
      accent: "#bcff55",
      copy: "#c9d5bd",
      line: "rgba(167,255,74,.26)",
      frame: "#587052",
      panel: "#191d2b",
      displayFont: "'Trebuchet MS', Arial, sans-serif",
    },
  },
  "deepika-agrawal": {
    themeName: "Underworld Empire",
    museumMood: "The Emerald Room: Lala's Archive",
    surpriseMood: "The Boss's Private Screening",
    icon: "◆",
    archiveCode: "EMPIRE / 007",
    museumLayout: "cinematic-empire",
    surpriseLayout: "private-screening",
    palette: {
      background:
        "radial-gradient(ellipse at 50% 0, #1d3d2c, #111b16 58%, #0a110e)",
      ink: "#f0e8d2",
      muted: "#b8aa84",
      accent: "#c8a859",
      copy: "#cfc6ac",
      line: "rgba(197,162,78,.25)",
      frame: "#92763a",
      panel: "#17241d",
      displayFont: "Georgia, 'Times New Roman', serif",
    },
  },
};

export function getExperienceDesign(profile: PersonalProfile) {
  return experienceDesigns[profile.id];
}
