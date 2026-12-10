import { useRef, useState } from "react";
import type { EventCard, InfoCard, StatDelta } from "./types";
import { useLevels } from "./content";
import { GameBoard } from "./GameBoard";
import { EventDialog } from "./EventDialog";
import { PlayerSetup } from "./PlayerSetup";
import { Outro } from "./Outro";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { type Player, INITIAL_STATS, symbolLabelKey, symbolOf } from "./players";
import { useT } from "@/i18n";

interface LogEntry {
  playerId: number;
  playerName: string;
  level: number;
  squareTitle: string;
  choice: string;
  note: string;
}

type Phase = "setup" | "playing";

export function Game() {
  const t = useT();
  const LEVELS = useLevels();
  const [phase, setPhase] = useState<Phase>("setup");
  const [players, setPlayers] = useState<Player[]>([]);
  const [turnIdx, setTurnIdx] = useState(0);
  const [dice, setDice] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const [moving, setMoving] = useState(false);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [eventOpen, setEventOpen] = useState(false);
  const [eventCard, setEventCard] = useState<EventCard | null>(null);
  const [eventLabel, setEventLabel] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [infoOpen, setInfoOpen] = useState(false);
  const [infoCard, setInfoCard] = useState<InfoCard | null>(null);
  const [infoLabel, setInfoLabel] = useState("");
  const [skipNotice, setSkipNotice] = useState<string | null>(null);
  const [flashIdx, setFlashIdx] = useState<number | null>(null);
  const [trail, setTrail] = useState<{ from: number; to: number } | null>(null);
  const playersRef = useRef(players);
  playersRef.current = players;

  const current = players[turnIdx];
  const level = current ? LEVELS[current.levelIdx] : LEVELS[0];
  const lastIdx = level.squares.length - 1;
  const atEndOfLevel = current ? current.position >= lastIdx : false;
  const allFinished = players.length > 0 && players.every((p) => p.finished);

  const startGame = (setup: Player[]) => {
    setPlayers(setup);
    setPhase("playing");
    setTurnIdx(0);
    setLog([]);
    setDice(null);
    setSkipNotice(null);
  };

  const nextTurn = (updated: Player[]) => {
    if (updated.every((p) => p.finished)) return;
    let i = (turnIdx + 1) % updated.length;
    let safety = 0;
    while (updated[i].finished && safety < updated.length) {
      i = (i + 1) % updated.length;
      safety++;
    }
    setTurnIdx(i);
    setDice(null);
  };

  const updatePlayer = (id: number, patch: Partial<Player>): Player[] => {
    const next = playersRef.current.map((p) => (p.id === id ? { ...p, ...patch } : p));
    playersRef.current = next;
    setPlayers(next);
    return next;
  };

  const triggerSquare = (player: Player, idx: number) => {
    const lvl = LEVELS[player.levelIdx];
    const sq = lvl.squares[idx];
    if (sq.info) {
      setInfoCard(sq.info);
      setInfoLabel(`${lvl.title} · ${t("infoDialog.waitLabel")}`);
      setInfoOpen(true);
      return;
    }
    if (sq.card) {
      setEventCard(sq.card);
      setEventLabel(`${lvl.title} · ${t(`squareType.${sq.type}`)}${sq.year ? " · " + sq.year : ""}`);
      setEventTitle(sq.title);
      setEventOpen(true);
    }
  };

  // Step-by-step movement
  const animateMove = (player: Player, target: number) => {
    setMoving(true);
    const from = player.position;
    setTrail({ from, to: target });
    let step = from;
    const tick = () => {
      step += 1;
      const updated = updatePlayer(player.id, { position: step });
      if (step < target) {
        setTimeout(tick, 220);
      } else {
        setFlashIdx(step);
        setTimeout(() => setFlashIdx(null), 700);
        setTimeout(() => setTrail(null), 900);
        setMoving(false);
        const updatedPlayer = updated.find((p) => p.id === player.id)!;
        triggerSquare(updatedPlayer, step);
        const sq = LEVELS[updatedPlayer.levelIdx].squares[step];
        if (!sq.card && !sq.info) {
          setTimeout(() => nextTurn(updated), 600);
        }
      }
    };
    setTimeout(tick, 220);
  };

  const handleRoll = () => {
    if (!current || eventOpen || infoOpen || rolling || moving || allFinished) return;
    if (current.hideTurns > 0) {
      const updated = updatePlayer(current.id, { hideTurns: current.hideTurns - 1 });
      setSkipNotice(t("actions.skipNotice", { name: current.name }));
      setTimeout(() => {
        setSkipNotice(null);
        nextTurn(updated);
      }, 1200);
      return;
    }
    if (atEndOfLevel) return;

    setRolling(true);
    let ticks = 0;
    const interval = setInterval(() => {
      setDice(1 + Math.floor(Math.random() * 4));
      ticks++;
      if (ticks > 10) {
        clearInterval(interval);
        const roll = 1 + Math.floor(Math.random() * 4);
        setDice(roll);
        setRolling(false);
        const target = Math.min(lastIdx, current.position + roll);
        if (target === current.position) {
          setTimeout(() => nextTurn(players), 500);
        } else {
          animateMove(current, target);
        }
      }
    }, 80);
  };

  const handleResolve = (
    delta: StatDelta,
    note: string,
    choiceLabel: string,
    opts: { setback?: number; fatal?: string; hide?: number; reparation?: { form: string; trigger: string } },
  ) => {
    if (!current) return;
    const newStats = {
      hoffnung: clamp(current.stats.hoffnung + (delta.hoffnung ?? 0)),
      mut: clamp(current.stats.mut + (delta.mut ?? 0)),
      vertrauen: clamp(current.stats.vertrauen + (delta.vertrauen ?? 0)),
      wiedergutmachung: Math.max(0, current.stats.wiedergutmachung + (delta.wiedergutmachung ?? 0)),
    };
    let patch: Partial<Player> = { stats: newStats };
    if (opts.fatal) patch = { ...patch, finished: true, ending: opts.fatal };
    else if (opts.setback) {
      const back = opts.setback >= 99 ? 0 : Math.max(0, current.position - opts.setback);
      patch = { ...patch, position: back };
    }
    if (opts.hide) patch = { ...patch, hideTurns: (current.hideTurns ?? 0) + opts.hide };
    if (opts.reparation) {
      patch = {
        ...patch,
        reparations: [
          ...current.reparations,
          { form: opts.reparation.form, trigger: opts.reparation.trigger, level: level.id },
        ],
      };
    }
    const updated = updatePlayer(current.id, patch);
    setLog((l) => [
      { playerId: current.id, playerName: current.name, level: level.id, squareTitle: eventTitle, choice: choiceLabel, note },
      ...l,
    ]);
    setEventOpen(false);
    setEventCard(null);
    setTimeout(() => nextTurn(updated), 200);
  };

  const handleInfoClose = () => {
    if (!current) return;
    // Pause field: automatically skips one turn.
    const updated = updatePlayer(current.id, { hideTurns: (current.hideTurns ?? 0) + 1 });
    setInfoOpen(false);
    setInfoCard(null);
    setTimeout(() => nextTurn(updated), 200);
  };

  const advanceLevel = () => {
    if (!current) return;
    if (current.levelIdx >= LEVELS.length - 1) {
      updatePlayer(current.id, { finished: true });
      return;
    }
    const updated = updatePlayer(current.id, { levelIdx: current.levelIdx + 1, position: 0 });
    nextTurn(updated);
  };

  const reset = () => {
    setPhase("setup");
    setPlayers([]);
    setTurnIdx(0);
    setDice(null);
    setLog([]);
    setSkipNotice(null);
  };

  const tierFor = (points: number) => {
    const key =
      points > 40 ? "t6" : points >= 26 ? "t5" : points >= 16 ? "t4" : points >= 11 ? "t3" : points >= 5 ? "t2" : points >= 1 ? "t1" : "t0";
    return {
      range: t(`tiers.${key}.range`),
      title: t(`tiers.${key}.title`),
      text: t(`tiers.${key}.text`),
      dm: t(`tiers.${key}.dm`),
    };
  };

  if (phase === "setup") return <PlayerSetup onStart={startGame} />;

  const sym = symbolOf(current.symbol);
  const symLabel = t(symbolLabelKey(sym.key));
  const currentSquare = level.squares[current.position];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <HudCard label={t("hud.turn")} className="col-span-1">
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 bg-parchment shadow-inner"
              style={{ borderColor: sym.color }}
            >
              <img src={sym.image} alt={symLabel} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-serif text-base">{current.name}</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{symLabel}</div>
            </div>
          </div>
        </HudCard>

        <HudCard label={t("hud.currentField")} className="col-span-2">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{level.title}</div>
            <div className="font-serif text-base leading-tight">{currentSquare.title}</div>
            {currentSquare.year && <div className="text-[10px] text-muted-foreground">{currentSquare.year}</div>}
          </div>
        </HudCard>

        <HudCard label={t("hud.reparations")} className="col-span-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-3xl">{current.stats.wiedergutmachung}</span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{t("hud.points")}</span>
          </div>
        </HudCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <GameBoard
          squares={level.squares}
          players={players}
          currentPlayerId={current.id}
          levelTitle={level.title}
          nextLevelTitle={LEVELS[current.levelIdx + 1]?.title}
          flashIndex={flashIdx}
          trail={trail}
        />

        <aside className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <HudCard label={t("hud.players")} className="col-span-1">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl">{players.length}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  {players.length === 1 ? t("hud.singlePlayer") : t("hud.inGame")}
                </span>
              </div>
            </HudCard>

            <HudCard label={t("hud.dice")} className="col-span-1">
              <div className="flex items-center gap-3">
                <Dice3D value={dice} rolling={rolling} />
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{t("hud.diceRange")}</div>
              </div>
            </HudCard>
          </div>

          <HudCard label={t("hud.action")}>
            {allFinished ? (
              <Button onClick={reset} className="w-full bg-foreground text-background hover:bg-foreground/90">
                {t("actions.restart")}
              </Button>
            ) : current.finished ? (
              <div className="text-xs text-muted-foreground">
                {t("actions.playerFinished", { name: current.name })}
                <Button size="sm" variant="outline" className="ml-2" onClick={() => nextTurn(players)}>
                  {t("actions.nextPlayer")}
                </Button>
              </div>
            ) : current.hideTurns > 0 ? (
              <Button onClick={handleRoll} className="w-full bg-stone text-foreground hover:bg-stone/80">
                {skipNotice ? skipNotice : t("actions.hideTurn", { name: current.name })}
              </Button>
            ) : atEndOfLevel ? (
              current.levelIdx < LEVELS.length - 1 ? (
                <Button onClick={advanceLevel} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  {t("actions.advanceTo", { level: LEVELS[current.levelIdx + 1].title })}
                </Button>
              ) : (
                <Button onClick={advanceLevel} className="w-full bg-foreground text-background">
                  {t("actions.finishGame", { name: current.name })}
                </Button>
              )
            ) : (
              <Button
                onClick={handleRoll}
                disabled={eventOpen || infoOpen || rolling || moving}
                className="w-full bg-foreground text-background hover:bg-foreground/90"
              >
                {rolling
                  ? t("actions.rolling")
                  : moving
                    ? t("actions.moving")
                    : t("actions.roll", { name: current.name })}
              </Button>
            )}
          </HudCard>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="text-[10px] uppercase tracking-[0.3em] text-accent">{t("hud.figures")}</div>
            <ul className="mt-2 space-y-2">
              {players.map((p) => {
                const s = symbolOf(p.symbol);
                const isMe = p.id === current.id;
                return (
                  <li
                    key={p.id}
                    className={[
                      "flex items-center gap-2 rounded-md border p-2 text-sm",
                      isMe ? "border-foreground bg-parchment" : "border-border bg-background/50",
                      p.finished ? "opacity-60" : "",
                    ].join(" ")}
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border bg-card"
                      style={{ borderColor: s.color }}
                    >
                      <img
                        src={s.image}
                        alt={t(symbolLabelKey(s.key))}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{p.name}</div>
                      <div className="text-[10px] text-muted-foreground">
                        {t("tokens.status", { level: p.levelIdx + 1, position: p.position })}
                        {p.hideTurns > 0 ? t("tokens.hiding") : ""}
                        {p.finished ? t("tokens.finished") : ""}
                      </div>
                    </div>
                    <div className="text-right text-xs">
                      <div className="font-serif">{p.stats.wiedergutmachung}</div>
                      <div className="text-[9px] uppercase tracking-widest text-muted-foreground">
                        {t("hud.wgShort")}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>

      <section className="rounded-xl border border-border bg-card p-5">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-serif text-lg">{t("log.title")}</h2>
          <span className="text-xs text-muted-foreground">{t("log.count", { count: log.length })}</span>
        </div>
        {log.length === 0 ? (
          <p className="text-sm italic text-muted-foreground">{t("log.empty")}</p>
        ) : (
          <ul className="space-y-3">
            {log.map((entry, i) => {
              const p = players.find((pl) => pl.id === entry.playerId);
              const s = p ? symbolOf(p.symbol) : null;
              return (
                <li key={i} className="border-l-2 border-accent/60 pl-4">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-accent">
                    {s && (
                      <span className="inline-flex h-5 w-5 overflow-hidden rounded-full border border-foreground/30 align-middle">
                        <img
                          src={s.image}
                          alt={t(symbolLabelKey(s.key))}
                          className="h-full w-full object-cover"
                        />
                      </span>
                    )}
                    <span>{entry.playerName}</span>
                    <span className="text-muted-foreground">{t("log.level", { level: entry.level })}</span>
                  </div>
                  <div className="font-serif text-base">{entry.squareTitle}</div>
                  <div className="text-sm text-foreground">→ {entry.choice}</div>
                  <div className="mt-1 text-xs italic text-muted-foreground">{entry.note}</div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <EventDialog
        open={eventOpen}
        card={eventCard}
        squareLabel={eventLabel}
        playerLabel={current?.name ?? ""}
        onResolve={handleResolve}
      />

      <InfoDialog
        open={infoOpen}
        card={infoCard}
        label={infoLabel}
        playerLabel={current?.name ?? ""}
        onClose={handleInfoClose}
      />

      {allFinished && <Outro players={players} tierFor={tierFor} onReset={reset} />}
    </div>
  );
}

/* ============ 3D dice ============ */
function Dice3D({ value, rolling }: { value: number | null; rolling: boolean }) {
  const v = value ?? 1;
  const FACE_ROT: Record<number, string> = {
    1: "rotateY(0deg) rotateX(0deg)",
    2: "rotateY(-90deg) rotateX(0deg)",
    3: "rotateY(180deg) rotateX(0deg)",
    4: "rotateY(90deg) rotateX(0deg)",
  };
  const transform = rolling ? undefined : FACE_ROT[v];
  return (
    <div className="dice3d-scene">
      <div
        className={["dice3d-cube", rolling ? "dice3d-rolling" : ""].join(" ")}
        style={transform ? { transform } : undefined}
      >
        <div className="dice3d-face dice3d-front">1</div>
        <div className="dice3d-face dice3d-right">2</div>
        <div className="dice3d-face dice3d-back">3</div>
        <div className="dice3d-face dice3d-left">4</div>
        <div className="dice3d-face dice3d-top">·</div>
        <div className="dice3d-face dice3d-bottom">·</div>
      </div>
    </div>
  );
}

/* ============ Info dialog (pause field) ============ */
function InfoDialog({
  open,
  card,
  label,
  playerLabel,
  onClose,
}: {
  open: boolean;
  card: InfoCard | null;
  label: string;
  playerLabel: string;
  onClose: () => void;
}) {
  const t = useT();
  if (!card) return null;
  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="max-w-xl border-amber-600/40 bg-zinc-950 text-white font-serif"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-amber-300/80">
            <span>{label}</span>
            <span className="text-white/60">{playerLabel}</span>
          </div>
          <DialogTitle className="text-2xl">{card.title}</DialogTitle>
          <DialogDescription className="font-sans text-sm leading-relaxed text-white/80">
            {card.text}
            {card.source && <div className="mt-3 italic text-white/60">— {card.source}</div>}
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-md border-l-4 border-amber-400 bg-white/5 p-3 font-sans text-xs italic text-white/70">
          {t("infoDialog.note")}
        </div>
        <DialogFooter>
          <Button onClick={onClose} className="bg-white text-black hover:bg-white/90">
            {t("infoDialog.confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function clamp(n: number) {
  return Math.max(0, Math.min(10, n));
}

function HudCard({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border bg-card p-3 shadow-sm ${className}`}>
      <div className="mb-1 text-[10px] uppercase tracking-[0.3em] text-accent">{label}</div>
      {children}
    </div>
  );
}

export const _INITIAL_STATS = INITIAL_STATS;
