import type { BoardSquare, ContentPack, EventCard, InfoCard } from "../types";

/* ----------------------------- LEVEL 1 — Verfolgung & Deportation ----------------------------- */

const LEVEL_1: BoardSquare[] = [
  { id: 0, type: "start", title: "1939 — Dein Zuhause", year: "Berlin" },
  {
    id: 1,
    type: "event",
    title: "Nürnberger Gesetze wirken",
    year: "Alltag",
    card: {
      title: "Der gelbe Stern",
      text: "Seit September 1941 musst du in der Öffentlichkeit den „Judenstern“ tragen. Nachbarn, die dich seit Jahren kennen, schauen weg.",
      question: "Du gehst zum Bäcker. Trägst du den Stern sichtbar?",
      choices: [
        { label: "Wie vorgeschrieben — sichtbar tragen", delta: { mut: -1, vertrauen: -1 }, note: "Die Erniedrigung ist Teil des Systems. Wegsehen der anderen prägt sich ein." },
        { label: "Unter dem Mantel verstecken", delta: { mut: +2, hoffnung: +1 }, note: "Ein kleiner Akt der Selbstbehauptung — aber lebensgefährlich, wenn entdeckt." },
      ],
    },
  },
  {
    id: 2,
    type: "decision",
    title: "Auswanderung?",
    year: "1939–41",
    card: {
      title: "Das letzte Visum",
      text: "Ein Verwandter in New York hat ein Affidavit besorgt. Doch die Schiffspassage kostet alles, was deine Familie noch besitzt — und Großmutter kann nicht reisen.",
      question: "Wie entscheidest du dich?",
      choices: [
        { label: "Gehen — und Großmutter zurücklassen", delta: { hoffnung: +2, vertrauen: -3, mut: +1 }, note: "Über 280.000 Jüdinnen und Juden konnten bis 1941 fliehen. Viele trugen die Schuld des Überlebens." },
        { label: "Bleiben — die Familie zusammenhalten", delta: { vertrauen: +2, hoffnung: -1 }, note: "Im Oktober 1941 wird jede Auswanderung verboten. Die Tür schließt sich." },
      ],
    },
  },
  {
    id: 3,
    type: "danger",
    title: "Reichspogromnacht",
    year: "9./10.11.1938",
    card: {
      title: "Glas auf der Straße",
      text: "SA-Trupps zertrümmern die Schaufenster des Vaters. Synagogen brennen. Die Feuerwehr schützt nur Nachbarhäuser.",
      question: "Was tust du in der Nacht?",
      choices: [
        { label: "Bei einem nichtjüdischen Freund unterkommen", delta: { vertrauen: +2, mut: +1 }, note: "„Stille Helfer“ gab es — sie riskierten ihr Leben mit." },
        { label: "Zuhause bleiben, dem Vater helfen", delta: { mut: +2, hoffnung: -2 }, note: "Über 1.400 Synagogen wurden zerstört, 30.000 Männer in KZs verschleppt." },
      ],
    },
  },
  {
    id: 4,
    type: "hope",
    title: "Eine Hand reicht sich",
    year: "Nachbarschaft",
    card: {
      title: "Brot vor der Tür",
      text: "Frau Krüger aus dem Vorderhaus stellt seit Wochen heimlich Brot vor eure Tür. Kein Wort, nur das Brot.",
      question: "Wie reagierst du?",
      choices: [
        { label: "Heimlich ein Dankeschön hinterlassen", delta: { vertrauen: +3, hoffnung: +2 }, note: "„Gerechte unter den Völkern“ — Yad Vashem ehrt über 28.000 Menschen, die halfen." },
        { label: "Misstrauisch sein — könnte eine Falle sein", delta: { vertrauen: -1, mut: +1 }, note: "Misstrauen schützte oft das Leben — und vergiftete zugleich jede Beziehung." },
      ],
    },
  },
  {
    id: 5,
    type: "event",
    title: "Wannseekonferenz wirkt",
    year: "Januar 1942",
    card: {
      title: "Verwaltete Vernichtung",
      text: "Im Februar 1942 erhält dein Vater einen Brief: Arbeitsdienst „im Osten“. Er soll sich morgen am Bahnhof Grunewald melden.",
      question: "Was rätst du ihm?",
      choices: [
        { label: "Untertauchen — bei Frau Krüger fragen", delta: { mut: +3, hoffnung: +1, vertrauen: +1 }, note: "Etwa 5.000 Berliner Jüdinnen und Juden überlebten illegal im „Untergrund“." },
        { label: "Folgsam erscheinen — Verweigerung kostet alle", delta: { vertrauen: -2, hoffnung: -2 }, note: "Die Bürokratie der Vernichtung baute auf Gehorsam — auch der Opfer." },
      ],
    },
  },
  {
    id: 6,
    type: "danger",
    title: "Razzia",
    year: "Sammelstelle",
    card: {
      title: "Levetzowstraße 7–8",
      text: "Die ehemalige Synagoge ist Sammellager. Beamte rufen Namen auf. Du hörst deinen.",
      question: "Du bist auf der Liste.",
      choices: [
        { label: "Falsche Papiere zücken — sie liegen bereit", delta: { mut: +2, vertrauen: -1 }, note: "Falsche „Arier-Pässe“ retteten Leben — und schickten andere ins Lager, wenn sie auffielen." },
        { label: "Sich melden — vielleicht ist es Arbeit", delta: { hoffnung: -3, vertrauen: -1, wiedergutmachung: +1 },
          reparation: { form: "Entschädigungsrente", trigger: "Du bist erwischt worden und landest mehrere Jahre im Konzentrationslager." },
          note: "Diese Hoffnung war Teil der Täuschung. „Arbeit macht frei“ stand am Tor. Nach 1945 würde dafür eine BEG-Entschädigungsrente beantragt werden können." },
      ],
    },
  },
  {
    id: 7,
    type: "danger",
    title: "Bombenangriff",
    year: "Berlin, Nacht",
    card: {
      title: "Sirene über dem Hinterhaus",
      text: "In der Nacht treffen Brandbomben das Mietshaus. Ihr rennt in den Luftschutzkeller — alles, was ihr besitzt, bleibt oben.",
      question: "Am Morgen steht euer Haus nicht mehr.",
      choices: [
        { label: "Den Verlust dokumentieren — Listen, Fotos, Zeug*innen", delta: { mut: +2, vertrauen: +1, wiedergutmachung: +2 },
          reparation: { form: "Rückgabe von Eigentum", trigger: "Durch einen Bombenanschlag wird dein Haus zerstört." },
          note: "Belegte Ansprüche bildeten später die Grundlage für Restitution nach dem BRüG (Bundesrückerstattungsgesetz)." },
        { label: "Weiterziehen, nichts zurückblicken", delta: { hoffnung: -2 }, note: "Ohne Beweise blieben Anträge oft jahrzehntelang offen — oder wurden abgewiesen." },
      ],
    },
  },
  {
    id: 8,
    type: "action",
    title: "Stelle dich den NS-Leuten",
    card: {
      title: "Ein einzelner Augenblick",
      text: "Auf der Straße prügelt ein SA-Mann auf einen alten Mann ein. Niemand sagt etwas. Du spürst, wie deine Hand zittert.",
      question: "Was tust du?",
      choices: [
        { label: "Dich dazwischenstellen — laut, sichtbar", delta: { mut: +4, hoffnung: -1, wiedergutmachung: +3 },
          reparation: { form: "Gedenkstätten & Denkmäler", trigger: "Du stellst dich den NS-Leuten." },
          note: "Solcher Mut wird heute in Gedenkstätten und Denkmälern erinnert — als Beweis, dass Handeln möglich war." },
        { label: "Wegsehen, schneller gehen", delta: { vertrauen: -2, mut: -1 }, note: "Die meisten sahen weg. Die Mehrheit ist die Geschichte, vor der heute gewarnt wird." },
      ],
    },
  },
  {
    id: 9,
    type: "hope",
    title: "Eine Gruppe Geflüchteter",
    card: {
      title: "Sechs Menschen im Keller",
      text: "Ein Bekannter klopft in der Nacht: Sechs Menschen — zwei Kinder — sollen über die Grenze gebracht werden. Die Kette braucht jemanden, der eine Nacht versteckt.",
      question: "Nimmst du sie auf?",
      choices: [
        { label: "Ja — sie bleiben eine Nacht bei dir", delta: { mut: +4, vertrauen: +2, wiedergutmachung: +3 },
          reparation: { form: "Gedenkstätten & Denkmäler", trigger: "Du rettest eine weitere Gruppe von Geflüchteten." },
          note: "Rettungsnetzwerke wie das von Marie Schmolka oder die „Bricha“ existierten. Ihre Spuren werden heute öffentlich erinnert." },
        { label: "Nein — du kannst nicht alle retten", delta: { hoffnung: -2, vertrauen: -1 }, note: "Verständlich. Und doch: jede Tür, die zublieb, war eine Geschichte, die endete." },
      ],
    },
  },
  {
    id: 10,
    type: "danger",
    title: "Aufeinandertreffen mit NS-Soldaten",
    card: {
      title: "Sie kommen zu zweit",
      text: "Zwei SS-Männer dringen am späten Abend in die Wohnung. Es geht schnell. Als du Stunden später zurückkommst, ist deine Familie tot.",
      question: "Wie gehst du weiter?",
      choices: [
        { label: "Den Mord bezeugen — Namen, Daten, Tatorte sammeln", delta: { mut: +3, hoffnung: -2, wiedergutmachung: +3 },
          reparation: { form: "Rehabilitierung", trigger: "Deine Familie verstirbt durch ein Aufeinandertreffen mit NS-Soldaten." },
          note: "Rehabilitierung — die öffentliche Anerkennung des Unrechts — kam spät, oft erst nach 1990." },
        { label: "Schweigen, weil der Schmerz zu groß ist", delta: { hoffnung: -3, vertrauen: -2 }, note: "Auch das ist eine Form der Erinnerung. Aber ohne Zeugnis bleibt das Unrecht namenlos." },
      ],
    },
  },
  { id: 11, type: "checkpoint", title: "Deportationszug", year: "Ankunft" },
];

