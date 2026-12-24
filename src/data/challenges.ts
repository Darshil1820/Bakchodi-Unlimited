type Challenge = {
  title: string;
  questions: [string, string, string][];
  results: [string, string];
  challenge: string;
  choices: [string, string][];
  savage: string[];
  nuclear: string[];
  friendship: string;
};

export const challenges: Record<string, Challenge> = {
  "pradeep-bula": {
    title: "Paru, apna rajya bacha!",
    questions: [
      [
        "Subah 7 baje hamla! Pehla hukum?",
        "Pul utha do.",
        "Unko bolo 11 baje aayein.",
      ],
      [
        "Qile ki deewar mein chhed hai. Kya karein?",
        "Mistri bulao.",
        "Ticket khidki khol do.",
      ],
      [
        "Dushman ka jasoos pakda gaya. Ab?",
        "Naksha le lo.",
        "Poochho, udhar meri kya image hai?",
      ],
      [
        "Khazaane mein bas 50 rupaye bache. Kahan lagayein?",
        "Pehredaaron ki chai pe.",
        "Meri photo wale sikke banwao.",
      ],
      [
        "Dushman ne safed jhanda dikhaya. Jawaab?",
        "Sandhi pe sign karwao.",
        "Pehle unki haar ki story daalo. Unhe tag bhi karo.",
      ],
    ],
    results: [
      "Paru, Qile Ki Rakhwali Tere Hawale",
      "Maharaj Paru, Protocol Gaya Tel Lene",
    ],
    challenge:
      "Qila bach gaya! Par tere secret spa mein ek batakh tera taaj pehen ke baithi hai. Darbaar live hai. Kya karega?",
    choices: [
      [
        "Taaj ke badle bread de.",
        "Sauda pakka. Ab har subah 40 batakhein tajposhi ke liye line mein hain.",
      ],
      [
        "Bol, 'Ye meri deputy hai.'",
        "Usne ek baar quack kiya. Darbaar ki pehli meeting time pe khatam hui.",
      ],
      [
        "Khud bhi tub mein baith ja.",
        "Praja ko laga shahi baithak hai. Ab har mantri towel leke aaya hai.",
      ],
    ],
    savage: [
      "Paru ke 'bas paanch minute' mein dushman tent laga ke dhaniya uga chuka hai.",
      "Paru ne emergency meeting bulayi. Mudda tha ki taaj ke saath moochhein theek toh nahi?",
      "Tere qile mein entry aasaan hai. Group photo se nikalna mushkil.",
    ],
    nuclear: [
      "Paru, tere raaj mein sabse zyada zameen tere 'mujhe thoda space chahiye' ne gheri hai.",
      "Dushman tera 8 minute ka voice note sunke laut gaya. Usko laga ye toh sirf intro hai.",
      "Batakh ko 98% vote mile. Baaki 2% tere dono accounts the, Paru.",
    ],
    friendship:
      "Paru, main ek hi baat das baar suna doon, tu phir bhi poochta hai, 'Phir kya hua?' Bas isi liye har kahaani sabse pehle tujhe sunaani hoti hai.",
  },
  "bhavesh-joshi": {
    title: "Bhadve, Kalesh Ki Jaanch Se Bach!",
    questions: [
      [
        "Group mein 87 unread messages. Kya karega?",
        "Last wala padh ke so jaaunga",
        "Pehle batao, shuru kisne kiya?",
      ],
      [
        "Dono teams bol rahi hain cheating hui. Tu kiski side pe hai?",
        "Main toh chai lene aaya tha",
        "Toss karo, pehle kaun ladega?",
      ],
      [
        "Kisi ne tera naam le liya. Ab?",
        "Bhavesh naam ke do log hain yahan",
        "Bhadve bola tha ya Bhavesh? Clip bhej.",
      ],
      [
        "Admin ko gawah chahiye. Kya dekha tune?",
        "Bhai, dhoop aankhon mein thi",
        "Ruk, slow motion mein dikhata hoon",
      ],
      [
        "Gate khula hai. Nikal le?",
        "Haan, chappal haath mein hai",
        "Ek minute, meri baat toh suno",
      ],
    ],
    results: [
      "Bhavesh faraar, group abhi bhi typing...",
      "Bhadve, ab jaanch teri ho rahi hai",
    ],
    challenge:
      "Gate pe cricket umpire ne rok liya. Teri jeb se uska aadha khaya hua samosa nikla. Bachne ke liye kya karega?",
    choices: [
      [
        "Sir, daant ke nishaan match kara lo",
        "Not out! Umpire ko yaad aaya, pehli bite usne hi li thi.",
      ],
      [
        "Sir, jeb boundary ke bahar thi",
        "Chhakka! Samosa wapas de aur chhe aur leke aa.",
      ],
      [
        "Bacha hua aadha kha le",
        "Saboot gayab. Par mic on tha, Bhadve. Crunch pe out!",
      ],
    ],
    savage: [
      "Bhavesh ka 'mujhe kya' hamesha 'phir usne kya bola?' pe khatam hota hai.",
      "Bhadve, tu kalesh se nikalte waqt bhi score poochta hai.",
      "Teri jeb mein chillar dhoondi thi, aloo nikla.",
    ],
    nuclear: [
      "Bhadve, tune dono parties ko alag se bola 'main tere saath hoon'. Dono ne same screenshot bhej diya.",
      "Bhavesh ne bola 'baat yahin khatam'. Phir uske voice note ka part 4 aaya.",
      "Umpire ne ungli uthayi toh tune uspe lagi chutney bhi chaat li.",
    ],
    friendship:
      "Bhavesh, sabke saamne Bhadve bolte hain. Par din kharaab ho toh pehla call tujhe hi karte hain. Tu pehle poori baat sunta hai, phir hansa deta hai.",
  },
  "mahendra-choudhary": {
    title: "Kaluram vs HR",
    questions: [
      [
        "Kaluram ji, apne baare mein kuch bataiye.",
        "Team sambhalta hoon. Chai bhi bana leta hoon.",
        "Pehle batao, group chat kisne leak ki?",
      ],
      [
        "Leadership ka koi example?",
        "Goa trip pe sabko time pe train mein bithaya.",
        "Goa ka group banaya. Ab 6 saal se admin hoon.",
      ],
      [
        "Pressure mein kaise kaam karte hain?",
        "Pehle sabse urgent kaam niptaata hoon.",
        "Cooker ki teesri seeti tak mail bhej deta hoon.",
      ],
      [
        "Expected salary?",
        "Aapka budget kya hai?",
        "Itni ki papa khud bolein, 'Beta, treat meri.'",
      ],
      [
        "2050 mein khud ko kahaan dekhte hain?",
        "CEO ke pad se retire hoke puppy ke saath park mein.",
        "Retired CEO. Meri kursi pe puppy, main uski godi mein.",
      ],
    ],
    results: ["Offer pakka, Kaluram ji!", "HR ne resign kiya, kursi teri!"],
    challenge:
      "2050. Tu retired CEO hai. Puppy board ki pehli meeting mein teen directors hain aur biscuit sirf ek hai. Faisla tera.",
    choices: [
      [
        "Teen tukde kar",
        "Sabko barabar mila. Ab teeno ko doosra biscuit chahiye.",
      ],
      [
        "Biscuit ka auction kar",
        "Bruno ne do chappalon ki boli lagayi. Dono teri niklin.",
      ],
      [
        "Biscuit jeb mein rakh",
        "Board ne tujhe gher liya. Retirement khatam, walk shuru.",
      ],
    ],
    savage: [
      "Kaluram ka 'quick call' hai. Chai ke saath lunch bhi le aa.",
      "Bhai, tu toh chai wale se bhi poochta hai, 'Ispe GST invoice milega?'",
      "Teri tie seedhi hai. Bas jawaab thode tedhe hain.",
    ],
    nuclear: [
      "Kaluram, tere CV mein 'Excel expert' dekh ke SUM bhi bola, 'Mujhe kyun ghaseet raha hai?'",
      "Teri farewell pe sab roye. Phir tune bola, 'Bas 42 slides aur.'",
      "Puppy ne pehle din teri saari meetings cancel kar di. Staff ne usi din uska statue lagwa diya.",
    ],
    friendship:
      "Kaluram, tu 'sab theek hai' sunke bhi ruk jaata hai aur poochta hai, 'Sach bata, kya hua?' Bas bhai, 2050 mein bhi aise hi saath baithna hai. Chai meri.",
  },
  abhishek: {
    title: "Agent 004, classified files unlock karo",
    questions: [
      [
        "Abhishek, HQ se call aaya. Pehla sawaal?",
        "Code word kya hai?",
        "Bhai, paid hai na?",
      ],
      [
        "Bhes badalna hai. Kya pehnega?",
        "Cap aur chashma",
        "Apni hi photo wali T-shirt",
      ],
      [
        "Koi peecha kar raha hai. Ab?",
        "Agli gali mein mud",
        "Pooch, 'Bhai, lift chahiye?'",
      ],
      [
        "Chai ki tapri pe informant ko kaise pehchanega?",
        "Uske haath mein laal file hogi",
        "Jo bill bharega, wahi apna hai",
      ],
      [
        "HQ ko location kaise bhejega?",
        "Private chat mein pin",
        "Story pe daal, Guess where?",
      ],
    ],
    results: ["004, khamoshi ka khiladi", "004, undercover influencer"],
    challenge:
      "Agent Meow so raha hai. Files unlock karne ke liye uska panja chahiye. Kya karega?",
    choices: [
      [
        "Scanner god mein rakh",
        "Files unlocked. Boss ki neend bachi. Ab teri taang sunn hai.",
      ],
      [
        "Treat ka packet khol",
        "Files unlocked. Chaar aur agents aa gaye. Sabka dinner tere paise se.",
      ],
      [
        "Khud bhi so ja",
        "Boss ne files khol di hain. Tere kharraaton ko naya siren bana diya.",
      ],
    ],
    savage: [
      "004, tu sunglasses utaar de. Basement mein raat ho gayi.",
      "Tera code word itna lamba tha ki informant ne beech mein chai chadha di.",
      "Tu deewar se chipka tha, bhai. Darwaza doosri taraf tha.",
    ],
    nuclear: [
      "Teri sabse badi mystery aaj bhi wahi hai. Ghar pe hoke 'bas pahunch gaya' kaise?",
      "Tujhe secret rakhne ko bola tha. Tune group mein poll daal diya ki kisko kisko pata hai.",
      "Agent Meow ne pehle din tujhe replace kar diya. Interview mein bas table se pen giraya tha.",
    ],
    friendship:
      "Abhishek, tere saath tapri pe baithe baithe kab do ghante nikal jaate hain, pata hi nahi chalta. Aise hi buddhe hona hai, bhai. Agli chai meri.",
  },
  "khushi-jain": {
    title: "Bhabi ka Palace Audition • Drama Queen",
    questions: [
      [
        "Gate pe guard bola, 'Khushi kaun?'",
        "ID dikha deti hoon.",
        "Kal se tum kis ke liye kaam karoge, socha hai?",
      ],
      [
        "Darbaar mein entry kaise logi?",
        "Sabko namaste karke.",
        "Pehle dupatta aayega, phir main.",
      ],
      [
        "Judge ne tumhe 'didi' bula diya.",
        "Khushi bula lo.",
        "Mahal waalo, sab mere saath bolo. BHA-BI.",
      ],
      [
        "Scene mein ek aansu chahiye. Kaise laogi?",
        "Thoda pyaaz milega?",
        "Woh group photo dikhao jisme mujhe crop kiya tha.",
      ],
      [
        "Director ne 'cut' bola. Ab?",
        "Take theek tha?",
        "Meri taraf se abhi interval bhi nahi hua.",
      ],
    ],
    results: ["Bhabi, expressions ki rani", "Bhabi, asli Drama Queen"],
    challenge:
      "Secret pani puri break pe pakdi gayi! Ek puri bachi hai aur saamne judge khada hai. Saboot kaise mitaogi?",
    choices: [
      [
        "Judge ko khila do",
        "Gawaah bhi ab shaamil hai. Case khatam, ek plate aur.",
      ],
      [
        "Khud kha lo",
        "Judge ne safai maangi. Bhabi ne muh bhar ke bola, 'Mmmph.' Daleel manzoor.",
      ],
      [
        "Taaj ke neeche chhupa do",
        "Imli ka paani tapka. Mahal ne pehli baar khatti meethi baarish dekhi.",
      ],
    ],
    savage: [
      "Bhabi ka 'kuch nahi' sunte hi hum phone charge pe laga dete hain.",
      "Khushi, tu aankh ghumati hai toh cameraman bhi saath mein ghoomta hai.",
      "Bhabi ki plate mein sirf chhe puriyan aati hain. Baaki sabki plate se aati hain.",
    ],
    nuclear: [
      "Bhabi ne group chhoda. Phir mujhe call karke poocha, 'Kis kis ne roka?'",
      "Khushi ka silent treatment 12 second chala. Phir samjhana tha ki woh chup kyun hai.",
      "Bhabi boli, 'Mujhe spotlight nahi chahiye.' Phir do kadam left gayi kyunki wahaan light achhi thi.",
    ],
    friendship:
      "Khushi, sabke beech jab main chup ho jaata hoon, tera 'tu theek hai na?' bahut maayne rakhta hai. Last puri hamesha teri, Bhabi.",
  },
  "piti-jain": {
    title: "Piti, lab tere control mein hai?",
    questions: [
      [
        "Experiment mein ek boond daalni hai. Kitni daalegi?",
        "Dropper se ek.",
        "Ek meri taraf se bhi.",
      ],
      [
        "Beaker se jhaag nikal raha hai. Ab?",
        "Heat band karungi.",
        "Upar dil banaungi.",
      ],
      [
        "Machine ne teri awaaz copy kar li. Kya bulwayegi?",
        "Testing, ek do teen.",
        "Mummy, main padh rahi hoon.",
      ],
      [
        "Sample ne aankh maari. Kya karegi?",
        "Video proof rakhungi.",
        "Pehle iska surname pata karungi.",
      ],
      [
        "Result har baar alag aa raha hai. Report mein kya likhegi?",
        "Dobara test karna hai.",
        "Sample ka mood badalta rehta hai.",
      ],
    ],
    results: ["Dr. Piti, Sab Control Mein", "Dr. Piti, Tu Hi Experiment Hai"],
    challenge:
      "Secret lab mein tere dono purple assistants chai pee rahe hain. Unki file pe likha hai ‘Subject 01 — Piti’. Agla page kholegi?",
    choices: [
      [
        "Haan, file chheen lungi.",
        "Agli line thi ‘Ab ye file chheen legi.’ Dono ne chai ke cup takraye.",
      ],
      [
        "Pehle apni chai maangungi.",
        "Ek ne teesra cup nikala. Doosre ne likha ‘Subject ko abhi bhi lagta hai ye boss hai.’",
      ],
      [
        "Chupchaap bahar nikal jaungi.",
        "Dono tere peeche bhaage. ‘Piti ruk, conclusion kaise likhte hain?’",
      ],
    ],
    savage: [
      "Piti ka ‘bas dekh rahi hoon’ sunte hi lab wale backup le lete hain.",
      "Piti, tune microscope se bhi poochha ‘Thoda aur zoom nahi hoga?’",
      "Teri lab mein sabse zyada pressure uss bande pe hai jisne bola tha ‘Mujhe bhi dikha.’",
    ],
    nuclear: [
      "Piti ko lab se paanch minute bahar bheja. Pehli baar experiment repeat kiya toh wahi result aaya.",
      "Teri research ka ek hi sawaal hai, Piti. ‘Kisne bola tha mujhe ye karne ko?’",
      "Dono purple assistants ki pehli salary aayi. Unhone tere liye doosri lab khareed li. Door.",
    ],
    friendship:
      "Piti, tere saath ek normal chai break bhi adventure ban jaata hai. Life mein thoda chaos zaroori hai, aur tu bhi.",
  },
  "deepika-agrawal": {
    title: "Underworld Empire ka boss kaun? Prove kar, Lala!",
    questions: [
      [
        "Opening shot. Teri entry kaise hogi?",
        "Chupchaap aake boss ki kursi pe baithungi",
        "Pehle pankha chalao, baal udne chahiye",
      ],
      [
        "Rival bola, 'Deepika, deal pakki?'",
        "Pehle poori file padhungi",
        "Deepika ghar pe hai. Yahan Lala bol.",
      ],
      [
        "Gang mein kisi ne raaz leak kiya. Ab?",
        "Sabko alag kahaani suna ke dekhungi",
        "Mummy ko bataungi. Naam khud aa jayega.",
      ],
      [
        "Teri secret meeting mein sab so gaye. Kya karegi?",
        "Faisla likh ke nikal lungi",
        "Sabke kharraaton se theme song banaungi",
      ],
      [
        "Climax mein villain tera dialogue bol gaya!",
        "Ek eyebrow uthaungi. Scene mera.",
        "Cut! Isko toh kal hi maine likh ke diya tha!",
      ],
    ],
    results: ["Lala, khamosh don", "Lala, poori picture teri"],
    challenge:
      "Last scene. Parda utha. Empire ke secret board mein teen kittens hain. Teeno teri kursi pe so rahe hain. Bina jagaye gaddi leke dikha.",
    choices: [
      [
        "Kursi samet teeno ko god mein le loon",
        "Gaddi mil gayi. Ab 4 ghante tak pair hilaana mana hai.",
      ],
      [
        "Khaali carton paas mein rakh doon",
        "Neend mein hi teeno shift ho gaye. Lala, tu hi asli boss hai.",
      ],
      [
        "Zameen pe baith ke wahin se raaj karoon",
        "Board ne neend mein hi manzoori de di. Pehli baar apne level ki boss mili.",
      ],
    ],
    savage: [
      "Lala ki entry itni slow motion mein thi ki interval pe doosra pair andar aaya.",
      "Tera secret adda Google Maps pe hai. Review bhi tera hai.",
      "Lala ne bola 'mere peeche aao'. Sab uske dupatte mein ulajh gaye.",
    ],
    nuclear: [
      "Deepika, tere naam se poora sheher kaanpta hai. Phone vibration pe hai aur tu 19 baar call karti hai.",
      "Lala ki gang mein ek hi banda wafadaar nikla. Usko group leave karna nahi aata.",
      "Poster pe tera naam sabse bada tha. Best Actor phir bhi carton le gaya.",
    ],
    friendship:
      "Deepika, tere saath toh film shuru hone se pehle hi maza aa jaata hai. Lala, apni dosti ka favourite part hai woh hasi jo sirf ek doosre ko dekh ke chhoot jaati hai.",
  },
};
