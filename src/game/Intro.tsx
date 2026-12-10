import { useEffect, useState } from "react";
import { useT } from "@/i18n";

interface Props {
  onFinish: () => void;
}

// Längere Sequenz (~25 s) mit weichen Cross-Fade-Übergängen. Die letzte Szene wartet auf „Start".
const SCENES = [
  { id: 1, dur: 4500 },
  { id: 2, dur: 4500 },
  { id: 3, dur: 4500 },
  { id: 4, dur: 5500 },
  { id: 5, dur: 5500 },
  // Final scene (id 6): wartet auf Start-Button — keine automatische Weiterleitung.
] as const;

export function Intro({ onFinish }: Props) {
  const t = useT();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const isFinal = sceneIdx >= SCENES.length;

  useEffect(() => {
    if (isFinal) return;
    const dur = SCENES[sceneIdx].dur;
    // Cross-fade: nach (dur - 600ms) starten wir das Ausblenden, dann Wechsel.
    const fadeAt = setTimeout(() => setFadingOut(true), Math.max(0, dur - 700));
    const swap = setTimeout(() => {
      setFadingOut(false);
      setSceneIdx((i) => i + 1);
    }, dur);
    return () => {
      clearTimeout(fadeAt);
      clearTimeout(swap);
    };
  }, [sceneIdx, isFinal]);

  const sceneId = isFinal ? 6 : SCENES[sceneIdx].id;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black text-white">
      <button
        onClick={onFinish}
        className="absolute right-4 top-4 z-30 rounded-md border border-white/30 bg-black/60 px-3 py-1.5 text-xs uppercase tracking-widest text-white/80 hover:bg-white/10"
      >
        {t("intro.skip")}
      </button>

      {/* Cross-fade Wrapper */}
      <div
        key={sceneId}
        className={[
          "absolute inset-0 transition-opacity duration-700 ease-in-out",
          fadingOut ? "opacity-0" : "opacity-100 scene-fade-in",
        ].join(" ")}
      >
        {sceneId === 1 && <Scene1 />}
        {sceneId === 2 && <Scene2 />}
        {sceneId === 3 && <Scene3 />}
        {sceneId === 4 && <Scene4 />}
        {sceneId === 5 && <Scene5 />}
        {sceneId === 6 && <SceneTitle onStart={onFinish} />}
      </div>

      {/* Progress */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex h-1 gap-1 p-1">
        {[...SCENES, { id: 6 }].map((s, i) => (
          <div
            key={s.id}
            className={[
              "h-full flex-1 rounded-full",
              i < sceneIdx ? "bg-white/70" : i === sceneIdx ? "bg-white/50 animate-pulse" : "bg-white/10",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

/* ============ Scene 1 — 1939 ============ */
function Scene1() {
  const t = useT();
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="xMidYMid slice">
        <path
          d="M120,200 Q180,140 260,160 Q320,120 400,160 Q460,140 520,180 Q600,160 660,220 Q680,280 620,340 Q540,360 480,340 Q420,380 360,360 Q280,400 220,360 Q160,340 140,280 Z"
          fill="none"
          stroke="#ff6b3d"
          strokeWidth="2"
          className="intro-flicker"
        />
        <g className="intro-flicker-slow">
          {[60,110,150,210,260,320,360,430,480,550,610,660].map((x,i) => (
            <rect key={x} x={x} y={330 + (i%3)*15} width={30 + (i%2)*15} height={130 - (i%3)*20} fill="#1a1a1a" />
          ))}
        </g>
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(255,90,30,0.4),transparent_60%)] intro-flicker-slow" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="font-serif text-7xl tracking-tight intro-fade-up md:text-9xl">{t("intro.scene1.title")}</div>
        <div className="mt-6 max-w-2xl text-lg italic text-white/80 intro-fade-up-late md:text-2xl">
          {t("intro.scene1.sub")}
        </div>
      </div>
    </div>
  );
}

/* ============ Scene 2 — Flucht ============ */
function Scene2() {
  const t = useT();
  return (
    <div className="relative h-full w-full bg-gradient-to-b from-zinc-900 to-zinc-950">
      <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full opacity-60" preserveAspectRatio="xMidYMid slice">
        <g stroke="#555" strokeWidth="3">
          <line x1="0" y1="380" x2="800" y2="380" />
          <line x1="0" y1="420" x2="800" y2="420" />
        </g>
        <g fill="#333">
          {Array.from({ length: 20 }).map((_, i) => (
            <rect key={i} x={i * 42} y="375" width="28" height="50" />
          ))}
        </g>
        <g className="intro-slide-in">
          <rect x="120" y="320" width="70" height="45" fill="#3a2a18" />
          <rect x="155" y="305" width="6" height="20" fill="#3a2a18" />
          <rect x="240" y="335" width="60" height="35" fill="#2a1a10" />
          <rect x="265" y="320" width="6" height="18" fill="#2a1a10" />
          <rect x="350" y="315" width="80" height="50" fill="#4a3a25" />
          <rect x="385" y="298" width="6" height="22" fill="#4a3a25" />
        </g>
        <g fill="#1a1a1a" className="intro-walk">
          {[500, 540, 580, 620, 660].map((x, i) => (
            <g key={x} transform={`translate(${x},${280 + (i % 2) * 10})`}>
              <circle cx="0" cy="0" r="9" />
              <rect x="-7" y="9" width="14" height="40" />
              <rect x="-7" y="49" width="6" height="25" />
              <rect x="1" y="49" width="6" height="25" />
            </g>
          ))}
        </g>
      </svg>
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="font-serif text-5xl tracking-tight intro-fade-up md:text-7xl">
          {t("intro.scene2.lead")} <span className="text-white/60">{t("intro.scene2.mid")}</span> {t("intro.scene2.tail")}
        </div>
        <div className="mt-6 max-w-2xl text-base italic text-white/70 intro-fade-up-late md:text-xl">
          {t("intro.scene2.sub")}
        </div>
      </div>
    </div>
  );
}

/* ============ Scene 3 — Mittendrin ============ */
function Scene3() {
  const t = useT();
  return (
    <div className="relative h-full w-full bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(60,60,80,0.5),transparent_70%)]" />
      <div className="absolute inset-0 intro-darken" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="font-serif text-5xl tracking-tight intro-fade-up md:text-7xl">
          {t("intro.scene3.title")}
        </div>
        <div className="mt-6 max-w-2xl text-base italic text-white/70 intro-fade-up-late md:text-xl">
          {t("intro.scene3.sub")}
        </div>
      </div>
    </div>
  );
}

/* ============ Scene 4 — Fußspuren ============ */
function Scene4() {
  const t = useT();
  // Footprints along a curved line beneath the text.
  const steps = Array.from({ length: 14 });
  return (
    <div className="relative h-full w-full bg-zinc-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(140,60,40,0.18),transparent_70%)]" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="font-serif text-4xl tracking-tight intro-fade-up md:text-6xl">
          {t("intro.scene4.title")}
        </div>
        <div className="mt-6 max-w-2xl text-base italic text-white/70 intro-fade-up-late md:text-xl">
          {t("intro.scene4.sub")}
        </div>

        {/* Fußspur unter dem Text */}
        <div className="relative mt-14 h-28 w-full max-w-3xl">
          {steps.map((_, i) => {
            const t = i / (steps.length - 1);
            const left = `${t * 100}%`;
            const top = `${Math.sin(t * Math.PI) * 40}px`;
            const rotate = `${(t - 0.5) * 35}deg`;
            return (
              <span
                key={i}
                className="footprint-step absolute text-3xl"
                style={{
                  left,
                  top,
                  transform: `translate(-50%, 0) rotate(${rotate})`,
                  animationDelay: `${i * 250}ms`,
                  opacity: 0,
                }}
              >
                👣
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============ Scene 5 — Würfel ============ */
function Scene5() {
  const t = useT();
  return (
    <div className="relative h-full w-full bg-zinc-950">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="intro-dice-roll flex h-32 w-32 items-center justify-center rounded-2xl border-4 border-white bg-parchment font-serif text-7xl text-black shadow-2xl md:h-44 md:w-44 md:text-8xl">
          4
        </div>
      </div>
      <div className="relative z-10 flex h-full flex-col items-end justify-end px-8 pb-20 text-right md:pb-28">
        <div className="font-serif text-3xl tracking-tight intro-fade-up md:text-5xl">
          {t("intro.scene5.title")}
        </div>
        <div className="mt-3 max-w-md text-base italic text-white/70 intro-fade-up-late md:text-xl">
          {t("intro.scene5.sub")}
        </div>
      </div>
    </div>
  );
}

/* ============ Scene 6 — Titel + Start ============ */
function SceneTitle({ onStart }: { onStart: () => void }) {
  const t = useT();
  return (
    <div className="relative h-full w-full bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(180,90,40,0.25),transparent_70%)]" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="text-[11px] uppercase tracking-[0.5em] text-white/60 intro-fade-up">
          {t("intro.final.eyebrow")}
        </div>
        <h1 className="mt-4 font-serif text-5xl leading-tight intro-title-zoom md:text-8xl">
          {t("intro.final.titleLine1")}<br />{t("intro.final.titleLine2")}
        </h1>
        <button
          onClick={onStart}
          className="mt-12 rounded-md border-2 border-white bg-white px-10 py-3 font-serif text-xl text-black shadow-2xl transition-all hover:scale-105 hover:bg-amber-100 intro-fade-up-late"
        >
          {t("intro.final.start")}
        </button>
      </div>
    </div>
  );
}
