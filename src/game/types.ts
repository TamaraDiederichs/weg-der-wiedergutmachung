export type SquareType =
  | "start"
  | "event"
  | "decision"
  | "danger"
  | "hope"
  | "action"
  | "checkpoint"
  | "wait"
  | "end";

export type LevelId = 1 | 2 | 3;

export interface Stats {
  hoffnung: number;
  mut: number;
  vertrauen: number;
  wiedergutmachung: number;
}

export type StatDelta = Partial<Stats>;

export interface Choice {
  label: string;
  delta: StatDelta;
  note: string;
  /** Optional: move back N fields after choosing (Level 3 risk). 99 = back to start of level. */
  setback?: number;
  /** Optional: end the game immediately (caught / killed / etc.). */
  fatal?: string;
  /** Optional: send player into hiding — skip N turns. */
  hide?: number;
  /** Optional: additional form of reparation triggered by this event field. */
  reparation?: { form: string; trigger: string };
}

export interface EventCard {
  title: string;
  text: string;
  source?: string;
  question: string;
  choices: Choice[];
}

export interface InfoCard {
  title: string;
  text: string;
  source?: string;
}

export interface BoardSquare {
  id: number;
  type: SquareType;
  title: string;
  year?: string;
  card?: EventCard;
  info?: InfoCard;
}

export interface Level {
  id: LevelId;
  title: string;
  subtitle: string;
  period: string;
  intro: string;
  squares: BoardSquare[];
}

export interface OutroQuote {
  text: string;
  source: string;
}

/** All localizable game content for one language. */
export interface LevelContent {
  id: LevelId;
  title: string;
  subtitle: string;
  period: string;
  intro: string;
  /** Story squares in order — padded to 20 fields at build time. */
  squares: BoardSquare[];
  /** Filler action cards for the padded fields. */
  actions: EventCard[];
  /** Info cards used on the "pause" fields. */
  infos: InfoCard[];
}

export interface ContentPack {
  levels: LevelContent[];
  outroQuotes: OutroQuote[];
}