/* ----------------------------- LEVEL 2 — Lager & Ausbruch ----------------------------- */

const LEVEL_2: BoardSquare[] = [
  { id: 0, type: "start", title: "Rampe — Selektion", year: "1943" },
  {
    id: 1,
    type: "event",
    title: "Erste Stunde",
    card: {
      title: "Links oder rechts",
      text: "Ein SS-Arzt deutet mit dem Daumen. Links — Gaskammer. Rechts — Arbeit. Du wirst gefragt, was du beruflich tust.",
      question: "Was sagst du?",
      choices: [
        { label: "„Elektriker“ — auch wenn es nicht stimmt", delta: { mut: +3, hoffnung: +2 }, note: "Primo Levi überlebte, weil er Chemiker war. Eine Lüge im richtigen Moment war Leben." },
        { label: "Die Wahrheit: „Schüler“", delta: { hoffnung: -3 }, note: "Kinder, Alte, Kranke wurden sofort ermordet. Wahrheit war kein Wert hier." },
      ],
    },
  },
  {
    id: 2,
    type: "action",
    title: "Aktionskarte: Brot",
    card: {
      title: "Eine halbe Brotration",
      text: "Im Block hat ein Älterer dir Brot zugesteckt — aus seiner eigenen Ration. Er ist deutlich schwächer als gestern.",
      question: "Was tust du?",
      choices: [
        { label: "Annehmen — du brauchst es", delta: { hoffnung: +2, vertrauen: -1 }, note: "„Im Lager war die einfachste Geste oft die schwerste.“ — Primo Levi" },
        { label: "Teilen — die Hälfte zurückgeben", delta: { vertrauen: +3, hoffnung: +1, mut: +1 }, note: "Solidarität war Widerstand. Sie kostete Kraft, die niemand hatte." },
      ],
    },
  },
  {
    id: 3,
    type: "danger",
    title: "Der Kapo",
    card: {
      title: "Schlag oder Schweigen",
      text: "Der Kapo schlägt einen Mithäftling, weil dieser stehengeblieben ist. Du siehst es.",
      question: "Wie reagierst du?",
      choices: [
        { label: "Den Blick senken, weitergehen", delta: { mut: -2, vertrauen: -1 }, note: "Die „graue Zone“ (Levi) — überleben hieß oft, nicht zu sehen." },
        { label: "Einen Schritt zwischen sie treten", delta: { mut: +3, hoffnung: -2 }, note: "Solche Akte gab es — die meisten endeten tödlich. Und doch geschahen sie." },
      ],
    },
  },
  {
    id: 4,
    type: "hope",
    title: "Eine Nachricht",
    card: {
      title: "Zettel im Saum",
      text: "Eine Zwangsarbeiterin schmuggelt einen Zettel: Deine Schwester ist in einem Außenlager — sie lebt.",
      question: "Was machst du?",
      choices: [
        { label: "Den Zettel auswendig lernen, dann essen", delta: { hoffnung: +4, mut: +1 }, note: "Hoffnung war Brennstoff — und Brennstoff war Leben." },
        { label: "Versuchen, eine Antwort zurückzuschmuggeln", delta: { vertrauen: +2, mut: +2, hoffnung: -1 }, note: "Geheime Lager-Korrespondenz existierte. Jeder Zettel ein Risiko für viele." },
      ],
    },
  },
  {
    id: 5,
    type: "decision",
    title: "Sonderkommando",
    card: {
      title: "Das Angebot",
      text: "Ein Aufseher bietet dir Arbeit beim „Sonderkommando“: bessere Rationen, ein eigenes Bett — und du musst die Leichen aus den Gaskammern tragen.",
      question: "Du musst sofort antworten.",
      choices: [
        { label: "Ablehnen — um den Preis der Schwäche", delta: { mut: +3, vertrauen: +1, hoffnung: -2 }, note: "Wer ablehnte, starb meist binnen Wochen an Erschöpfung." },
        { label: "Annehmen — überleben um jeden Preis", delta: { hoffnung: +2, vertrauen: -3, mut: -1 }, note: "Die Mitglieder des Sonderkommandos schrieben heimliche Aufzeichnungen — sie sind das Gewissen der Geschichte." },
      ],
    },
  },
  {
    id: 6,
    type: "action",
    title: "Aktionskarte: Razzia im Block",
    card: {
      title: "Versteck im Krankenrevier",
      text: "Eine Razzia rollt durch den Block. Eine Pflegerin öffnet dir die Tür zum Krankenrevier — kein Wort, nur ein Wink. Wer hier liegt, gilt als „nicht arbeitsfähig“. Tödliche Selektion droht.",
      question: "Versteckst du dich?",
      choices: [
        { label: "Hineinschlüpfen — und ausharren", delta: { mut: +1, vertrauen: +2, hoffnung: -1 }, hide: 1, note: "Verstecke retteten Leben — und kosteten Tage, in denen alles passieren konnte. Du setzt eine Runde aus." },
        { label: "Weiterarbeiten — auffallen wäre tödlicher", delta: { mut: +1, hoffnung: -2 }, note: "Sichtbar bleiben war oft die einzige Tarnung. Niemand kann sagen, was richtig war." },
      ],
    },
  },
  {
    id: 7,
    type: "event",
    title: "Todesmarsch",
    year: "Januar 1945",
    card: {
      title: "Die Wachen werden nervös",
      text: "Die Rote Armee rückt vor. Die SS treibt euch durch den Schnee nach Westen. Wer stehenbleibt, wird erschossen.",
      question: "Du kannst kaum mehr.",
      choices: [
        { label: "Im Wald in den Graben rollen", delta: { mut: +3, hoffnung: +2 }, note: "Tausende entkamen so. Tausende erfroren in derselben Nacht." },
        { label: "Weitergehen — vielleicht ist es bald vorbei", delta: { hoffnung: -1, mut: -1 }, note: "Etwa 250.000 Häftlinge starben auf den Todesmärschen." },
      ],
    },
  },
  {
    id: 8,
    type: "danger",
    title: "Verletzung im Lager",
    card: {
      title: "Maschine ohne Schutz",
      text: "Beim Bau eines Tunnels wirst du von einem fallenden Träger getroffen. Die Verletzung ist schwer. Ein Mithäftling, gelernter Arzt, schaut dich an: Ohne sofortige Operation überlebst du nicht.",
      question: "Was geht verloren?",
      choices: [
        { label: "Ein Bein — du wirst nie wieder ohne Krücke gehen", delta: { mut: +2, hoffnung: -2, wiedergutmachung: +2 },
          reparation: { form: "Kuraufenthalt", trigger: "Du wirst getroffen, dabei verlierst du tragischerweise ein Bein." },
          note: "Körperliche Schäden begründeten nach 1953 Anspruch auf Kur- und Heilbehandlungen über die BEG." },
        { label: "Ein Arm — du verlierst die Hand, die schrieb", delta: { mut: +2, hoffnung: -2, wiedergutmachung: +2 },
          reparation: { form: "Kuraufenthalt", trigger: "Du wirst getroffen, dabei verlierst du tragischerweise einen Arm." },
          note: "„Wiedergutmachung“ konnte einen Arm nicht ersetzen. Ein Kuraufenthalt blieb Linderung, keine Heilung." },
        { label: "Eine Hand — du überlebst, eingeschränkt", delta: { mut: +1, hoffnung: -1, wiedergutmachung: +2 },
          reparation: { form: "Kuraufenthalt", trigger: "Du wirst getroffen, dabei verlierst du tragischerweise eine Hand." },
          note: "Über 100.000 Überlebende erhielten in der BRD Heilverfahren — gegen lange Anträge und Misstrauen der Behörden." },
      ],
    },
  },
  {
    id: 9,
    type: "danger",
    title: "Brand im Block",
    card: {
      title: "Rauch in der Baracke",
      text: "Ein Ofen explodiert. Schwarze Schwaden füllen den Raum. Du atmest, bevor du das Tuch findest. Wochenlang hustest du Blut.",
      question: "Was tust du?",
      choices: [
        { label: "Im Revier um Atemhilfe bitten", delta: { hoffnung: -1, wiedergutmachung: +2 },
          reparation: { form: "Kuraufenthalt", trigger: "Du hast eine Rauchvergiftung bekommen." },
          note: "Lungenschäden waren häufige Spätfolgen — und Grund für anerkannte Kuraufenthalte nach 1953." },
        { label: "Verheimlichen — Schwäche kostet das Leben", delta: { mut: +2, hoffnung: -2 }, note: "Wer auffiel, wurde selektiert. Schweigen war oft Überleben — und Spätfolge zugleich." },
      ],
    },
  },
  { id: 10, type: "checkpoint", title: "Befreit", year: "1945" },
];

