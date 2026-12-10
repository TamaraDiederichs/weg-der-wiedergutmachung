import type { BoardSquare, ContentPack, EventCard, InfoCard } from "../types";

/* ----------------------------- LEVEL 1 — Persecution & deportation ----------------------------- */

const LEVEL_1: BoardSquare[] = [
  { id: 0, type: "start", title: "1939 — Your home", year: "Berlin" },
  {
    id: 1,
    type: "event",
    title: "The Nuremberg Laws take hold",
    year: "Everyday life",
    card: {
      title: "The yellow star",
      text: "Since September 1941 you have to wear the “Jewish star” in public. Neighbours who have known you for years look away.",
      question: "You are going to the baker. Do you wear the star visibly?",
      choices: [
        { label: "As required — wear it visibly", delta: { mut: -1, vertrauen: -1 }, note: "The humiliation is part of the system. The averted eyes of others leave their mark." },
        { label: "Hide it under your coat", delta: { mut: +2, hoffnung: +1 }, note: "A small act of self-assertion — but deadly if discovered." },
      ],
    },
  },
  {
    id: 2,
    type: "decision",
    title: "Emigration?",
    year: "1939–41",
    card: {
      title: "The last visa",
      text: "A relative in New York has obtained an affidavit. But the ship passage costs everything your family still owns — and grandmother cannot travel.",
      question: "What do you decide?",
      choices: [
        { label: "Leave — and leave grandmother behind", delta: { hoffnung: +2, vertrauen: -3, mut: +1 }, note: "More than 280,000 Jews managed to flee before 1941. Many carried the guilt of survival." },
        { label: "Stay — keep the family together", delta: { vertrauen: +2, hoffnung: -1 }, note: "In October 1941 all emigration is banned. The door closes." },
      ],
    },
  },
  {
    id: 3,
    type: "danger",
    title: "November Pogrom",
    year: "9/10 Nov 1938",
    card: {
      title: "Glass in the street",
      text: "SA squads smash your father's shop windows. Synagogues burn. The fire brigade only protects the neighbouring houses.",
      question: "What do you do that night?",
      choices: [
        { label: "Take shelter with a non-Jewish friend", delta: { vertrauen: +2, mut: +1 }, note: "“Silent helpers” existed — they risked their own lives." },
        { label: "Stay home and help your father", delta: { mut: +2, hoffnung: -2 }, note: "More than 1,400 synagogues were destroyed, 30,000 men deported to concentration camps." },
      ],
    },
  },
  {
    id: 4,
    type: "hope",
    title: "A hand reaches out",
    year: "Neighbourhood",
    card: {
      title: "Bread at the door",
      text: "For weeks Mrs Krüger from the front building has secretly left bread at your door. Not a word, just the bread.",
      question: "How do you react?",
      choices: [
        { label: "Secretly leave a thank-you note", delta: { vertrauen: +3, hoffnung: +2 }, note: "“Righteous Among the Nations” — Yad Vashem honours more than 28,000 people who helped." },
        { label: "Be suspicious — it could be a trap", delta: { vertrauen: -1, mut: +1 }, note: "Mistrust often protected lives — and poisoned every relationship at the same time." },
      ],
    },
  },
  {
    id: 5,
    type: "event",
    title: "The Wannsee Conference takes effect",
    year: "January 1942",
    card: {
      title: "Administered annihilation",
      text: "In February 1942 your father receives a letter: labour service “in the East”. He is to report at Grunewald station tomorrow.",
      question: "What do you advise him?",
      choices: [
        { label: "Go underground — ask Mrs Krüger", delta: { mut: +3, hoffnung: +1, vertrauen: +1 }, note: "About 5,000 Berlin Jews survived illegally “underground”." },
        { label: "Comply — refusal would cost everyone", delta: { vertrauen: -2, hoffnung: -2 }, note: "The bureaucracy of annihilation relied on obedience — including that of its victims." },
      ],
    },
  },
  {
    id: 6,
    type: "danger",
    title: "Raid",
    year: "Assembly point",
    card: {
      title: "Levetzowstrasse 7–8",
      text: "The former synagogue is an assembly camp. Officials call out names. You hear yours.",
      question: "You are on the list.",
      choices: [
        { label: "Pull out forged papers — they are ready", delta: { mut: +2, vertrauen: -1 }, note: "Forged “Aryan passports” saved lives — and sent others to the camps when they were noticed." },
        { label: "Report — perhaps it really is work", delta: { hoffnung: -3, vertrauen: -1, wiedergutmachung: +1 },
          reparation: { form: "Compensation pension", trigger: "You are caught and spend several years in a concentration camp." },
          note: "That hope was part of the deception. “Arbeit macht frei” stood above the gate. After 1945 a BEG compensation pension could be claimed for this." },
      ],
    },
  },
  {
    id: 7,
    type: "danger",
    title: "Air raid",
    year: "Berlin, night",
    card: {
      title: "Sirens over the back building",
      text: "At night incendiary bombs hit the tenement. You run into the air-raid shelter — everything you own stays upstairs.",
      question: "In the morning your house is gone.",
      choices: [
        { label: "Document the loss — lists, photos, witnesses", delta: { mut: +2, vertrauen: +1, wiedergutmachung: +2 },
          reparation: { form: "Restitution of property", trigger: "Your house is destroyed in a bombing raid." },
          note: "Documented claims later formed the basis for restitution under the Federal Restitution Law (BRüG)." },
        { label: "Move on, never look back", delta: { hoffnung: -2 }, note: "Without evidence, claims often stayed open for decades — or were rejected." },
      ],
    },
  },
  {
    id: 8,
    type: "action",
    title: "Stand up to the Nazis",
    card: {
      title: "A single moment",
      text: "In the street an SA man is beating an old man. Nobody says anything. You feel your hand trembling.",
      question: "What do you do?",
      choices: [
        { label: "Step in between — loudly, visibly", delta: { mut: +4, hoffnung: -1, wiedergutmachung: +3 },
          reparation: { form: "Memorials & monuments", trigger: "You stand up to the Nazis." },
          note: "Such courage is remembered today in memorials and monuments — as proof that acting was possible." },
        { label: "Look away, walk faster", delta: { vertrauen: -2, mut: -1 }, note: "Most people looked away. That majority is the history we are warned about today." },
      ],
    },
  },
  {
    id: 9,
    type: "hope",
    title: "A group of refugees",
    card: {
      title: "Six people in the cellar",
      text: "An acquaintance knocks at night: six people — two children — are to be taken across the border. The chain needs someone to hide them for one night.",
      question: "Do you take them in?",
      choices: [
        { label: "Yes — they stay one night with you", delta: { mut: +4, vertrauen: +2, wiedergutmachung: +3 },
          reparation: { form: "Memorials & monuments", trigger: "You rescue another group of refugees." },
          note: "Rescue networks such as Marie Schmolka's or the “Bricha” existed. Their traces are publicly remembered today." },
        { label: "No — you cannot save everyone", delta: { hoffnung: -2, vertrauen: -1 }, note: "Understandable. And yet: every door that stayed shut was a story that ended." },
      ],
    },
  },
  {
    id: 10,
    type: "danger",
    title: "Encounter with Nazi soldiers",
    card: {
      title: "They come in pairs",
      text: "Two SS men force their way into the flat late in the evening. It happens quickly. When you return hours later, your family is dead.",
      question: "How do you go on?",
      choices: [
        { label: "Bear witness — collect names, dates, places", delta: { mut: +3, hoffnung: -2, wiedergutmachung: +3 },
          reparation: { form: "Rehabilitation", trigger: "Your family is killed in an encounter with Nazi soldiers." },
          note: "Rehabilitation — the public recognition of injustice — came late, often only after 1990." },
        { label: "Stay silent, because the pain is too great", delta: { hoffnung: -3, vertrauen: -2 }, note: "That too is a form of remembering. But without testimony the injustice stays nameless." },
      ],
    },
  },
  { id: 11, type: "checkpoint", title: "Deportation train", year: "Arrival" },
];

