import { LOCALES, useI18n } from "./index";

/**
 * Compact DE/EN toggle. Switching updates the whole UI instantly and keeps game state.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/50 p-1 backdrop-blur ${className}`}
      role="group"
      aria-label={t("language.label")}
    >
      {LOCALES.map((l) => {
        const active = l.code === locale;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLocale(l.code)}
            aria-pressed={active}
            title={t(`language.${l.code}`)}
            className={[
              "rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest transition-colors",
              active
                ? "bg-amber-300 text-black"
                : "text-white/70 hover:bg-white/10 hover:text-white",
            ].join(" ")}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}
