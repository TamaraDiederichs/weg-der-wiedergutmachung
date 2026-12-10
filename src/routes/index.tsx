import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/game/Game";
import { Intro } from "@/game/Intro";
import { useT } from "@/i18n";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Weg der Wiedergutmachung / Paths of Reparation — A Board Game of Remembrance" },
      {
        name: "description",
        content:
          "Digital prototype for 1–4 players on Holocaust remembrance and “reparation” — available in German and English.",
      },
      { property: "og:title", content: "Weg der Wiedergutmachung / Paths of Reparation" },
      {
        property: "og:description",
        content: "Three levels — persecution, the camp, “reparation”. Playable in German and English.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const t = useT();
  const [introDone, setIntroDone] = useState(false);

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white md:px-8 md:py-14">
      {!introDone && <Intro onFinish={() => setIntroDone(true)} />}

      <div className="relative mx-auto max-w-7xl">
        <div className="pointer-events-none absolute -inset-10 bg-[radial-gradient(circle_at_20%_10%,rgba(180,90,40,0.15),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(60,80,120,0.15),transparent_60%)]" />

        <header className="relative mb-10 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="text-[11px] uppercase tracking-[0.4em] text-amber-300/80">{t("header.eyebrow")}</div>
            <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              {t("header.titleLead")} <span className="text-white/60">{t("header.titleAccent")}</span>
            </h1>
          </div>
          <LanguageSwitcher />
        </header>

        <Game />

        <footer className="relative mt-16 border-t border-white/15 pt-6 text-xs text-white/50">
          <p className="max-w-2xl">{t("footer.note")}</p>
        </footer>
      </div>
    </main>
  );
}