/* ----------------------------- LEVEL 2 — The camp & escape ----------------------------- */

const LEVEL_2: BoardSquare[] = [
  { id: 0, type: "start", title: "The ramp — selection", year: "1943" },
  {
    id: 1,
    type: "event",
    title: "First hour",
    card: {
      title: "Left or right",
      text: "An SS doctor points with his thumb. Left — gas chamber. Right — labour. You are asked what your profession is.",
      question: "What do you say?",
      choices: [
        { label: "“Electrician” — even though it isn't true", delta: { mut: +3, hoffnung: +2 }, note: "Primo Levi survived because he was a chemist. A lie at the right moment meant life." },
        { label: "The truth: “student”", delta: { hoffnung: -3 }, note: "Children, the elderly and the sick were murdered at once. Truth had no value here." },
      ],
    },
  },
  {
    id: 2,
    type: "action",
    title: "Action card: bread",
    card: {
      title: "Half a bread ration",
      text: "In the block an older man slipped you bread — from his own ration. He is visibly weaker than yesterday.",
      question: "What do you do?",
      choices: [
        { label: "Accept — you need it", delta: { hoffnung: +2, vertrauen: -1 }, note: "“In the camp the simplest gesture was often the hardest.” — Primo Levi" },
        { label: "Share — give half back", delta: { vertrauen: +3, hoffnung: +1, mut: +1 }, note: "Solidarity was resistance. It cost strength nobody had." },
      ],
    },
  },
  {
    id: 3,
    type: "danger",
    title: "The Kapo",
    card: {
      title: "Blow or silence",
      text: "The Kapo beats a fellow prisoner for stopping. You see it.",
      question: "How do you react?",
      choices: [
        { label: "Lower your eyes, walk on", delta: { mut: -2, vertrauen: -1 }, note: "The “grey zone” (Levi) — surviving often meant not seeing." },
        { label: "Step in between them", delta: { mut: +3, hoffnung: -2 }, note: "Such acts happened — most ended fatally. And still they happened." },
      ],
    },
  },
  {
    id: 4,
    type: "hope",
    title: "A message",
    card: {
      title: "A note in the seam",
      text: "A forced labourer smuggles in a note: your sister is in a satellite camp — she is alive.",
      question: "What do you do?",
      choices: [
        { label: "Memorise the note, then eat it", delta: { hoffnung: +4, mut: +1 }, note: "Hope was fuel — and fuel was life." },
        { label: "Try to smuggle an answer back", delta: { vertrauen: +2, mut: +2, hoffnung: -1 }, note: "Secret camp correspondence existed. Every note was a risk for many." },
      ],
    },
  },
  {
    id: 5,
    type: "decision",
    title: "Sonderkommando",
    card: {
      title: "The offer",
      text: "A guard offers you work in the “Sonderkommando”: better rations, your own bunk — and you must carry the bodies out of the gas chambers.",
      question: "You have to answer immediately.",
      choices: [
        { label: "Refuse — at the price of weakness", delta: { mut: +3, vertrauen: +1, hoffnung: -2 }, note: "Those who refused usually died of exhaustion within weeks." },
        { label: "Accept — survive at any cost", delta: { hoffnung: +2, vertrauen: -3, mut: -1 }, note: "Members of the Sonderkommando wrote secret records — they are the conscience of history." },
      ],
    },
  },
  {
    id: 6,
    type: "action",
    title: "Action card: raid in the block",
    card: {
      title: "Hiding in the infirmary",
      text: "A raid rolls through the block. A nurse opens the infirmary door for you — no word, only a gesture. Anyone lying here counts as “unfit for work”. Deadly selection looms.",
      question: "Do you hide?",
      choices: [
        { label: "Slip inside — and hold out", delta: { mut: +1, vertrauen: +2, hoffnung: -1 }, hide: 1, note: "Hiding places saved lives — and cost days in which anything could happen. You skip one turn." },
        { label: "Keep working — standing out would be deadlier", delta: { mut: +1, hoffnung: -2 }, note: "Staying visible was often the only camouflage. Nobody can say what was right." },
      ],
    },
  },
  {
    id: 7,
    type: "event",
    title: "Death march",
    year: "January 1945",
    card: {
      title: "The guards grow nervous",
      text: "The Red Army is advancing. The SS drives you west through the snow. Anyone who stops is shot.",
      question: "You can barely go on.",
      choices: [
        { label: "Roll into the ditch in the forest", delta: { mut: +3, hoffnung: +2 }, note: "Thousands escaped that way. Thousands froze to death the same night." },
        { label: "Keep walking — maybe it will be over soon", delta: { hoffnung: -1, mut: -1 }, note: "About 250,000 prisoners died on the death marches." },
      ],
    },
  },
  {
    id: 8,
    type: "danger",
    title: "Injury in the camp",
    card: {
      title: "Machine without guards",
      text: "While building a tunnel you are struck by a falling beam. The injury is severe. A fellow prisoner, a trained doctor, looks at you: without immediate surgery you will not survive.",
      question: "What is lost?",
      choices: [
        { label: "A leg — you will never walk without a crutch again", delta: { mut: +2, hoffnung: -2, wiedergutmachung: +2 },
          reparation: { form: "Medical cure stay", trigger: "You are struck and tragically lose a leg." },
          note: "After 1953 physical damage entitled survivors to medical treatment and cure stays under the BEG." },
        { label: "An arm — you lose the hand that wrote", delta: { mut: +2, hoffnung: -2, wiedergutmachung: +2 },
          reparation: { form: "Medical cure stay", trigger: "You are struck and tragically lose an arm." },
          note: "“Reparation” could not replace an arm. A cure stay remained relief, not healing." },
        { label: "A hand — you survive, impaired", delta: { mut: +1, hoffnung: -1, wiedergutmachung: +2 },
          reparation: { form: "Medical cure stay", trigger: "You are struck and tragically lose a hand." },
          note: "More than 100,000 survivors received medical treatment in West Germany — against long applications and official mistrust." },
      ],
    },
  },
  {
    id: 9,
    type: "danger",
    title: "Fire in the block",
    card: {
      title: "Smoke in the barrack",
      text: "A stove explodes. Black clouds fill the room. You breathe in before you find a cloth. For weeks you cough blood.",
      question: "What do you do?",
      choices: [
        { label: "Ask the infirmary for help breathing", delta: { hoffnung: -1, wiedergutmachung: +2 },
          reparation: { form: "Medical cure stay", trigger: "You suffered smoke poisoning." },
          note: "Lung damage was a common late effect — and grounds for recognised cure stays after 1953." },
        { label: "Conceal it — weakness costs your life", delta: { mut: +2, hoffnung: -2 }, note: "Anyone who stood out was selected. Silence often meant survival — and lasting damage." },
      ],
    },
  },
  { id: 10, type: "checkpoint", title: "Liberated", year: "1945" },
];

