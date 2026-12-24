export type ScannerReading = { label: string; value: string };

export type UserSurpriseConfig = {
  sections: {
    scanner: { kicker: string; heading: string; description: string };
    roast: { kicker: string; heading: string; description: string };
    secret: { kicker: string; heading: string; description: string };
    award: { kicker: string; heading: string; description: string };
    verdict: { kicker: string; heading: string; description: string };
  };
  scanner: ScannerReading[];
  scannerNote: string;
  roasts: string[];
  secretImage: string;
  secretCaption: string;
  award: { title: string; description: string };
  verdict: { heading: string; message: string; encore: string };
};

const imagesBase = `${import.meta.env.BASE_URL}images`;

// All the lines below are light, fictional fun—not real personality assessments.
// Keep each person's surprises and secret asset in their own editable configuration.
export const userSurprises: Record<string, UserSurpriseConfig> = {
  "pradeep-bula": {
    sections: {
      scanner: {
        kicker: "01 / THE ROYAL EXAMINATION",
        heading: "Royal Court Scanner",
        description:
          "The royal court's fictional audit. No actual kingdom or royal duties assessed.",
      },
      roast: {
        kicker: "02 / COURT JESTER ON DUTY",
        heading: "The Royal Roast Decree",
        description:
          "Paru, the jester has been granted one respectful minute at the mic.",
      },
      secret: {
        kicker: "03 / SEALED BY ROYAL ORDER",
        heading: "A Secret from the Palace",
        description: "A private exhibit from Paru's own royal archive.",
      },
      award: {
        kicker: "04 / THE CROWN'S CITATION",
        heading: "Royal Award Ceremony",
        description:
          "The court requests a standing ovation. The court is very specific.",
      },
      verdict: {
        kicker: "05 / ROYAL DECREE: FINAL",
        heading: "FINAL VERDICT 💀",
        description:
          "The throne has spoken. The appeal can wait until after chai.",
      },
    },
    scanner: [
      { label: "Common sense", value: "Buffering since forever" },
      { label: "Drama level", value: "98% — director's cut" },
      { label: "Bakchodi level", value: "Unlimited, naturally" },
      { label: "Intelligence", value: "Found, then went for chai" },
      { label: "Attitude", value: "Paru-sized: panoramic" },
    ],
    scannerNote: "Paru's scan needed one chai break and a reboot.",
    roasts: [
      "Paru ka confidence dekh ke Wi-Fi bhi full bars dikha de—signal phir bhi nahi aata.",
      "Paru plan banata hai itne pyaar se, jaise execution kisi aur ka department ho.",
      "Paru ki entry dramatic, exit pending… kyunki story abhi tak samajh nahi aayi.",
      "Paru ka ‘bas 5 minute’ alag timezone mein chalta hai.",
      "Paru itna mysterious hai ki khud ko bhi apna next move nahi pata.",
    ],
    secretImage: `${imagesBase}/paru/secret.webp`,
    secretCaption:
      "Fluffy pink robe aur cucumber mask mein Paru spa kar raha tha. Aankh khuli toh nanhi si rubber duck crown pehen ke raaj kar rahi thi.",
    award: {
      title: "Lifetime Achievement in Bakchodi",
      description:
        "Presented to Paru for turning one normal moment into a full-length, intermission-included event.",
    },
    verdict: {
      heading: "FINAL VERDICT 💀",
      message:
        "Paru, tera kuch nahi ho sakta—par entertainment department mein tera future bright hai.",
      encore: "Case closed. Paru ne phir appeal file kar di.",
    },
  },
  "bhavesh-joshi": {
    sections: {
      scanner: {
        kicker: "01 / CASE FILE: B-02",
        heading: "Subject Behaviour Scan",
        description:
          "A fictional Kalesh Department report. No real investigation is taking place.",
      },
      roast: {
        kicker: "02 / INTERROGATION ROOM B",
        heading: "Friendly-Fire Questioning",
        description:
          "Bhadve, answer optional. The roast is already in the evidence locker.",
      },
      secret: {
        kicker: "03 / EVIDENCE SEALED",
        heading: "The Unopened Evidence Bag",
        description:
          "One Bhadve-specific file. Release authorized by absolutely nobody official.",
      },
      award: {
        kicker: "04 / DEPARTMENTAL CITATION",
        heading: "Officer-of-Kalesh Ceremony",
        description:
          "The department has prepared a citation and several follow-up forms.",
      },
      verdict: {
        kicker: "05 / CASE DISPOSITION",
        heading: "FINAL VERDICT 💀",
        description:
          "Case closed for now. The inquiry team is taking a snack break.",
      },
    },
    scanner: [
      { label: "Common sense", value: "Last seen near the exit" },
      { label: "Drama level", value: "99.2% — surround sound" },
      { label: "Bakchodi level", value: "Bhadve-verified premium" },
      { label: "Intelligence", value: "Connection unstable; retrying" },
      { label: "Attitude", value: "Kalesh-adjacent" },
    ],
    scannerNote:
      "Bhadve's scanner result arrived with a ‘terms and conditions’ page.",
    roasts: [
      "Bhadve ka logic itna exclusive hai ki kisi aur ko access hi nahi milta.",
      "Bhadve ‘main neutral hoon’ bolke debate mein referee bhi khud ban jaata hai.",
      "Bhadve ka confidence: bina trailer dekhe movie review ready.",
      "Bhadve ka simple answer bhi director's commentary ke saath aata hai.",
      "Bhadve scene solve karne jaata hai aur scene usko committee bana deta hai.",
    ],
    secretImage: `${imagesBase}/bhadve/secret.webp`,
    secretCaption:
      "Bhadve ka classified exhibit abhi sealed hai. Image upload karo, phir inquiry shuru.",
    award: {
      title: "Official Department of Kalesh",
      description:
        "Bhadve ko har chhoti baat mein ek nayi committee dhoondh nikaalne ke liye sammanit kiya jaata hai.",
    },
    verdict: {
      heading: "FINAL VERDICT 💀",
      message:
        "Bhadve, faisla aa gaya: kalesh ka department tere bina bhi nahi chalta… par thoda kam chalta.",
      encore: "Order copy milne tak chai break approved.",
    },
  },
  "mahendra-choudhary": {
    sections: {
      scanner: {
        kicker: "01 / EXECUTIVE PERFORMANCE REVIEW",
        heading: "Leadership Analytics Suite",
        description:
          "Kaluram Global's completely fictional quarterly review. No real metrics collected.",
      },
      roast: {
        kicker: "02 / INTERNAL MEMO",
        heading: "Performance Feedback, Unfiltered",
        description:
          "Kaluram, please review these findings before scheduling a review of this review.",
      },
      secret: {
        kicker: "03 / BOARD-ONLY MATERIAL",
        heading: "Confidential Growth Opportunity",
        description:
          "One private exhibit from the empire's unlisted portfolio.",
      },
      award: {
        kicker: "04 / EXECUTIVE RECOGNITION",
        heading: "Annual Excellence Ceremony",
        description:
          "The board has approved applause, subject to one final meeting.",
      },
      verdict: {
        kicker: "05 / LONG-RANGE DECISION",
        heading: "FINAL VERDICT 💀",
        description:
          "The report is final. A follow-up deck may still be requested.",
      },
    },
    scanner: [
      { label: "Common sense", value: "Retired, but still on payroll" },
      { label: "Drama level", value: "2050 forecast: cinematic" },
      { label: "Bakchodi level", value: "Legacy system—unlimited" },
      { label: "Intelligence", value: "CEO is in another meeting" },
      { label: "Attitude", value: "Boardroom with extra masala" },
    ],
    scannerNote:
      "Kaluram's report was approved by a board of exactly one person.",
    roasts: [
      "Kaluram har plan ko business proposal bana deta hai—bas profit ka column missing hai.",
      "Kaluram ka ‘main dekh lunga’ sunke problem ne khud follow-up bhej diya.",
      "Kaluram retirement se pehle hi retirement speech rehearse kar chuka hai.",
      "Kaluram ka decision-making: meeting khatam, ab meeting ka review meeting.",
      "Kaluram ki future planning 2050 tak set hai; kal ka kya hai, woh kal dekhenge.",
    ],
    secretImage: `${imagesBase}/kaluram/secret.webp`,
    secretCaption:
      "Kaluram ka secret exhibit board approval ke baad hi dikhaya jayega. Image pending hai.",
    award: {
      title: "2050 Ka Retired CEO",
      description:
        "Kaluram ko future ke boardroom mein pehle se chair reserve karne ke liye yeh honorary award diya jaata hai.",
    },
    verdict: {
      heading: "FINAL VERDICT 💀",
      message:
        "Kaluram, tera future secure hai: 2050 mein bhi tu ‘ek last meeting’ bol raha hoga.",
      encore: "Retirement date: under review by the review committee.",
    },
  },
  abhishek: {
    sections: {
      scanner: {
        kicker: "01 / FILE 004 · CLEARANCE CHECK",
        heading: "Classified Subject Scan",
        description:
          "Fictional entertainment only. No private information is inferred or disclosed.",
      },
      roast: {
        kicker: "02 / REDACTED COMMENTARY",
        heading: "Controlled Roast Transmission",
        description:
          "Abhishek, message is light-hearted. Sender identity remains classified.",
      },
      secret: {
        kicker: "03 / ACCESS LEVEL: SUBJECT ONLY",
        heading: "The Black-Envelope Reveal",
        description:
          "A separate, configurable file reserved for Abhishek's archive.",
      },
      award: {
        kicker: "04 / AGENCY COMMENDATION",
        heading: "Confidential Award Briefing",
        description:
          "The agency will neither confirm nor deny this ceremonial nonsense.",
      },
      verdict: {
        kicker: "05 / FILE STATUS: CLOSED?",
        heading: "FINAL VERDICT 💀",
        description: "The file closes. The mystery, naturally, does not.",
      },
    },
    scanner: [
      { label: "Common sense", value: "Present, refusing interviews" },
      { label: "Drama level", value: "Quietly at 97%" },
      { label: "Bakchodi level", value: "Stealth mode: enabled" },
      { label: "Intelligence", value: "Hidden behind three passwords" },
      { label: "Attitude", value: "Mysterious error 404" },
    ],
    scannerNote:
      "Abhishek's scan completed. The scanner has declined to comment.",
    roasts: [
      "Abhishek ka expression itna neutral hai ki weather app bhi forecast nahi kar paata.",
      "Abhishek ‘kuch nahi’ bolta hai aur background mein season finale chal raha hota hai.",
      "Abhishek ka plan secret hai—shayad plan ko bhi abhi tak nahi bataya.",
      "Abhishek mystery solve karne nahi, mystery ko aur mysterious karne aaya hai.",
      "Abhishek ka poker face dekh ke poker ne bhi rules update kar liye.",
    ],
    secretImage: `${imagesBase}/abhishek/secret.webp`,
    secretCaption:
      "Abhishek ka hidden exhibit: naam secret, image abhi bhi secret. Upload pending.",
    award: {
      title: "Most Mysterious Human Award",
      description:
        "Abhishek ko har simple sawaal ka suspense-thriller version dene ke liye yeh medal diya jaata hai.",
    },
    verdict: {
      heading: "FINAL VERDICT 💀",
      message:
        "Abhishek, verdict yeh hai: tu theek hai… shayad. Report ko bhi sure nahi.",
      encore: "Mystery continues. Agla clue chai ke baad.",
    },
  },
  "khushi-jain": {
    sections: {
      scanner: {
        kicker: "01 / PALACE ETIQUETTE REVIEW",
        heading: "The Drama-Crown Scanner",
        description:
          "A fictional palace reading, delivered with maximum ceremonial pause.",
      },
      roast: {
        kicker: "02 / THE ROYAL ROAST SALON",
        heading: "A Little Dramatic Feedback",
        description:
          "Bhabi, the palace poet has been allowed one tasteful punchline.",
      },
      secret: {
        kicker: "03 / HER MAJESTY'S PRIVATE ROOM",
        heading: "A Secret Behind the Velvet Curtain",
        description: "A one-of-one reveal from Bhabi's own palace archive.",
      },
      award: {
        kicker: "04 / THE GRAND CORONATION",
        heading: "The Palace Award Ceremony",
        description:
          "The orchestra is ready. The acceptance speech may be as long as needed.",
      },
      verdict: {
        kicker: "05 / THE QUEEN'S FINAL WORD",
        heading: "FINAL VERDICT 💀",
        description:
          "The palace has reached a decision. Her Majesty may amend it.",
      },
    },
    scanner: [
      { label: "Common sense", value: "Available after a dramatic pause" },
      { label: "Drama level", value: "99.8% — award-season ready" },
      { label: "Bakchodi level", value: "Bhabi's household edition" },
      { label: "Intelligence", value: "Online, but judging silently" },
      { label: "Attitude", value: "Supreme-court energy" },
    ],
    scannerNote:
      "Bhabi's scanner asked permission before displaying the result.",
    roasts: [
      "Bhabi ka ‘theek hai’ ek full paragraph hota hai, bas subtitles nahi milte.",
      "Bhabi room mein aaye toh background music apne aap budget badha leta hai.",
      "Bhabi ka reaction time itna perfect hai ki punchline ko bhi timing seekhni pade.",
      "Bhabi ‘main judge nahi kar rahi’ bolke evidence folder khol leti hai.",
      "Bhabi ka drama level premium hai—free trial mein hi finale dekh liya.",
    ],
    secretImage: `${imagesBase}/bhabi/secret.webp`,
    secretCaption:
      "Parde ke peeche royal meeting chal rahi thi. Agenda? Ek aur plate pani puri, extra teekha.",
    award: {
      title: "Supreme Authority of Drama",
      description:
        "Bhabi ko ek eyebrow raise se poore scene ka direction badalne ke liye yeh khaas samman.",
    },
    verdict: {
      heading: "FINAL VERDICT 💀",
      message:
        "Bhabi, final verdict: room mein last word tera hi hoga. Hum bas mic band kar rahe hain.",
      encore: "Appeal allowed—subject to Bhabi's approval.",
    },
  },
  "piti-jain": {
    sections: {
      scanner: {
        kicker: "01 / LAB TRIAL 06",
        heading: "Chaos-Field Diagnostics",
        description:
          "A playful fake scan from the lab. No scientific or personal assessment is being made.",
      },
      roast: {
        kicker: "02 / CONTROLLED CHAOS",
        heading: "Roast Experiment: Round One",
        description:
          "Piti, test subject has full permission to laugh and zero obligation to agree.",
      },
      secret: {
        kicker: "03 / CONTAINMENT BAY C",
        heading: "Unstable Secret Specimen",
        description:
          "Piti's own secret image slot. Lab staff advise pressing the reveal button.",
      },
      award: {
        kicker: "04 / LAB SAFETY CEREMONY",
        heading: "The Chaos Certification",
        description: "Certificate issued after the confetti settled. Mostly.",
      },
      verdict: {
        kicker: "05 / EXPERIMENTAL CONCLUSION",
        heading: "FINAL VERDICT 💀",
        description:
          "Trial complete. Please do not feed new ideas to the reactor.",
      },
    },
    scanner: [
      { label: "Common sense", value: "Outnumbered by ideas" },
      { label: "Drama level", value: "97.7% — extra sparkle" },
      { label: "Bakchodi level", value: "Chaos engine: humming" },
      { label: "Intelligence", value: "Fast, taking a scenic route" },
      { label: "Attitude", value: "Small spark, full fireworks" },
    ],
    scannerNote:
      "Piti's report came with bonus confetti. The scanner is still cleaning up.",
    roasts: [
      "Piti ka ‘ek idea hai’ sunte hi timeline apni safety helmet pehen leti hai.",
      "Piti ke dimaag mein itne tabs khule hain ki ek tab mein music bhi chal raha hai.",
      "Piti quiet baitha ho toh samajh jao, next plot twist loading hai.",
      "Piti ka chaos organized hai—bas organization ko kisi ne bataya nahi.",
      "Piti ek chhota sa plan banata hai aur universe ko group chat mein add kar deta hai.",
    ],
    secretImage: `${imagesBase}/piti/secret.webp`,
    secretCaption:
      "Raat ke do baje lab se awaaz aayi. Piti apne do naye assistants ko chai mein biscuit dubona sikha rahi thi.",
    award: {
      title: "Certified Chaos Machine",
      description:
        "Piti ko ek idea se saat naye adventures unlock karne ki kala mein pramanit kiya jaata hai.",
    },
    verdict: {
      heading: "FINAL VERDICT 💀",
      message:
        "Piti, tera kuch nahi ho sakta—chaos ne tujhe already apna brand ambassador bana diya.",
      encore: "Please keep all surprise ideas inside the designated area.",
    },
  },
  "deepika-agrawal": {
    sections: {
      scanner: {
        kicker: "01 / PRIVATE DOSSIER: L-07",
        heading: "The Boss's Fictional Assessment",
        description:
          "A made-up entertainment report, delivered under imaginary velvet-rope protocol.",
      },
      roast: {
        kicker: "02 / CLOSED-DOOR BRIEFING",
        heading: "A Discreet Little Roast",
        description:
          "Lala, this roast is confidential. The punchline has already signed an NDA.",
      },
      secret: {
        kicker: "03 / EYES ONLY · EMERALD ROOM",
        heading: "The Boss's Secret Exhibit",
        description: "A private reveal configured only for Lala's archive.",
      },
      award: {
        kicker: "04 / EMPIRE HONOURS",
        heading: "The Private Award Presentation",
        description:
          "The room is reserved. The acceptance speech is strictly off-record.",
      },
      verdict: {
        kicker: "05 / FINAL WORD FROM THE BOSS",
        heading: "FINAL VERDICT 💀",
        description:
          "The screening ends here. The imaginary empire remains operational.",
      },
    },
    scanner: [
      { label: "Common sense", value: "Negotiating the terms" },
      { label: "Drama level", value: "98.6% — velvet ropes needed" },
      { label: "Bakchodi level", value: "Lala's private reserve" },
      { label: "Intelligence", value: "Present, billing by the hour" },
      { label: "Attitude", value: "VIP entry, no questions" },
    ],
    scannerNote:
      "Lala's scan was delivered in a sealed envelope marked ‘handle with style’. ",
    roasts: [
      "Lala ki entry aisi hoti hai jaise scene uske naam pe reserve tha.",
      "Lala ka ‘chill, sab sorted hai’ sunke checklist ne resignation de diya.",
      "Lala plans casually—bas backup plan, backup-backup plan, aur snacks saath hote hain.",
      "Lala ka confidence VIP hai; common sense ko guest list mein abhi add karna hai.",
      "Lala ek story sunati hai aur punchline ko bhi special seating milti hai.",
    ],
    secretImage: `${imagesBase}/lala/secret.webp`,
    secretCaption:
      "Lala ki secret meeting ka faisla aa gaya. Doodh double, aur sofa ab billiyon ka.",
    award: {
      title: "Underworld Business Excellence Award",
      description:
        "Lala ko har casual plan ko confidential operation jaisi presentation dene ke liye yeh khaas award.",
    },
    verdict: {
      heading: "FINAL VERDICT 💀",
      message:
        "Lala, verdict clear hai: tu scene mein nahi aati—scene tere schedule pe aata hai.",
      encore: "Case file sealed. Lala ko copy VIP courier se milegi.",
    },
  },
};
