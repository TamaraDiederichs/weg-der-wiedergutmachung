import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  SYMBOLS,
  symbolHintKey,
  symbolLabelKey,
  type SymbolKey,
  type Player,
  INITIAL_STATS,
} from "./players";
import { useT } from "@/i18n";

interface Props {
  onStart: (players: Player[]) => void;
}

export function PlayerSetup({ onStart }: Props) {
  const t = useT();
  const [count, setCount] = useState<number>(1);
  const [picks, setPicks] = useState<{ name: string; symbol: SymbolKey | null }[]>(
    Array.from({ length: 4 }, () => ({ name: "", symbol: null })),
  );

  const usedSymbols = new Set(
    picks.slice(0, count).map((p) => p.symbol).filter(Boolean) as SymbolKey[],
  );
  const ready = picks.slice(0, count).every((p) => p.symbol !== null);

  const update = (idx: number, patch: Partial<{ name: string; symbol: SymbolKey | null }>) => {
    setPicks((prev) => prev.map((p, i) => (i === idx ? { ...p, ...patch } : p)));
  };

  const begin = () => {
    const players: Player[] = picks.slice(0, count).map((p, i) => ({
      id: i,
      name: p.name.trim() || t("setup.defaultName", { index: i + 1 }),
      symbol: p.symbol!,
      levelIdx: 0,
      position: 0,
      hideTurns: 0,
      finished: false,
      stats: { ...INITIAL_STATS },
      reparations: [],
    }));
    onStart(players);
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/15 bg-black p-6 text-white shadow-2xl">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(180,90,40,0.18), transparent 60%), radial-gradient(circle at 80% 80%, rgba(60,80,120,0.18), transparent 60%)",
        }}
      />
      <div className="relative">
        <div className="text-[10px] uppercase tracking-[0.3em] text-amber-300/80">{t("setup.eyebrow")}</div>
        <h2 className="mt-1 font-serif text-2xl text-white">{t("setup.title")}</h2>
        <p className="mt-2 max-w-xl text-sm text-white/70">{t("setup.intro")}</p>

        <div className="mt-6">
          <div className="mb-2 text-xs uppercase tracking-widest text-white/50">{t("setup.countLabel")}</div>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={[
                  "h-12 w-12 rounded-md border-2 font-serif text-lg transition-all",
                  count === n
                    ? "border-amber-300 bg-amber-300 text-black"
                    : "border-white/25 bg-white/5 text-white hover:border-amber-300/70",
                ].join(" ")}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {Array.from({ length: count }).map((_, idx) => {
            const pick = picks[idx];
            return (
              <div key={idx} className="rounded-lg border border-white/15 bg-white/5 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] uppercase tracking-widest text-amber-300/80">
                    {t("setup.playerLabel", { index: idx + 1 })}
                  </span>
                  <Input
                    value={pick.name}
                    onChange={(e) => update(idx, { name: e.target.value })}
                    placeholder={t("setup.namePlaceholder", { index: idx + 1 })}
                    className="max-w-xs border-white/20 bg-black/40 text-white placeholder:text-white/40"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SYMBOLS.map((s) => {
                    const taken = usedSymbols.has(s.key) && pick.symbol !== s.key;
                    const selected = pick.symbol === s.key;
                    return (
                      <button
                        key={s.key}
                        disabled={taken}
                        onClick={() => update(idx, { symbol: s.key })}
                        className={[
                          "flex flex-col items-center gap-1 rounded-md border-2 p-3 transition-all",
                          selected
                            ? "border-amber-300 bg-white/10 shadow-inner"
                            : taken
                              ? "cursor-not-allowed border-white/10 bg-white/5 opacity-40"
                              : "border-white/20 bg-white/5 hover:border-amber-300/70",
                        ].join(" ")}
                      >
                        <span
                          className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 bg-black/40"
                          style={{ borderColor: s.color }}
                        >
                          <img
                            src={s.image}
                            alt={t(symbolLabelKey(s.key))}
                            className="h-full w-full object-cover"
                          />
                        </span>
                        <span className="text-[11px] font-medium leading-tight text-white">
                          {t(symbolLabelKey(s.key))}
                        </span>
                        <span className="text-[10px] text-white/50">{t(symbolHintKey(s.key))}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs italic text-white/60">{t("setup.note")}</p>
          <Button disabled={!ready} onClick={begin} className="bg-amber-300 text-black hover:bg-amber-200">
            {t("setup.start")}
          </Button>
        </div>
      </div>
    </div>
  );
}