/* ----------------------------- LEVEL 3 — Afterwards: “Reparation” ----------------------------- */

const LEVEL_3: BoardSquare[] = [
  { id: 0, type: "start", title: "DP camp", year: "1945" },
  {
    id: 1,
    type: "event",
    title: "Where to?",
    card: {
      title: "An address from the past",
      text: "On a Red Cross list you find a cousin's name — in Brooklyn. Your flat in Berlin is occupied by a family calling itself “innocent”.",
      question: "Where do you start again?",
      choices: [
        { label: "Emigrate — never Germany again", delta: { hoffnung: +2, vertrauen: +1, wiedergutmachung: +1 }, note: "Around 250,000 Jewish DPs left Europe, many via the Bricha routes to Palestine and the USA." },
        { label: "Back to Berlin — reclaim the flat", delta: { mut: +3, vertrauen: -2, wiedergutmachung: +2 }, note: "Restitution proceedings dragged on for decades. “Innocent purchasers” were often favoured." },
      ],
    },
  },
  {
    id: 2,
    type: "decision",
    title: "Denazification",
    year: "1946",
    card: {
      title: "The whitewash certificate",
      text: "Your former teacher — a convinced Nazi — asks you for a certificate stating that he was “always decent”. People call it a Persilschein, a whitewash certificate.",
      question: "Do you sign?",
      choices: [
        { label: "Refuse — and name him before the tribunal", delta: { mut: +3, vertrauen: -1, wiedergutmachung: +3 }, note: "Denazification was half-hearted. Over 90% were cleared as mere “followers”." },
        { label: "Sign — you would rather have peace", delta: { vertrauen: -3, hoffnung: -2 }, setback: 99, note: "Convenient silence was part of the “second guilt” (Giordano). You go back to the start of this level." },
      ],
    },
  },
  {
    id: 3,
    type: "event",
    title: "Luxembourg Agreement",
    year: "1952",
    card: {
      title: "“Reparation”?",
      text: "West Germany commits to payments to Israel and to survivors. Adenauer pushes it through against the majority of his own population. The German word “Wiedergutmachung” — making good again — hurts, as if anything could be made good.",
      question: "Do you file a claim?",
      choices: [
        { label: "File a claim — for what is rightfully yours", delta: { mut: +2, wiedergutmachung: +3 }, note: "Applications were degrading: medical reports, proof of persecution, deadlines." },
        { label: "Refuse — no money makes it good again", delta: { mut: +1, vertrauen: -1, wiedergutmachung: +1 }, note: "Many survivors experienced acceptance as a second humiliation. Both paths are legitimate." },
      ],
    },
  },
  {
    id: 4,
    type: "danger",
    title: "Antisemitic graffiti",
    year: "1959",
    card: {
      title: "Swastika on the synagogue",
      text: "Cologne, Christmas 1959: a new wave of antisemitic graffiti sweeps West Germany. The police call it “boyish pranks”.",
      question: "How do you react?",
      choices: [
        { label: "Speak publicly — to a newspaper", delta: { mut: +3, wiedergutmachung: +2, hoffnung: -1 }, note: "The “graffiti wave” forced West Germany to speak systematically about the Nazi past for the first time." },
        { label: "Stay silent — attention is dangerous", delta: { vertrauen: -2, mut: -2 }, setback: 2, note: "Withdrawal was understandable — but silence kept the perpetrators in office. A setback." },
      ],
    },
  },
  {
    id: 5,
    type: "event",
    title: "Auschwitz trial",
    year: "1963–65",
    card: {
      title: "Testifying in Frankfurt",
      text: "Fritz Bauer forced the indictment through. You are summoned as a witness — facing the men who tortured you. Defence lawyers will tear you apart.",
      question: "Do you testify?",
      choices: [
        { label: "Testify — even if it tears everything open", delta: { mut: +4, wiedergutmachung: +4, hoffnung: -2 }, note: "211 survivors testified. Their voices are the foundation of remembrance." },
        { label: "Decline — you have given enough", delta: { vertrauen: +1, wiedergutmachung: 0 }, note: "Nobody has the right to demand this of survivors. No reproach." },
      ],
    },
  },
  {
    id: 6,
    type: "hope",
    title: "A school class visits",
    year: "1985",
    card: {
      title: "The grandchildren listen",
      text: "A tenth-grade class comes to your home. They have questions their grandparents never asked.",
      question: "What do you give them?",
      choices: [
        { label: "Your story — with names, unabridged", delta: { hoffnung: +3, vertrauen: +2, wiedergutmachung: +4 }, note: "“Education after Auschwitz” (Adorno) lives on such encounters." },
        { label: "A smoothed version — they should be able to sleep", delta: { hoffnung: +1, wiedergutmachung: +1 }, note: "Understandable — and yet: truth is the condition of remembrance." },
      ],
    },
  },
  {
    id: 7,
    type: "decision",
    title: "A closing line?",
    year: "Today",
    card: {
      title: "The survey",
      text: "A majority wants to “finally draw a line” under the Nazi past. A journalist asks for your opinion.",
      question: "What do you answer?",
      choices: [
        { label: "“There is no closing line.”", delta: { mut: +3, wiedergutmachung: +3 }, note: "Reparation is not an act but a duration. It does not end with the death of the witnesses." },
        { label: "“Maybe they are right.”", delta: { vertrauen: -3, hoffnung: -2 }, setback: 99, note: "This is where repetition begins. You go back to the start of Level 3." },
      ],
    },
  },
  { id: 8, type: "end", title: "Remembrance — today", year: "?" },
];

