import type { BoardSquare, SquareType } from "./types";
import type { Player } from "./players";
import { symbolLabelKey, symbolOf } from "./players";
import { useT } from "@/i18n";

const typeIcon: Record<SquareType, string> = {
  start: "⌂",
  end: "✦",
  event: "❖",
  decision: "?",
  danger: "⚠",
  hope: "✺",
  action: "✱",
  checkpoint: "▶",
  wait: "ⓘ",
};

interface Props {
  squares: BoardSquare[];
  players: Player[];
  currentPlayerId: number;
  levelTitle: string;
  nextLevelTitle?: string;
  /** Index of the field that should briefly flash red (just-landed). */
  flashIndex?: number | null;
  /** Visual trail: indices between start (exclusive) and end (inclusive) get footprints. */
  trail?: { from: number; to: number } | null;
}

/**
 * 2D board in the style of the intro (dark background, copper/parchment accents).
 */
export function GameBoard({
  squares,
  players,
  currentPlayerId,
  levelTitle,
  nextLevelTitle,
  flashIndex,
  trail,
}: Props) {
  const t = useT();
  const current = players.find((p) => p.id === currentPlayerId)!;
  const pos = current.position;
  const last = squares.length - 1;
  const distanceToEnd = Math.max(0, last - pos);

  const inTrail = (idx: number) =>
    trail && idx > trail.from && idx <= trail.to;

  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-white/15 bg-zinc-950 p-4 text-white shadow-2xl">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(180,90,40,0.18),transparent_55%),radial-gradient(circle_at_85%_90%,rgba(60,80,120,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-2 rounded-lg border-2 border-dashed border-white/10" />

      <div className="relative">
        {/* Level signs */}
        <div className="mb-3 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.3em] text-white/60">
          <Sign label={t("board.signStart")} sub={levelTitle} />
          <div className="hidden flex-1 border-t-2 border-dotted border-white/15 sm:block" />
          <Sign
            label={nextLevelTitle ? t("board.signNextLevel") : t("board.signGoal")}
            sub={nextLevelTitle ?? t("board.signEnd")}
            align="right"
          />
        </div>

        <ol className="relative grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
          {squares.map((sq, idx) => {
            const isHere = idx === pos;
            const passed = idx < pos;
            const hidden = !isHere && !passed && sq.type !== "start" && sq.type !== "end";
            const tokensHere = players.filter((p) => p.position === idx && !p.finished);
            const isFlash = flashIndex === idx;
            const onTrail = inTrail(idx);
            const isWait = sq.type === "wait";
            const isDanger = sq.type === "danger";

            return (
              <li
                key={sq.id}
                className={[
                  "group relative aspect-square rounded-md border-2 p-2 transition-all duration-300",
                  "border-white/15 bg-zinc-900/80 text-white/90",
                  passed && "opacity-50",
                  isHere && !isFlash && "border-white scale-105 ring-2 ring-white/40",
                  isFlash && "tile-flash-red",
                  sq.type === "start" && "border-white/40 bg-zinc-800",
                  sq.type === "end" && "border-amber-300 bg-amber-900/40",
                  isWait && "border-amber-400/60 bg-amber-950/40",
                  isDanger && "border-red-700/60",
                ].filter(Boolean).join(" ")}
              >
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between text-[10px] uppercase tracking-widest opacity-70">
                    <span>{String(idx).padStart(2, "0")}</span>
                    <span className="text-right text-base leading-none">{typeIcon[sq.type]}</span>
                  </div>
                  <div className="min-h-0">
                    {hidden ? (
                      <div className="text-center font-serif text-lg opacity-30">?</div>
                    ) : (
                      <>
                        <div className="font-serif text-[13px] leading-tight">{sq.title}</div>
                        {sq.year && <div className="mt-0.5 text-[10px] opacity-60">{sq.year}</div>}
                        <div className="mt-0.5 text-[9px] uppercase tracking-wider opacity-55">
                          {t(`squareType.${sq.type}`)}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Trail footprints — pulse briefly on the fields just crossed */}
                  {onTrail && (
                    <span className="footprint-overlay pointer-events-none absolute inset-0 flex items-center justify-center text-2xl">
                      <span className="opacity-80">👣</span>
                    </span>
                  )}

                  {/* tokens */}
                  {tokensHere.length > 0 && (
                    <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 gap-1">
                      {tokensHere.map((p) => {
                        const s = symbolOf(p.symbol);
                        const isActive = p.id === currentPlayerId;
                        return (
                          <span
                            key={p.id}
                            title={p.name}
                            className={[
                              "token-move flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 bg-parchment shadow",
                              isActive ? "border-white ring-2 ring-white/60" : "border-white/40 opacity-80",
                            ].join(" ")}
                          >
                            <img
                              src={s.image}
                              alt={t(symbolLabelKey(s.key))}
                              className="h-full w-full object-cover"
                            />
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {isHere && current.hideTurns > 0 && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-2 py-0.5 text-[9px] uppercase tracking-wider text-black">
                      {t("board.hideBadge")}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex items-center justify-center">
          <div className="rounded-md border border-white/20 bg-zinc-900/70 px-3 py-1.5 text-center font-serif text-xs shadow-sm">
            <span className="text-white/60">{t("board.remainingPrefix")}</span>
            <span className="font-bold">{distanceToEnd}</span>
            <span className="text-white/60">
              {distanceToEnd === 1
                ? t("board.remainingFieldSingular")
                : t("board.remainingFieldPlural")}
            </span>
            <span className="font-bold">{nextLevelTitle ?? t("board.goalFallback")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sign({ label, sub, align = "left" }: { label: string; sub: string; align?: "left" | "right" }) {
  return (
    <div className={`rounded-md border border-white/20 bg-zinc-900/80 px-2.5 py-1 text-${align} shadow-sm`}>
      <div className="text-[9px] tracking-widest opacity-60">{label}</div>
      <div className="font-serif text-xs not-italic text-white/90">{sub}</div>
    </div>
  );
}