/* ----------------------------- LEVEL 3 — Danach: „Wiedergutmachung“ ----------------------------- */

const LEVEL_3: BoardSquare[] = [
  { id: 0, type: "start", title: "DP-Lager", year: "1945" },
  {
    id: 1,
    type: "event",
    title: "Wohin?",
    card: {
      title: "Eine Adresse aus der Vergangenheit",
      text: "Auf einer Liste des Roten Kreuzes findest du den Namen einer Cousine — in Brooklyn. Deine Wohnung in Berlin ist von einer Familie bezogen, die sich „arglos“ nennt.",
      question: "Wo beginnst du neu?",
      choices: [
        { label: "Auswandern — nie wieder Deutschland", delta: { hoffnung: +2, vertrauen: +1, wiedergutmachung: +1 }, note: "Ca. 250.000 jüdische DPs verließen Europa, viele über die Bricha-Routen nach Palästina/USA." },
        { label: "Zurück nach Berlin — die Wohnung zurückfordern", delta: { mut: +3, vertrauen: -2, wiedergutmachung: +2 }, note: "Restitutionsverfahren zogen sich Jahrzehnte. „Arglose Erwerber“ blieben oft bevorzugt." },
      ],
    },
  },
  {
    id: 2,
    type: "decision",
    title: "Entnazifizierung",
    year: "1946",
    card: {
      title: "Der „Persilschein“",
      text: "Dein ehemaliger Lehrer — überzeugter Nazi — bittet dich um eine Bescheinigung, dass er „immer anständig“ gewesen sei. So nennt man das: einen Persilschein.",
      question: "Unterschreibst du?",
      choices: [
        { label: "Verweigern — und ihn vor der Spruchkammer benennen", delta: { mut: +3, vertrauen: -1, wiedergutmachung: +3 }, note: "Die Entnazifizierung verlief halbherzig. Über 90% wurden als „Mitläufer“ entlastet." },
        { label: "Unterschreiben — Friede sei dir lieber", delta: { vertrauen: -3, hoffnung: -2 }, setback: 99, note: "Bequemes Schweigen war Teil der „zweiten Schuld“ (Giordano). Du gehst zurück an den Anfang dieses Levels." },
      ],
    },
  },
  {
    id: 3,
    type: "event",
    title: "Luxemburger Abkommen",
    year: "1952",
    card: {
      title: "„Wiedergutmachung“?",
      text: "Die BRD verpflichtet sich zu Zahlungen an Israel und an Überlebende. Adenauer setzt es gegen die Mehrheit der eigenen Bevölkerung durch. Das Wort „Wiedergutmachung“ schmerzt — als ob etwas wiedergutzumachen wäre.",
      question: "Stellst du einen Antrag?",
      choices: [
        { label: "Antrag stellen — auf das, was Recht ist", delta: { mut: +2, wiedergutmachung: +3 }, note: "Anträge waren entwürdigend: Ärztegutachten, Beweis der Verfolgung, Fristen." },
        { label: "Ablehnen — kein Geld macht es wieder gut", delta: { mut: +1, vertrauen: -1, wiedergutmachung: +1 }, note: "Viele Überlebende empfanden Annahme als zweite Demütigung. Beide Wege sind legitim." },
      ],
    },
  },
  {
    id: 4,
    type: "danger",
    title: "Antisemitische Schmiererei",
    year: "1959",
    card: {
      title: "Hakenkreuz an der Synagoge",
      text: "Köln, Weihnachten 1959: Eine neue Welle antisemitischer Schmierereien geht durch Westdeutschland. Die Polizei spricht von „Lausbubenstreichen“.",
      question: "Wie reagierst du?",
      choices: [
        { label: "Öffentlich reden — bei einer Zeitung", delta: { mut: +3, wiedergutmachung: +2, hoffnung: -1 }, note: "Die „Schmierwelle“ zwang die BRD, erstmals systematisch über NS-Aufarbeitung zu sprechen." },
        { label: "Schweigen — Aufmerksamkeit ist gefährlich", delta: { vertrauen: -2, mut: -2 }, setback: 2, note: "Rückzug war verständlich — aber Schweigen ließ die Täter weiter im Amt. Rückschritt." },
      ],
    },
  },
  {
    id: 5,
    type: "event",
    title: "Auschwitz-Prozess",
    year: "1963–65",
    card: {
      title: "Aussagen in Frankfurt",
      text: "Fritz Bauer hat die Anklage erzwungen. Du wirst als Zeug*in geladen — vor jenen Männern, die dich quälten. Verteidiger werden dich zerlegen.",
      question: "Sagst du aus?",
      choices: [
        { label: "Aussagen — auch wenn es alles aufreißt", delta: { mut: +4, wiedergutmachung: +4, hoffnung: -2 }, note: "211 Überlebende sagten aus. Ihre Stimmen sind Fundament der Erinnerung." },
        { label: "Ablehnen — du hast genug gegeben", delta: { vertrauen: +1, wiedergutmachung: 0 }, note: "Niemand hat ein Recht, das von Überlebenden zu fordern. Kein Vorwurf." },
      ],
    },
  },
  {
    id: 6,
    type: "hope",
    title: "Schulklasse zu Besuch",
    year: "1985",
    card: {
      title: "Die Enkel hören zu",
      text: "Eine zehnte Klasse kommt zu dir nach Hause. Sie haben Fragen, die ihre Großeltern nie stellten.",
      question: "Was gibst du ihnen mit?",
      choices: [
        { label: "Deine Geschichte — mit Namen, ungekürzt", delta: { hoffnung: +3, vertrauen: +2, wiedergutmachung: +4 }, note: "„Erziehung nach Auschwitz“ (Adorno) lebt von solchen Begegnungen." },
        { label: "Eine geglättete Version — sie sollen schlafen können", delta: { hoffnung: +1, wiedergutmachung: +1 }, note: "Verständlich — und doch: die Wahrheit ist die Bedingung der Erinnerung." },
      ],
    },
  },
  {
    id: 7,
    type: "decision",
    title: "Schlussstrich?",
    year: "Heute",
    card: {
      title: "Die Umfrage",
      text: "Eine Mehrheit wünscht sich, „endlich einen Schlussstrich“ unter die NS-Vergangenheit zu ziehen. Ein Journalist fragt nach deiner Meinung.",
      question: "Was antwortest du?",
      choices: [
        { label: "„Es gibt keinen Schlussstrich.“", delta: { mut: +3, wiedergutmachung: +3 }, note: "Wiedergutmachung ist kein Akt, sondern eine Dauer. Sie endet nicht mit dem Tod der Zeug*innen." },
        { label: "„Vielleicht haben sie ja recht.“", delta: { vertrauen: -3, hoffnung: -2 }, setback: 99, note: "Damit beginnt die Wiederholung. Du gehst zurück an den Anfang von Level 3." },
      ],
    },
  },
  { id: 8, type: "end", title: "Erinnerung — heute", year: "?" },
];