/* ----------------------------- Action card pool (filler) ----------------------------- */

const ACTIONS_LEVEL_1: EventCard[] = [
  {
    title: "Ration cards",
    text: "In the street an unknown woman drops her ration cards. She sees you.",
    question: "How do you react?",
    choices: [
      { label: "Quietly give them back", delta: { vertrauen: +2, mut: +1 }, note: "Small gestures of humanity kept trust alive." },
      { label: "Keep them — you need them too", delta: { hoffnung: +1, vertrauen: -1 }, note: "Hunger decides differently than conscience." },
    ],
  },
  {
    title: "Hidden letters",
    text: "You find old family letters. They could expose you as Jewish — or one day become memory.",
    question: "Burn them or hide them?",
    choices: [
      { label: "Hide them in the attic", delta: { mut: +2, wiedergutmachung: +1 }, note: "Many letters later became the basis of archives and testimonies." },
      { label: "Burn them — better safe", delta: { mut: +1, hoffnung: -1 }, note: "Caution saved lives — and erased traces of history." },
    ],
  },
  {
    title: "Radio London",
    text: "Late at night a neighbour listens to the BBC. You hear it through the wall.",
    question: "What do you do?",
    choices: [
      { label: "Listen along — information is hope", delta: { hoffnung: +2, mut: +1 }, note: "Listening to enemy broadcasts was forbidden and could be punished by death." },
      { label: "Go to sleep — too risky", delta: { vertrauen: -1 }, note: "Silence was often the only safety." },
    ],
  },
  {
    title: "A child in danger",
    text: "A frightened child wanders in the back courtyard. Nobody cares.",
    question: "What do you do?",
    choices: [
      { label: "Take the child inside", delta: { mut: +3, vertrauen: +2, wiedergutmachung: +2 }, note: "Thousands of children were hidden by strangers — some survived." },
      { label: "Walk on", delta: { hoffnung: -2 }, note: "Those who looked away protected themselves — and left the child to its fate." },
    ],
  },
];

