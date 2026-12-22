import type { PersonalProfile } from "./users";

export type MuseumItem = {
  id: string;
  title: string;
  image: string;
  caption: string;
};

export type MuseumSectionCopy = {
  heading: string;
  description: string;
};

export type PersonalMuseumConfig = {
  intro: { heading: string; subtitle: string };
  original: MuseumSectionCopy & { image: string; caption: string };
  comparison: MuseumSectionCopy & { items: MuseumItem[] };
  multiverse: MuseumSectionCopy & { items: MuseumItem[] };
  future: MuseumSectionCopy & { image: string; caption: string };
  weirdest: MuseumSectionCopy & { image: string; caption: string };
};

type MuseumOverrides = {
  [Section in keyof PersonalMuseumConfig]?: Partial<
    PersonalMuseumConfig[Section]
  >;
};

const transformationTypes = [
  ["king", "Medieval king"],
  ["villain", "Bollywood villain"],
  ["gangster", "Gangster"],
  ["politician", "Politician"],
  ["alien", "Alien"],
  ["bodybuilder", "Bodybuilder"],
  ["other", "Wildcard"],
] as const;

function imagePath(folder: string, filename: string) {
  return `${import.meta.env.BASE_URL}images/${folder}/${filename}.webp`;
}

function makeMuseum(
  folder: string,
  overrides: MuseumOverrides = {},
): PersonalMuseumConfig {
  const defaults: PersonalMuseumConfig = {
    intro: {
      heading: "Welcome to your own museum, नमूने! 💀",
      subtitle:
        "Yahan teri zindagi ke kuch aise raaz hain jo shayad tujhe bhi nahi pata.",
    },
    original: {
      heading: "Original Specimen",
      description: "",
      image: imagePath(folder, "original"),
      caption: "",
    },
    comparison: {
      heading: "Past vs Present",
      description: "",
      items: [
        {
          id: "past",
          title: "Pehle",
          image: imagePath(folder, "past"),
          caption: "",
        },
        {
          id: "present",
          title: "Abhi",
          image: imagePath(folder, "present"),
          caption: "",
        },
      ],
    },
    multiverse: {
      heading: "Multiverse of Pagalpan",
      description: "",
      items: transformationTypes.map(([id, title]) => ({
        id,
        title,
        image: imagePath(folder, id),
        caption: "",
      })),
    },
    future: {
      heading: "Future Prediction",
      description: "",
      image: imagePath(folder, "future"),
      caption: "",
    },
    weirdest: {
      heading: "Most Questionable Transformation",
      description: "",
      image: imagePath(folder, "weirdest"),
      caption: "",
    },
  };

  return {
    intro: { ...defaults.intro, ...overrides.intro },
    original: { ...defaults.original, ...overrides.original },
    comparison: { ...defaults.comparison, ...overrides.comparison },
    multiverse: { ...defaults.multiverse, ...overrides.multiverse },
    future: { ...defaults.future, ...overrides.future },
    weirdest: { ...defaults.weirdest, ...overrides.weirdest },
  };
}