/* ----------------------------- Aktionskarten-Pool (Filler) ----------------------------- */

const ACTIONS_LEVEL_1: EventCard[] = [
  {
    title: "Lebensmittelmarken",
    text: "Auf der Straße verliert eine fremde Frau ihre Lebensmittelkarten. Sie sieht dich.",
    question: "Wie reagierst du?",
    choices: [
      { label: "Heimlich zurückgeben", delta: { vertrauen: +2, mut: +1 }, note: "Kleine Gesten der Menschlichkeit hielten Vertrauen am Leben." },
      { label: "Selbst behalten — du brauchst es auch", delta: { hoffnung: +1, vertrauen: -1 }, note: "Hunger entscheidet anders als Gewissen." },
    ],
  },
  {
    title: "Versteckte Briefe",
    text: "Du findest alte Familienbriefe. Sie könnten dich als Jüd*in verraten — oder einmal Erinnerung sein.",
    question: "Verbrennen oder verstecken?",
    choices: [
      { label: "Im Dachboden verstecken", delta: { mut: +2, wiedergutmachung: +1 }, note: "Viele Briefe wurden später Grundlage von Archiven und Zeugnissen." },
      { label: "Verbrennen — sicher ist sicher", delta: { mut: +1, hoffnung: -1 }, note: "Vorsicht rettete Leben — und löschte Spuren der Geschichte." },
    ],
  },
  {
    title: "Radio London",
    text: "Spät nachts hört ein Nachbar BBC. Du hörst es durch die Wand.",
    question: "Was tust du?",
    choices: [
      { label: "Mithören — Informationen sind Hoffnung", delta: { hoffnung: +2, mut: +1 }, note: "Feindsenderhören war verboten und konnte mit Tod bestraft werden." },
      { label: "Schlafen gehen — Risiko zu groß", delta: { vertrauen: -1 }, note: "Schweigen war oft die einzige Sicherheit." },
    ],
  },
  {
    title: "Kind in Gefahr",
    text: "Ein verängstigtes Kind irrt im Hinterhof. Niemand kümmert sich.",
    question: "Was tust du?",
    choices: [
      { label: "Mit ins Haus nehmen", delta: { mut: +3, vertrauen: +2, wiedergutmachung: +2 }, note: "Tausende Kinder wurden von Fremden versteckt — manche überlebten." },
      { label: "Weitergehen", delta: { hoffnung: -2 }, note: "Wer wegsah, schützte sich — und überließ das Kind seinem Schicksal." },
    ],
  },
];