const ACTIONS_LEVEL_2: EventCard[] = [
  {
    title: "Steal a tool",
    text: "A guard leaves a hammer lying around. With tools, much could be traded.",
    question: "Do you take it?",
    choices: [
      { label: "Pocket it secretly", delta: { mut: +2, hoffnung: +1 }, note: "Sabotage and barter were quiet forms of resistance." },
      { label: "Leave it", delta: { vertrauen: +1 }, note: "Caution was often the only virtue that survived." },
    ],
  },
  {
    title: "Prayer in the block",
    text: "A fellow prisoner asks whether you will join a secret prayer. Discovery would punish everyone.",
    question: "Do you join?",
    choices: [
      { label: "Pray together", delta: { vertrauen: +3, hoffnung: +2 }, note: "Religious practice in the camp was an act of self-assertion." },
      { label: "Decline — too risky", delta: { mut: +1, hoffnung: -1 }, note: "Nobody can condemn those who kept silent in order to survive." },
    ],
  },
  {
    title: "Humming a song",
    text: "In the quarry someone quietly hums a song from home.",
    question: "Do you join in?",
    choices: [
      { label: "Hum along quietly", delta: { hoffnung: +2, vertrauen: +1 }, note: "Music was memory of a before — and of a possible after." },
      { label: "Stay silent", delta: { mut: +1 }, note: "Silence too was a way of protecting yourself." },
    ],
  },
  {
    title: "Swapping shoes",
    text: "Your wooden clogs rub you bloody. A weaker prisoner has ones that fit — he will hardly need them much longer.",
    question: "Do you swap them secretly?",
    choices: [
      { label: "Swap — survival counts", delta: { hoffnung: +1, vertrauen: -2 }, note: "The “grey zone” (Primo Levi): surviving often meant taking from someone else." },
      { label: "Leave them — he needs them too", delta: { vertrauen: +3, mut: +1 }, note: "Solidarity was resistance — and cost your own strength." },
    ],
  },
];

