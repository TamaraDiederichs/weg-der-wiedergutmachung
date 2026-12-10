import { useEffect, useState } from "react";
import type { Player } from "./players";
import { symbolLabelKey, symbolOf } from "./players";
import { useOutroQuotes } from "./content";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";

interface Props {
  players: Player[];
  tierFor: (n: number) => { range: string; title: string; text: string; dm: string };
  onReset: () => void;
}

type Phase = "darken" | "scenes" | "points" | "reparations" | "quotes" | "end";

export function Outro({ players, tierFor, onReset }: Props) {
  const t = useT();
  const quotes = useOutroQuotes();
  const [phase, setPhase] = useState<Phase>("darken");
  const [sceneIdx, setSceneIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  // Phase orchestration
  useEffect(() => {
    if (phase === "darken") {
      const timer = setTimeout(() => setPhase("scenes"), 1800);
      return () => clearTimeout(timer);
    }
    if (phase === "scenes") {
      const timer = setTimeout(() => {
        if (sceneIdx < 2) setSceneIdx((i) => i + 1);
        else setPhase("points");
      }, 3500);
      return () => clearTimeout(timer);
    }
    if (phase === "points") {
      const timer = setTimeout(() => setPhase("reparations"), 7000);
      return () => clearTimeout(timer);
    }
    if (phase === "reparations") {
      const timer = setTimeout(() => setPhase("quotes"), 9000);
      return () => clearTimeout(timer);
    }
    if (phase === "quotes") {
      const timer = setTimeout(() => {
        if (quoteIdx < quotes.length - 1) setQuoteIdx((i) => i + 1);
        else setPhase("end");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [phase, sceneIdx, quoteIdx, quotes.length]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black text-white outro-fade-in">
      {phase === "darken" && (
        <div className="flex h-screen items-center justify-center">
          <div className="font-serif text-2xl tracking-[0.4em] opacity-60 intro-fade-up">…</div>
        </div>
      )}

      {phase === "scenes" && <OutroScene idx={sceneIdx} />}

      {phase === "points" && (
        <div className="mx-auto max-w-4xl px-6 py-16 outro-fade-in">
          <div className="text-[11px] uppercase tracking-[0.4em] text-amber-300/80 intro-fade-up">
            {t("outro.pointsEyebrow")}
          </div>
          <h2 className="mt-3 font-serif text-4xl leading-tight intro-fade-up md:text-5xl">
            {t("outro.pointsTitle")}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {players.map((p, i) => {
              const s = symbolOf(p.symbol);
              const tier = tierFor(p.stats.wiedergutmachung);
              return (
                <div
                  key={p.id}
                  className="rounded-xl border border-white/15 bg-white/5 p-5 intro-fade-up-late"
                  style={{ animationDelay: `${i * 250}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 bg-parchment"
                      style={{ borderColor: s.color }}
                    >
                      <img
                        src={s.image}
                        alt={t(symbolLabelKey(s.key))}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-lg">{p.name}</div>
                      <div className="text-[10px] uppercase tracking-widest text-white/60">
                        {t(symbolLabelKey(s.key))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-serif text-4xl">{p.stats.wiedergutmachung}</div>
                      <div className="text-[10px] uppercase tracking-widest text-white/60">
                        {t("outro.points")}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-white/10 pt-3">
                    <div className="text-[10px] uppercase tracking-[0.3em] text-amber-300/80">{tier.range}</div>
                    <div className="font-serif text-xl">{tier.title}</div>
                    <div className="mt-2 text-sm text-white/80">{tier.text}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {phase === "reparations" && (
        <div className="mx-auto max-w-4xl px-6 py-16 outro-fade-in">
          <div className="text-[11px] uppercase tracking-[0.4em] text-amber-300/80 intro-fade-up">
            {t("outro.reparationsEyebrow")}
          </div>
          <h2 className="mt-3 font-serif text-4xl leading-tight intro-fade-up md:text-5xl">
            {t("outro.reparationsTitle")}
          </h2>
          <div className="mt-10 space-y-6">
            {players.map((p, i) => {
              const tier = tierFor(p.stats.wiedergutmachung);
              const s = symbolOf(p.symbol);
              return (
                <div
                  key={p.id}
                  className="rounded-xl border border-white/15 bg-white/5 p-5 intro-fade-up-late"
                  style={{ animationDelay: `${i * 250}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 bg-parchment"
                      style={{ borderColor: s.color }}
                    >
                      <img
                        src={s.image}
                        alt={t(symbolLabelKey(s.key))}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div className="font-serif text-lg">{p.name}</div>
                    <div className="ml-auto rounded-md border border-amber-300/50 bg-amber-900/30 px-3 py-1 font-serif text-lg">
                      {tier.dm}
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="text-[10px] uppercase tracking-[0.3em] text-amber-300/80">
                      {t("outro.collected")}
                    </div>
                    {p.reparations.length === 0 ? (
                      <p className="mt-1 text-sm italic text-white/60">{t("outro.noneCollected")}</p>
                    ) : (
                      <ul className="mt-2 space-y-2">
                        {p.reparations.map((r, j) => (
                          <li key={j} className="rounded-md border-l-4 border-amber-300 bg-white/5 p-3 text-sm">
                            <div className="font-serif text-base font-semibold">{r.form}</div>
                            <div className="mt-0.5 text-[10px] uppercase tracking-widest text-white/60">
                              {t("outro.eventFieldLevel", { level: r.level })}
                            </div>
                            <div className="mt-1 text-xs italic text-white/80">{r.trigger}</div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {phase === "quotes" && (
        <div className="flex h-screen items-center justify-center bg-black px-6">
          <div key={quoteIdx} className="max-w-3xl text-center outro-quote">
            <p className="font-serif text-2xl leading-snug md:text-4xl">{quotes[quoteIdx].text}</p>
            <p className="mt-6 text-sm uppercase tracking-[0.4em] text-white/60">
              — {quotes[quoteIdx].source}
            </p>
          </div>
        </div>
      )}

      {phase === "end" && (
        <div className="flex h-screen flex-col items-center justify-center gap-8 bg-black px-6 text-center outro-fade-in">
          <div className="text-[11px] uppercase tracking-[0.5em] text-white/60">{t("outro.endEyebrow")}</div>
          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            {t("outro.endLine1")}
            <br />
            {t("outro.endLine2")}
          </h2>
          <Button onClick={onReset} className="mt-6 bg-white text-black hover:bg-white/90">
            {t("outro.restart")}
          </Button>
        </div>
      )}

      {phase !== "end" && (
        <button
          onClick={onReset}
          className="absolute right-4 top-4 z-20 rounded-md border border-white/30 bg-black/60 px-3 py-1.5 text-xs uppercase tracking-widest text-white/70 hover:bg-white/10"
        >
          {t("outro.skip")}
        </button>
      )}
    </div>
  );
}

function OutroScene({ idx }: { idx: number }) {
  const t = useT();
  const key = `outro.scene${idx + 1}`;
  return (
    <div className="relative h-screen w-full bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(180,90,40,0.18),transparent_70%)]" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="font-serif text-5xl tracking-tight intro-fade-up md:text-7xl">{t(`${key}.title`)}</div>
        <div className="mt-6 max-w-2xl text-base italic text-white/70 intro-fade-up-late md:text-xl">
          {t(`${key}.sub`)}
        </div>
      </div>
    </div>
  );
}