const ACTIONS_LEVEL_2: EventCard[] = [
  {
    title: "Werkzeug stehlen",
    text: "Ein Aufseher lässt einen Hammer liegen. Mit Werkzeug ließe sich vieles tauschen.",
    question: "Nimmst du ihn?",
    choices: [
      { label: "Heimlich einstecken", delta: { mut: +2, hoffnung: +1 }, note: "Sabotage und Tauschhandel waren stille Formen von Widerstand." },
      { label: "Liegen lassen", delta: { vertrauen: +1 }, note: "Vorsicht war oft die einzige Tugend, die überlebte." },
    ],
  },
  {
    title: "Gebet im Block",
    text: "Eine Mithäftling fragt, ob du an einem heimlichen Gebet teilnimmst. Entdeckung würde alle bestrafen.",
    question: "Gehst du mit?",
    choices: [
      { label: "Gemeinsam beten", delta: { vertrauen: +3, hoffnung: +2 }, note: "Religiöse Praxis im Lager war Akt der Selbstbehauptung." },
      { label: "Ablehnen — zu riskant", delta: { mut: +1, hoffnung: -1 }, note: "Niemand kann verurteilen, wer schwieg, um zu überleben." },
    ],
  },
  {
    title: "Lied summen",
    text: "Im Steinbruch summt jemand leise ein Lied aus der Heimat.",
    question: "Singst du mit?",
    choices: [
      { label: "Leise mitsummen", delta: { hoffnung: +2, vertrauen: +1 }, note: "Musik war Erinnerung an ein Davor — und an ein mögliches Danach." },
      { label: "Stumm bleiben", delta: { mut: +1 }, note: "Auch Schweigen war eine Form, sich zu schützen." },
    ],
  },
  {
    title: "Schuhe tauschen",
    text: "Deine Holzschuhe scheuern dich blutig. Ein Schwächerer hat passende — er wird sie kaum noch brauchen.",
    question: "Tauschst du heimlich?",
    choices: [
      { label: "Tauschen — überleben zählt", delta: { hoffnung: +1, vertrauen: -2 }, note: "Die „graue Zone“ (Primo Levi): überleben hieß oft, einem anderen zu nehmen." },
      { label: "Lassen — er braucht sie auch", delta: { vertrauen: +3, mut: +1 }, note: "Solidarität war Widerstand — und kostete eigene Kraft." },
    ],
  },
];