const ACTIONS_LEVEL_3: EventCard[] = [
  {
    title: "Letter to the authorities",
    text: "Your compensation file has been dormant for years. One more letter — or give up?",
    question: "What do you do?",
    choices: [
      { label: "Write another letter", delta: { mut: +2, wiedergutmachung: +2 }, note: "BEG proceedings often dragged on for decades. Persistence was a precondition." },
      { label: "Give up — the humiliation is enough", delta: { vertrauen: -2 }, note: "Many survivors experienced the application process as a second humiliation." },
    ],
  },
  {
    title: "Stolperstein",
    text: "An initiative wants to lay a Stolperstein (stumbling stone) for your murdered sister.",
    question: "Do you agree?",
    choices: [
      { label: "Yes — a name in the pavement", delta: { hoffnung: +2, wiedergutmachung: +3 }, note: "More than 100,000 Stolpersteine across Europe make the murdered visible in everyday life." },
      { label: "No — some families refuse them", delta: { vertrauen: +1 }, note: "Silence too can be a form of dignity." },
    ],
  },
  {
    title: "Interview",
    text: "A university asks for a video interview for the Shoah Foundation archive.",
    question: "Do you let yourself be filmed?",
    choices: [
      { label: "Yes — speak for the dead", delta: { mut: +3, wiedergutmachung: +3 }, note: "More than 55,000 survivor interviews form the foundation of remembrance today." },
      { label: "No — the words are missing", delta: { vertrauen: +1 }, note: "Silence is testimony too. Nobody is entitled to a survivor's words." },
    ],
  },
  {
    title: "A minute of silence",
    text: "At your workplace a minute of silence is held for 27 January for the first time.",
    question: "What do you do?",
    choices: [
      { label: "Stand up and speak", delta: { mut: +2, hoffnung: +1, wiedergutmachung: +2 }, note: "27 January has been a national day of remembrance since 1996. Speaking is the precondition of remembering." },
      { label: "Stand in silence", delta: { vertrauen: +1, wiedergutmachung: +1 }, note: "Shared silence can carry remembrance too." },
    ],
  },
];

