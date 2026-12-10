import schuhAsset from "@/assets/schuh.jpeg.asset.json";
import muetzeAsset from "@/assets/muetze.jpeg.asset.json";
import shirtAsset from "@/assets/shirt.jpeg.asset.json";
import handschuhAsset from "@/assets/handschuh.jpeg.asset.json";

export type SymbolKey = "schuh" | "shirt" | "muetze" | "handschuh";

export interface PlayerSymbol {
  key: SymbolKey;
  /** CDN URL of the figure illustration. */
  image: string;
  /** Subtle tint used for borders / accents. */
  color: string;
}

/** Labels and hints are localized via the i18n keys `symbols.<key>.label` / `.hint`. */
export const SYMBOLS: PlayerSymbol[] = [
  { key: "schuh", image: schuhAsset.url, color: "#8a5a2b" },
  { key: "shirt", image: shirtAsset.url, color: "#b08a9a" },
  { key: "muetze", image: muetzeAsset.url, color: "#5a5a5f" },
  { key: "handschuh", image: handschuhAsset.url, color: "#a85a2a" },
];

export interface ReparationRecord {
  /** Form of reparation */
  form: string;
  /** Event field / trigger */
  trigger: string;
  level: number;
}

export interface Player {
  id: number;
  name: string;
  symbol: SymbolKey;
  levelIdx: number;
  position: number;
  hideTurns: number;
  finished: boolean;
  ending?: string;
  stats: {
    hoffnung: number;
    mut: number;
    vertrauen: number;
    wiedergutmachung: number;
  };
  reparations: ReparationRecord[];
}

export const INITIAL_STATS = { hoffnung: 5, mut: 5, vertrauen: 5, wiedergutmachung: 0 };

export function symbolOf(key: SymbolKey): PlayerSymbol {
  return SYMBOLS.find((s) => s.key === key) ?? SYMBOLS[0];
}

export function symbolLabelKey(key: SymbolKey) {
  return `symbols.${key}.label`;
}

export function symbolHintKey(key: SymbolKey) {
  return `symbols.${key}.hint`;
}