const ACTIONS_LEVEL_3: EventCard[] = [
  {
    title: "Brief an die Behörde",
    text: "Deine Akte zur Entschädigung ruht seit Jahren. Ein weiterer Brief — oder Aufgeben?",
    question: "Was tust du?",
    choices: [
      { label: "Noch einen Brief schreiben", delta: { mut: +2, wiedergutmachung: +2 }, note: "BEG-Verfahren zogen sich oft über Jahrzehnte. Hartnäckigkeit war Voraussetzung." },
      { label: "Aufgeben — die Demütigung reicht", delta: { vertrauen: -2 }, note: "Viele Überlebende empfanden den Antragsprozess als zweite Demütigung." },
    ],
  },
  {
    title: "Stolperstein",
    text: "Eine Initiative will einen Stolperstein für deine ermordete Schwester verlegen.",
    question: "Stimmst du zu?",
    choices: [
      { label: "Ja — ein Name im Pflaster", delta: { hoffnung: +2, wiedergutmachung: +3 }, note: "Über 100.000 Stolpersteine in Europa machen die Ermordeten im Alltag sichtbar." },
      { label: "Nein — manche Familien lehnen es ab", delta: { vertrauen: +1 }, note: "Auch das Schweigen kann eine Form von Würde sein." },
    ],
  },
  {
    title: "Interview",
    text: "Eine Universität bittet um ein Videointerview für das Archiv der Shoah Foundation.",
    question: "Lässt du dich filmen?",
    choices: [
      { label: "Ja — sprechen für die Toten", delta: { mut: +3, wiedergutmachung: +3 }, note: "Über 55.000 Zeitzeug*innen-Interviews bilden heute das Fundament der Erinnerung." },
      { label: "Nein — die Worte fehlen", delta: { vertrauen: +1 }, note: "Schweigen ist auch ein Zeugnis. Niemand hat ein Recht auf Worte der Überlebenden." },
    ],
  },
  {
    title: "Schweigeminute",
    text: "An deinem Arbeitsplatz wird zum ersten Mal eine Schweigeminute zum 27. Januar abgehalten.",
    question: "Was tust du?",
    choices: [
      { label: "Aufstehen und sprechen", delta: { mut: +2, hoffnung: +1, wiedergutmachung: +2 }, note: "Der 27. Januar ist seit 1996 nationaler Gedenktag. Sprechen ist die Voraussetzung von Erinnern." },
      { label: "Schweigend stehen", delta: { vertrauen: +1, wiedergutmachung: +1 }, note: "Auch das gemeinsame Schweigen kann Erinnerung tragen." },
    ],
  },
];