/* ----------------------------- Info cards (pause fields) ----------------------------- */

const INFO_CARDS_LEVEL_1: InfoCard[] = [
  {
    title: "The word itself",
    text: "Many survivors find the term reparation inadequate because what happened can neither be undone nor truly balanced.",
    source: "Witness, born in the 1920s",
  },
  {
    title: "Federal Compensation Law",
    text: "In 1953 West Germany passes the Federal Compensation Law (BEG). It regulates payments to those persecuted by the Nazi regime — applications are lengthy and often degrading.",
  },
  {
    title: "Luxembourg Agreement",
    text: "In September 1952 West Germany signs an agreement with Israel: 3 billion DM in reparations. At the time, a majority of Germans rejects it.",
  },
  {
    title: "The silence of the neighbourhood",
    text: "More than 1,400 synagogues burned in the 1938 pogrom — many neighbours watched, helped extinguish nearby fires, or kept silent. Silence was part of the system.",
  },
  {
    title: "An attempt",
    text: "Reparation can only be understood as an attempt to respond to what happened. True redress remains impossible.",
    source: "Witness, born in the 1930s",
  },
];

const INFO_CARDS_LEVEL_2: InfoCard[] = [
  {
    title: "No money in the world",
    text: "Payments cannot balance out what was suffered. Compensation can therefore feel as though a price is being placed on the loss of one's own family.",
    source: "Witness, born in the 1930s",
  },
  {
    title: "Cure stays under the BEG",
    text: "Physical damage — lost limbs, lung disease — entitled survivors from 1953 on to medical treatment and cure stays. Relief, not healing.",
  },
  {
    title: "Forced labour",
    text: "Only in 2000 — more than 55 years after the war — is the foundation “Remembrance, Responsibility and Future” (EVZ) created to compensate former forced labourers.",
  },
  {
    title: "Sonderkommando records",
    text: "Members of the Sonderkommando buried secret notes in Auschwitz. Today they are central testimony — and a warning against every form of forgetting.",
  },
  {
    title: "Only the dead can forgive",
    text: "Forgiveness is not possible here. No one can forgive on behalf of those who were murdered.",
    source: "Witness, born in the 1940s",
  },
];