// Each profile receives its own editable archive and its own image directory.
// Add second-argument overrides to customize each person's copy and images independently.
// Captions and descriptions stay empty until supplied; no personal jokes or images are invented.
export const personalMuseums: Record<string, PersonalMuseumConfig> = {
  "pradeep-bula": makeMuseum("paru", {
    original: {
      description:
        "The royal court's official portrait. The throne is ready; the portrait awaits its upload.",
      caption:
        "Maharaj Paru has arrived. The court is pretending this was on the schedule.",
    },
    comparison: {
      description:
        "Two royal-era records, presented with absolutely unnecessary ceremony.",
      items: [
        {
          id: "past",
          title: "Pehle · The Heir",
          image: imagePath("paru", "past"),
          caption:
            "Before the crown, there was already a queue for the throne.",
        },
        {
          id: "present",
          title: "Abhi · Maharaj Mode",
          image: imagePath("paru", "present"),
          caption: "Same kingdom, upgraded royal announcement.",
        },
      ],
    },
    multiverse: {
      description:
        "Seven royal appointments from timelines where Paru's importance somehow increased.",
      items: [
        {
          id: "king",
          title: "Medieval king",
          image: imagePath("paru", "king"),
          caption: "The kingdom's entire budget went to the entrance music.",
        },
        {
          id: "villain",
          title: "Bollywood villain",
          image: imagePath("paru", "villain"),
          caption: "One slow turn, three dramatic pauses, no plot disclosed.",
        },
        {
          id: "gangster",
          title: "Gangster",
          image: imagePath("paru", "gangster"),
          caption: "The royal advisor says this is strictly theatrical.",
        },
        {
          id: "politician",
          title: "Politician",
          image: imagePath("paru", "politician"),
          caption: "Manifesto promise: more royal holidays for everyone.",
        },
        {
          id: "alien",
          title: "Alien",
          image: imagePath("paru", "alien"),
          caption: "Intergalactic protocol now requires a royal title.",
        },
        {
          id: "bodybuilder",
          title: "Bodybuilder",
          image: imagePath("paru", "bodybuilder"),
          caption: "Training montage sponsored by the royal treasury.",
        },
        {
          id: "other",
          title: "Wildcard",
          image: imagePath("paru", "other"),
          caption: "The court scribe has officially run out of explanations.",
        },
      ],
    },
    future: {
      description:
        "A royal forecast, pending delivery from the future archive.",
      caption:
        "Prediction: the crown gets its own crown. Add Paru's future portrait to reveal more.",
    },
    weirdest: {
      description:
        "The court's most baffling evidence is awaiting its ceremonial frame.",
      caption: "The royal court requests one minute to process this exhibit.",
    },
  }),
  "bhavesh-joshi": makeMuseum("bhadve", {
    original: {
      heading: "Evidence File: Subject B",
      description:
        "Case evidence logged by the entirely unofficial Kalesh Department.",
      caption: "Exhibit A: subject present. Motive: probably more paperwork.",
    },
    comparison: {
      heading: "Then vs Current Suspect",
      description:
        "Two timestamps. No conclusions until the inquiry team has had snacks.",
      items: [
        {
          id: "past",
          title: "Pehle · Initial Sighting",
          image: imagePath("bhadve", "past"),
          caption:
            "First appearance in the file. Context remains under investigation.",
        },
        {
          id: "present",
          title: "Abhi · Case Active",
          image: imagePath("bhadve", "present"),
          caption:
            "Current status: still attracting suspicious levels of attention.",
        },
      ],
    },
    multiverse: {
      heading: "Suspect's Alternate Identities",
      description:
        "The department has logged seven alleged timelines. All remain fictional exhibits.",
      items: [
        {
          id: "king",
          title: "Medieval king",
          image: imagePath("bhadve", "king"),
          caption: "Royal authority claimed; crown ownership still disputed.",
        },
        {
          id: "villain",
          title: "Bollywood villain",
          image: imagePath("bhadve", "villain"),
          caption: "Dramatic lighting identified as a possible accomplice.",
        },
        {
          id: "gangster",
          title: "Gangster",
          image: imagePath("bhadve", "gangster"),
          caption: "A fictional alias found in the cinema-only records.",
        },
        {
          id: "politician",
          title: "Politician",
          image: imagePath("bhadve", "politician"),
          caption:
            "Statement recorded. Follow-up questions pending indefinitely.",
        },
        {
          id: "alien",
          title: "Alien",
          image: imagePath("bhadve", "alien"),
          caption: "Origin: unknown. Snacks requested: absolutely known.",
        },
        {
          id: "bodybuilder",
          title: "Bodybuilder",
          image: imagePath("bhadve", "bodybuilder"),
          caption: "The evidence board has gained one very large pin.",
        },
        {
          id: "other",
          title: "Wildcard",
          image: imagePath("bhadve", "other"),
          caption:
            "Unclassified. The investigator has asked for a second investigator.",
        },
      ],
    },
    future: {
      heading: "Projected Case Outcome",
      description:
        "Forecast assembled by the department's least qualified crystal ball.",
      caption:
        "Likely future: one more meeting about the meeting. Add Bhadve's image to the evidence file.",
    },
    weirdest: {
      heading: "Unexplained Evidence Locker",
      description:
        "The file is sealed until the most questionable image is submitted.",
      caption:
        "No verdict yet. The evidence itself has requested legal counsel.",
    },
  }),
  "mahendra-choudhary": makeMuseum("kaluram", {
    original: {
      heading: "Executive Portrait · Q4",
      description:
        "Kaluram Global's annual report requires a portrait and an unreasonable amount of whitespace.",
      caption:
        "Chief Executive of the Bakchodi division. Share price remains fictional.",
    },
    comparison: {
      heading: "Legacy vs Current Leadership",
      description:
        "A two-period performance review with no actual financial data involved.",
      items: [
        {
          id: "past",
          title: "Pehle · Startup Phase",
          image: imagePath("kaluram", "past"),
          caption: "Lean operations. One chair, three expansion plans.",
        },
        {
          id: "present",
          title: "Abhi · Boardroom Era",
          image: imagePath("kaluram", "present"),
          caption: "Quarterly outlook: another quarter, another presentation.",
        },
      ],
    },
    multiverse: {
      heading: "Executive Career Scenarios",
      description:
        "Seven fictional roles from the Kaluram Global strategic imagination deck.",
      items: [
        {
          id: "king",
          title: "Medieval king",
          image: imagePath("kaluram", "king"),
          caption:
            "Acquired the kingdom. Integration meeting scheduled for Monday.",
        },
        {
          id: "villain",
          title: "Bollywood villain",
          image: imagePath("kaluram", "villain"),
          caption: "The quarterly review now has its own dramatic soundtrack.",
        },
        {
          id: "gangster",
          title: "Gangster",
          image: imagePath("kaluram", "gangster"),
          caption: "Entirely fictional division. Compliance is relieved.",
        },
        {
          id: "politician",
          title: "Politician",
          image: imagePath("kaluram", "politician"),
          caption: "Campaign promise: a chai budget in every department.",
        },
        {
          id: "alien",
          title: "Alien",
          image: imagePath("kaluram", "alien"),
          caption: "New market expansion: one galaxy at a time.",
        },
        {
          id: "bodybuilder",
          title: "Bodybuilder",
          image: imagePath("kaluram", "bodybuilder"),
          caption: "Synergy between gym membership and performance metrics.",
        },
        {
          id: "other",
          title: "Wildcard",
          image: imagePath("kaluram", "other"),
          caption:
            "This role did not fit the org chart, so it became the org chart.",
        },
      ],
    },
    future: {
      heading: "Long-Term Forecast · 2050",
      description: "A forecast for the empire's next strategic resting phase.",
      caption:
        "Projection: retired CEO, still approving one final deck. Add Kaluram's future portrait.",
    },
    weirdest: {
      heading: "Unbudgeted Transformation",
      description:
        "Finance has approved one weird exhibit, pending image receipt.",
      caption: "The board has reviewed it. The board needs another meeting.",
    },
  }),
  abhishek: makeMuseum("abhishek", {
    original: {
      heading: "File 004 · Subject Profile",
      description:
        "Personal details intentionally left blank. This dossier uses no unverified information.",
      caption:
        "Identity confirmed by entry. Everything else remains classified until provided.",
    },
    comparison: {
      heading: "Timeline A / Timeline B",
      description:
        "Two image slots. No assumptions, no leaked personal details.",
      items: [
        {
          id: "past",
          title: "Pehle · File A",
          image: imagePath("abhishek", "past"),
          caption:
            "Archive slot A. Add Abhishek's chosen earlier image and caption.",
        },
        {
          id: "present",
          title: "Abhi · File B",
          image: imagePath("abhishek", "present"),
          caption:
            "Archive slot B. Add Abhishek's chosen current image and caption.",
        },
      ],
    },
    multiverse: {
      heading: "Seven Unverified Identities",
      description:
        "Creative transformation files only. No claims about the real person are made.",
      items: [
        {
          id: "king",
          title: "Medieval king",
          image: imagePath("abhishek", "king"),
          caption: "Identity variant A. Fictional costume, facts not included.",
        },
        {
          id: "villain",
          title: "Bollywood villain",
          image: imagePath("abhishek", "villain"),
          caption: "Identity variant B. Dramatic lighting is not evidence.",
        },
        {
          id: "gangster",
          title: "Gangster",
          image: imagePath("abhishek", "gangster"),
          caption: "Identity variant C. A cinema-only imaginary role.",
        },
        {
          id: "politician",
          title: "Politician",
          image: imagePath("abhishek", "politician"),
          caption: "Identity variant D. Manifesto is entirely made up.",
        },
        {
          id: "alien",
          title: "Alien",
          image: imagePath("abhishek", "alien"),
          caption: "Identity variant E. No extraterrestrial claims intended.",
        },
        {
          id: "bodybuilder",
          title: "Bodybuilder",
          image: imagePath("abhishek", "bodybuilder"),
          caption: "Identity variant F. Fictional alternate-universe styling.",
        },
        {
          id: "other",
          title: "Unredacted wildcard",
          image: imagePath("abhishek", "other"),
          caption:
            "Identity variant G. Details available only after an image is supplied.",
        },
      ],
    },
    future: {
      heading: "Future File · Access Restricted",
      description:
        "No future personal details are inferred. Add an image and prediction when ready.",
      caption:
        "Forecast withheld. The subject controls what goes into this file.",
    },
    weirdest: {
      heading: "Exhibit X · Classification Pending",
      description: "A placeholder for Abhishek's own chosen image and caption.",
      caption: "Unknown exhibit. No assumptions logged.",
    },
  }),
  "khushi-jain": makeMuseum("bhabi", {
    original: {
      heading: "The Palace Portrait",
      description:
        "A grand portrait space reserved for Bhabi's royal entrance.",
      caption:
        "The palace doors opened. The orchestra is still finding the right dramatic key.",
    },
    comparison: {
      heading: "Before the Plot Twist / After",
      description:
        "Two glamorous frames from the palace's very unofficial storybook.",
      items: [
        {
          id: "past",
          title: "Pehle · The Prologue",
          image: imagePath("bhabi", "past"),
          caption:
            "The prologue was peaceful. The palace staff remain suspicious.",
        },
        {
          id: "present",
          title: "Abhi · Main Character",
          image: imagePath("bhabi", "present"),
          caption: "The spotlight has found its rightful dramatic address.",
        },
      ],
    },
    multiverse: {
      heading: "Royal Roles & Plot Twists",
      description:
        "Seven costume changes, each deserving its own palace corridor.",
      items: [
        {
          id: "king",
          title: "Medieval king",
          image: imagePath("bhabi", "king"),
          caption: "The crown was adjusted three times for the entrance.",
        },
        {
          id: "villain",
          title: "Bollywood villain",
          image: imagePath("bhabi", "villain"),
          caption:
            "The villain's monologue has been upgraded to a solo performance.",
        },
        {
          id: "gangster",
          title: "Gangster",
          image: imagePath("bhabi", "gangster"),
          caption: "Palace gossip says the velvet ropes are purely decorative.",
        },
        {
          id: "politician",
          title: "Politician",
          image: imagePath("bhabi", "politician"),
          caption: "Campaign pledge: extend the interval for outfit changes.",
        },
        {
          id: "alien",
          title: "Alien",
          image: imagePath("bhabi", "alien"),
          caption: "An intergalactic guest list, curated by the queen herself.",
        },
        {
          id: "bodybuilder",
          title: "Bodybuilder",
          image: imagePath("bhabi", "bodybuilder"),
          caption: "The royal trainer has been asked to add more sparkle.",
        },
        {
          id: "other",
          title: "Wildcard",
          image: imagePath("bhabi", "other"),
          caption:
            "The palace archivist has labelled this ‘unexpectedly iconic’.",
        },
      ],
    },
    future: {
      heading: "The Next Royal Season",
      description:
        "A cinematic forecast from the palace's highly dramatic astrologer.",
      caption:
        "Prediction: the next season gets a bigger chandelier. Add Bhabi's future portrait.",
    },
    weirdest: {
      heading: "The Palace's Most Dramatic Exhibit",
      description:
        "The royal gallery is holding one frame for an especially surprising reveal.",
      caption:
        "The queen has seen it. The court is still recovering from the entrance.",
    },
  }),
  "piti-jain": makeMuseum("piti", {
    original: {
      heading: "Specimen P-06: Baseline",
      description:
        "Lab staff are standing by. Baseline image is not yet in the specimen cabinet.",
      caption:
        "Baseline recorded. The lab insists this is a controlled environment.",
    },
    comparison: {
      heading: "Experiment 01 / Experiment 02",
      description:
        "Two controlled frames. Side effects may include unplanned plot twists.",
      items: [
        {
          id: "past",
          title: "Pehle · Control Group",
          image: imagePath("piti", "past"),
          caption: "Control sample. Chaos levels: pending measurement.",
        },
        {
          id: "present",
          title: "Abhi · Live Trial",
          image: imagePath("piti", "present"),
          caption: "Trial status: the clipboard has become mildly concerned.",
        },
      ],
    },
    multiverse: {
      heading: "Seven Lab-Born Alternate Forms",
      description:
        "A gallery of fictional transformations from the chaos research wing.",
      items: [
        {
          id: "king",
          title: "Medieval king",
          image: imagePath("piti", "king"),
          caption: "Experiment K: crown stability exceeded expectations.",
        },
        {
          id: "villain",
          title: "Bollywood villain",
          image: imagePath("piti", "villain"),
          caption: "Experiment V: cape movement caused a minor breeze.",
        },
        {
          id: "gangster",
          title: "Gangster",
          image: imagePath("piti", "gangster"),
          caption: "Experiment G: fictional swagger level off the chart.",
        },
        {
          id: "politician",
          title: "Politician",
          image: imagePath("piti", "politician"),
          caption: "Experiment P: promises generated faster than notes.",
        },
        {
          id: "alien",
          title: "Alien",
          image: imagePath("piti", "alien"),
          caption: "Experiment A: lab beaker requested its own passport.",
        },
        {
          id: "bodybuilder",
          title: "Bodybuilder",
          image: imagePath("piti", "bodybuilder"),
          caption: "Experiment B: protein shake now has a safety briefing.",
        },
        {
          id: "other",
          title: "Unknown variable",
          image: imagePath("piti", "other"),
          caption: "Experiment ?: the result has started another experiment.",
        },
      ],
    },
    future: {
      heading: "Projected Chaos Event",
      description:
        "The lab's predictive machine is making a suspicious humming noise.",
      caption:
        "Prediction: one idea becomes seven tabs. Add Piti's future specimen image.",
    },
    weirdest: {
      heading: "Anomaly X: Please Do Not Shake",
      description:
        "A containment frame is ready for the lab's strangest result.",
      caption: "The anomaly is harmless. The lab coat has filed a complaint.",
    },
  }),
  "deepika-agrawal": makeMuseum("lala", {
    original: {
      heading: "The Boss's Portrait Room",
      description: "An emerald-lit frame for Lala's private archive portrait.",
      caption:
        "The room is ready. The portrait arrives on a strictly need-to-know basis.",
    },
    comparison: {
      heading: "Then / Current Operations",
      description:
        "Two cinematic stills from the imaginary empire's private reel.",
      items: [
        {
          id: "past",
          title: "Pehle · The Origin File",
          image: imagePath("lala", "past"),
          caption: "Origin frame: details sealed in a very fancy envelope.",
        },
        {
          id: "present",
          title: "Abhi · The Boss Cut",
          image: imagePath("lala", "present"),
          caption: "Current frame: the soundtrack has entered the room first.",
        },
      ],
    },
    multiverse: {
      heading: "Seven Empire Cover Stories",
      description:
        "A cinematic wardrobe of entirely fictional alternate identities.",
      items: [
        {
          id: "king",
          title: "Medieval king",
          image: imagePath("lala", "king"),
          caption: "The throne room has a strict no-flash photography policy.",
        },
        {
          id: "villain",
          title: "Bollywood villain",
          image: imagePath("lala", "villain"),
          caption: "One silhouette. A suspiciously expensive background score.",
        },
        {
          id: "gangster",
          title: "Gangster",
          image: imagePath("lala", "gangster"),
          caption:
            "Pure movie fiction. The imaginary empire denies everything.",
        },
        {
          id: "politician",
          title: "Politician",
          image: imagePath("lala", "politician"),
          caption: "Public statement: ‘No comment, but excellent lighting.’",
        },
        {
          id: "alien",
          title: "Alien",
          image: imagePath("lala", "alien"),
          caption: "The interplanetary guest list is also confidential.",
        },
        {
          id: "bodybuilder",
          title: "Bodybuilder",
          image: imagePath("lala", "bodybuilder"),
          caption: "Personal trainer has signed a very cinematic NDA.",
        },
        {
          id: "other",
          title: "Wildcard",
          image: imagePath("lala", "other"),
          caption:
            "The director says this scene needs one more dramatic pause.",
        },
      ],
    },
    future: {
      heading: "Empire Forecast: Classified",
      description: "The future reel is encrypted in emerald and gold.",
      caption:
        "Projection: the boss gets a bigger screen. Add Lala's own future image to decode it.",
    },
    weirdest: {
      heading: "The Unaccounted-for Exhibit",
      description:
        "A velvet-rope frame for the empire's strangest cinematic moment.",
      caption:
        "The crew has seen the frame. The crew has agreed not to discuss it.",
    },
  }),
};

export function getMuseumForProfile(profile: PersonalProfile) {
  return personalMuseums[profile.id];
}