/* ----------------------------- Informationskarten (Aussetzfelder) ----------------------------- */

const INFO_CARDS_LEVEL_1: InfoCard[] = [
  {
    title: "Das Wort selbst",
    text: "Viele Überlebende empfinden den Begriff Wiedergutmachung als unangemessen, weil das Geschehene weder ungeschehen gemacht noch wirklich ausgeglichen werden kann.",
    source: "Zeitzeugin, geb. in den 1920er Jahren",
  },
  {
    title: "Bundesentschädigungsgesetz",
    text: "1953 verabschiedet die BRD das Bundesentschädigungsgesetz (BEG). Es regelt Geldzahlungen an Verfolgte des NS-Regimes — Anträge sind langwierig, oft entwürdigend.",
  },
  {
    title: "Luxemburger Abkommen",
    text: "Im September 1952 unterzeichnet die BRD ein Abkommen mit Israel: 3 Milliarden DM Wiedergutmachung. Eine Mehrheit der Deutschen lehnt es zu jener Zeit ab.",
  },
  {
    title: "Schweigen der Nachbarschaft",
    text: "Über 1.400 Synagogen brannten in der Pogromnacht 1938 — viele Nachbarn sahen zu, halfen löschen oder schwiegen. Schweigen war Teil des Systems.",
  },
  {
    title: "Versuch",
    text: "Wiedergutmachung kann nur als Versuch verstanden werden, auf das Geschehene zu antworten. Ein vollständiger Ausgleich bleibt dabei unmöglich.",
    source: "Zeitzeugin, geb. in den 1930er Jahren",
  },
];

const INFO_CARDS_LEVEL_2: InfoCard[] = [
  {
    title: "Kein Geld der Welt",
    text: "Geldzahlungen können das Erlittene nicht ausgleichen. Eine Entschädigung kann sich daher anfühlen, als werde der Verlust der eigenen Familie mit einem Preis bemessen.",
    source: "Zeitzeugin, geb. in den 1930er Jahren",
  },
  {
    title: "Kuraufenthalt nach BEG",
    text: "Körperliche Schäden — verlorene Gliedmaßen, Lungenleiden — begründeten ab 1953 Anspruch auf Heilverfahren und Kuraufenthalte. Linderung, keine Heilung.",
  },
  {
    title: "Zwangsarbeit",
    text: "Erst 2000 — über 55 Jahre nach Kriegsende — wird die Stiftung „Erinnerung, Verantwortung, Zukunft“ (EVZ) gegründet, um ehemalige Zwangsarbeiter*innen zu entschädigen.",
  },
  {
    title: "Sonderkommando-Aufzeichnungen",
    text: "Mitglieder des Sonderkommandos vergruben heimliche Notizen in Auschwitz. Sie sind heute zentrales Zeugnis — und Mahnung gegen jede Form des Vergessens.",
  },
  {
    title: "Vergeben können nur die Toten",
    text: "Eine Vergebung ist hier nicht möglich. Niemand kann an der Stelle der Ermordeten vergeben.",
    source: "Zeitzeuge, geb. in den 1940er Jahren",
  },
];