const INFO_CARDS_LEVEL_3: InfoCard[] = [
  {
    title: "Euphemism",
    text: "The term reparation can feel like a euphemism because the injustice and the losses cannot be undone.",
    source: "Witness, born in the 1930s",
  },
  {
    title: "Rehabilitation",
    text: "In 1998 the Bundestag passes the law annulling Nazi verdicts. For many victims, rehabilitation comes too late.",
  },
  {
    title: "Stolpersteine",
    text: "Since 1996 the artist Gunter Demnig has laid “Stolpersteine” — more than 100,000 brass memorial stones in front of the last homes of the murdered.",
  },
  {
    title: "EVZ Foundation",
    text: "At the turn of the millennium German industry raises 5.2 billion DM. Symbolic recognition — historically late, financially insufficient.",
  },
  {
    title: "No closing line",
    text: "“Education after Auschwitz” (Adorno, 1966) remains a task. A culture of remembrance is not a result but a lasting practice. Forgetting is repetition.",
  },
];

export const CONTENT_EN: ContentPack = {
  levels: [
    {
      id: 1,
      title: "Level 1 — Persecution",
      subtitle: "You are 17 years old. Berlin. Your life narrows step by step.",
      period: "1939 – 1942",
      intro:
        "In the first level you experience how civil rights are extinguished. Every decision — stay or flee, keep silent or speak — changes your chances.",
      squares: LEVEL_1,
      actions: ACTIONS_LEVEL_1,
      infos: INFO_CARDS_LEVEL_1,
    },
    {
      id: 2,
      title: "Level 2 — The camp",
      subtitle: "Extermination camp. Surviving means having to do the wrong thing every day.",
      period: "1943 – 1945",
      intro:
        "Action cards create small margins — and cost others something. Primo Levi called it the “grey zone”: nobody stays clean.",
      squares: LEVEL_2,
      actions: ACTIONS_LEVEL_2,
      infos: INFO_CARDS_LEVEL_2,
    },
    {
      id: 3,
      title: "Level 3 — “Reparation”",
      subtitle: "Liberated. But inside, the war does not end. Wrong decisions throw you back.",
      period: "1945 – today",
      intro:
        "Careful: in this level decisions can throw you back to the beginning. That is deliberate — “reparation” is not a linear process.",
      squares: LEVEL_3,
      actions: ACTIONS_LEVEL_3,
      infos: INFO_CARDS_LEVEL_3,
    },
  ],
  outroQuotes: [
    {
      text: "Payments cannot balance out what was suffered. Compensation can therefore feel as though a price is being placed on the loss of one's own family.",
      source: "Witness, born in the 1930s",
    },
    {
      text: "The term reparation can feel like a euphemism because the injustice and the losses cannot be undone.",
      source: "Witness, born in the 1930s",
    },
    {
      text: "Reparation can only be understood as an attempt to respond to what happened. True redress remains impossible.",
      source: "Witness, born in the 1930s",
    },
    {
      text: "Many survivors find the term reparation inadequate because what happened can neither be undone nor truly balanced.",
      source: "Witness, born in the 1920s",
    },
    {
      text: "Forgiveness is not possible here. No one can forgive on behalf of those who were murdered. The statements are freely retold based on witness interviews from the project ‘Die Wirkung der Wiedergutmachung’ (Touro University Berlin).",
      source: "Witness, born in the 1940s",
    },
  ],
};
