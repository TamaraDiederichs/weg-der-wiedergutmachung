import { useState, useEffect } from "react";
import type { EventCard, StatDelta } from "./types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useT } from "@/i18n";

interface Props {
  open: boolean;
  card: EventCard | null;
  squareLabel: string;
  playerLabel: string;
  onResolve: (
    delta: StatDelta,
    note: string,
    choiceLabel: string,
    opts: { setback?: number; fatal?: string; hide?: number; reparation?: { form: string; trigger: string } },
  ) => void;
}

const STAT_META: Record<keyof StatDelta, { color: string }> = {
  hoffnung: { color: "bg-memory" },
  mut: { color: "bg-reparation" },
  vertrauen: { color: "bg-reflection" },
  wiedergutmachung: { color: "bg-history" },
};

export function EventDialog({ open, card, squareLabel, playerLabel, onResolve }: Props) {
  const t = useT();
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    if (!open) setPicked(null);
  }, [open, card]);

  if (!card) return null;
  const choice = picked !== null ? card.choices[picked] : null;

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="max-w-xl border-border bg-card font-serif"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-accent">
            <span>{squareLabel}</span>
            <span className="text-muted-foreground">{playerLabel}</span>
          </div>
          <DialogTitle className="text-2xl">{card.title}</DialogTitle>
          <DialogDescription className="font-sans text-sm leading-relaxed text-muted-foreground">
            {card.text}
            {card.source && <div className="mt-2 italic opacity-70">— {card.source}</div>}
          </DialogDescription>
        </DialogHeader>

        {!choice ? (
          <div className="space-y-3 py-2">
            <p className="font-sans text-sm font-medium text-foreground">{card.question}</p>
            <div className="grid gap-2">
              {card.choices.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setPicked(i)}
                  className="rounded-md border border-border bg-background/50 p-3 text-left font-sans text-sm transition-colors hover:border-accent hover:bg-accent/10"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            <div className="rounded-md border-l-4 border-accent bg-muted/50 p-4 font-sans text-sm italic leading-relaxed">
              {choice.note}
            </div>
            <div className="flex flex-wrap gap-2 font-sans text-xs">
              {(Object.keys(STAT_META) as (keyof StatDelta)[]).map((k) => {
                const v = choice.delta[k];
                if (!v) return null;
                const meta = STAT_META[k];
                const sign = v > 0 ? "+" : "";
                return (
                  <span
                    key={k}
                    className={`inline-flex items-center gap-1.5 rounded-full ${meta.color} px-3 py-1 text-background`}
                  >
                    <span className="opacity-80">{t(`eventDialog.stats.${k}`)}</span>
                    <span className="font-semibold">{sign}{v}</span>
                  </span>
                );
              })}
              {choice.hide && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-stone px-3 py-1 text-foreground">
                  {choice.hide > 1
                    ? t("eventDialog.hideMany", { count: choice.hide })
                    : t("eventDialog.hideOne")}
                </span>
              )}
              {choice.setback && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive px-3 py-1 text-destructive-foreground">
                  {t("eventDialog.setback")}
                </span>
              )}
              {choice.fatal && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1 text-background">
                  {t("eventDialog.fatal")}
                </span>
              )}
              {choice.reparation && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-accent-foreground">
                  {t("eventDialog.reparationBadge", { form: choice.reparation.form })}
                </span>
              )}
            </div>
            {choice.reparation && (
              <div className="rounded-md border border-accent/40 bg-accent/10 p-3 font-sans text-xs leading-relaxed">
                <div className="text-[10px] uppercase tracking-[0.25em] text-accent">
                  {t("eventDialog.eventField")}
                </div>
                <div className="mt-1 italic">{choice.reparation.trigger}</div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-accent">
                  {t("eventDialog.furtherForm")}
                </div>
                <div className="mt-1 font-semibold">{choice.reparation.form}</div>
              </div>
            )}
            <DialogFooter>
              <Button
                onClick={() =>
                  onResolve(choice.delta, choice.note, choice.label, {
                    setback: choice.setback,
                    fatal: choice.fatal,
                    hide: choice.hide,
                    reparation: choice.reparation,
                  })
                }
                className="bg-foreground text-background hover:bg-foreground/90"
              >
                {t("eventDialog.continue")}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