const INFO_CARDS_LEVEL_3: InfoCard[] = [
  {
    title: "Euphemismus",
    text: "Der Begriff Wiedergutmachung wirkt wie eine Beschönigung, weil das begangene Unrecht und die Verluste nicht rückgängig gemacht werden können.",
    source: "Zeitzeugin, geb. in den 1930er Jahren",
  },
  {
    title: "Rehabilitierung",
    text: "1998 verabschiedet der Bundestag das NS-Aufhebungsgesetz: NS-Urteile werden pauschal aufgehoben. Rehabilitierung kommt für viele Opfer zu spät.",
  },
  {
    title: "Stolpersteine",
    text: "Seit 1996 verlegt der Künstler Gunter Demnig „Stolpersteine“ — über 100.000 messingfarbene Erinnerungssteine vor letzten Wohnorten der Ermordeten.",
  },
  {
    title: "Stiftung EVZ",
    text: "Zur Jahrtausendwende sammelt die deutsche Wirtschaft 5,2 Milliarden DM. Symbolische Anerkennung — historisch verspätet, finanziell unzureichend.",
  },
  {
    title: "Kein Schlussstrich",
    text: "„Erziehung nach Auschwitz“ (Adorno, 1966) bleibt Auftrag. Erinnerungskultur ist kein Ergebnis, sondern dauerhafte Praxis. Vergessen ist Wiederholung.",
  },
];

export const CONTENT_DE: ContentPack = {
  levels: [
    {
      id: 1,
      title: "Level 1 — Verfolgung",
      subtitle: "Du bist 17 Jahre alt. Berlin. Dein Leben wird Schritt für Schritt enger.",
      period: "1939 – 1942",
      intro:
        "Im ersten Level erlebst du, wie Bürgerrechte erlöschen. Jede Entscheidung — bleiben oder fliehen, schweigen oder reden — verändert deine Chancen.",
      squares: LEVEL_1,
      actions: ACTIONS_LEVEL_1,
      infos: INFO_CARDS_LEVEL_1,
    },
    {
      id: 2,
      title: "Level 2 — Lager",
      subtitle: "Vernichtungslager. Überleben heißt: jeden Tag das Falsche tun müssen.",
      period: "1943 – 1945",
      intro:
        "Aktionskarten verschaffen kleine Spielräume — und kosten andere etwas. Primo Levi nannte es die „graue Zone“: Niemand bleibt sauber.",
      squares: LEVEL_2,
      actions: ACTIONS_LEVEL_2,
      infos: INFO_CARDS_LEVEL_2,
    },
    {
      id: 3,
      title: "Level 3 — „Wiedergutmachung“",
      subtitle: "Befreit. Aber der Krieg endet im Inneren nicht. Falsche Entscheidungen werfen zurück.",
      period: "1945 – heute",
      intro:
        "Achtung: In diesem Level können Entscheidungen dich an den Anfang zurückwerfen. Das ist Absicht — „Wiedergutmachung“ ist kein linearer Prozess.",
      squares: LEVEL_3,
      actions: ACTIONS_LEVEL_3,
      infos: INFO_CARDS_LEVEL_3,
    },
  ],
  outroQuotes: [
    {
      text: "Geldzahlungen können das Erlittene nicht ausgleichen. Eine Entschädigung kann sich daher anfühlen, als werde der Verlust der eigenen Familie mit einem Preis bemessen.",
      source: "Zeitzeugin, geb. in den 1930er Jahren",
    },
    {
      text: "Der Begriff Wiedergutmachung wirkt wie eine Beschönigung, weil das begangene Unrecht und die Verluste nicht rückgängig gemacht werden können.",
      source: "Zeitzeugin, geb. in den 1930er Jahren",
    },
    {
      text: "Wiedergutmachung kann nur als Versuch verstanden werden, auf das Geschehene zu antworten. Ein vollständiger Ausgleich bleibt dabei unmöglich.",
      source: "Zeitzeugin, geb. in den 1930er Jahren",
    },
    {
      text: "Viele Überlebende empfinden den Begriff Wiedergutmachung als unangemessen, weil das Geschehene weder ungeschehen gemacht noch wirklich ausgeglichen werden kann.",
      source: "Zeitzeugin, geb. in den 1920er Jahren",
    },
    {
      text: "Eine Vergebung ist hier nicht möglich. Niemand kann an der Stelle der Ermordeten vergeben. Die Aussagen sind frei nacherzählt nach Zeitzeugeninterviews aus dem Projekt ‚Die Wirkung der Wiedergutmachung‘ (Touro University Berlin).",
      source: "Zeitzeuge, geb. in den 1940er Jahren",
    },
  ],
};
