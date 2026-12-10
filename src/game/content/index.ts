import type { BoardSquare, ContentPack, EventCard, InfoCard, Level, OutroQuote } from "../types";
import { translate, useI18n, type Locale } from "@/i18n";
import { CONTENT_DE } from "./de";
import { CONTENT_EN } from "./en";

const PACKS: Record<Locale, ContentPack> = {
  de: CONTENT_DE,
  en: CONTENT_EN,
};

/* ----------------------------- Padding to 20 fields ----------------------------- */
/* Creates additional action fields; at most 5 of them become "pause" fields (info). */

function padToBoard(
  squares: BoardSquare[],
  actions: EventCard[],
  infos: InfoCard[],
  waitTitle: string,
  maxWait = 5,
): BoardSquare[] {
  if (squares.length >= 20) return squares.slice(0, 20);
  const last = squares[squares.length - 1];
  const body = squares.slice(0, -1);
  const need = 20 - squares.length;

  const fillers: BoardSquare[] = [];
  const waitCount = Math.min(maxWait, need);
  for (let i = 0; i < waitCount; i++) {
    fillers.push({
      id: 1000 + i,
      type: "wait",
      title: waitTitle,
      info: infos[i % infos.length],
    });
  }
  for (let i = waitCount; i < need; i++) {
    const card = actions[(i - waitCount) % actions.length];
    fillers.push({
      id: 1000 + i,
      type: "action",
      title: card.title,
      card,
    });
  }

  // Interleave wait fields evenly between the action fields (deterministic).
  const waitItems = fillers.filter((f) => f.type === "wait");
  const actionItems = fillers.filter((f) => f.type === "action");
  const interleaved: BoardSquare[] = [];
  const total = waitItems.length + actionItems.length;
  let wi = 0, ai = 0;
  for (let i = 0; i < total; i++) {
    const targetWait = Math.round(((i + 1) * waitItems.length) / total);
    if (wi < targetWait && wi < waitItems.length) interleaved.push(waitItems[wi++]);
    else if (ai < actionItems.length) interleaved.push(actionItems[ai++]);
    else if (wi < waitItems.length) interleaved.push(waitItems[wi++]);
  }
  fillers.length = 0;
  fillers.push(...interleaved);

  const merged: BoardSquare[] = [];
  let fi = 0;
  for (let i = 0; i < body.length; i++) {
    merged.push(body[i]);
    const targetAfter = Math.round(((i + 1) * fillers.length) / body.length);
    while (fi < targetAfter && fi < fillers.length) merged.push(fillers[fi++]);
  }
  while (fi < fillers.length) merged.push(fillers[fi++]);
  merged.push(last);
  return merged.slice(0, 20).map((sq, idx) => ({ ...sq, id: idx }));
}

const levelCache = new Map<Locale, Level[]>();

/** Board data for one language. Field order and indices are identical across languages,
 *  so switching the language mid-game keeps every player's position and progress. */
export function getLevels(locale: Locale): Level[] {
  const cached = levelCache.get(locale);
  if (cached) return cached;
  const pack = PACKS[locale] ?? PACKS.en;
  const waitTitle = translate(locale, "infoDialog.waitLabel");
  const levels: Level[] = pack.levels.map((l) => ({
    id: l.id,
    title: l.title,
    subtitle: l.subtitle,
    period: l.period,
    intro: l.intro,
    squares: padToBoard(l.squares, l.actions, l.infos, waitTitle),
  }));
  levelCache.set(locale, levels);
  return levels;
}

export function getOutroQuotes(locale: Locale): OutroQuote[] {
  return (PACKS[locale] ?? PACKS.en).outroQuotes;
}

export function useLevels(): Level[] {
  const { locale } = useI18n();
  return getLevels(locale);
}

export function useOutroQuotes(): OutroQuote[] {
  const { locale } = useI18n();
  return getOutroQuotes(locale);
}
