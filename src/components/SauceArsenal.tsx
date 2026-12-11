import type { MenuData } from "@/lib/menu";

function Chili({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${filled ? "text-sw-orange" : "text-sw-line"}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18 3c1.7 0 3 1 3 2.5 0 1-1 1.5-1.8 1.5C18 17 12 21 4 20.5c-.8 0-1.2-.8-.7-1.4C8 13 8 9 11.5 6.5 13 5.5 14 4 15 3.5c1-.4 2.2-.5 3-.5z" />
    </svg>
  );
}

const HEAT_LABEL = ["", "Suave", "Medio", "Picante", "Muy picante", "Extremo"];

export default function SauceArsenal({
  sauces,
}: {
  sauces: NonNullable<MenuData["business"]["sauces"]>;
}) {
  if (!sauces.length) return null;
  return (
    <section id="arsenal-salsas" className="scroll-mt-32 py-6" aria-labelledby="arsenal-title">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-6 w-1.5 rounded-sm bg-sw-hazard" aria-hidden="true" />
        <h2
          id="arsenal-title"
          className="font-condensed text-2xl font-extrabold uppercase tracking-wider text-sw-text"
        >
          Arsenal de salsas
        </h2>
        <span className="h-px flex-1 bg-sw-line" aria-hidden="true" />
      </div>
      <ul className="grid grid-cols-2 gap-2.5">
        {sauces.map((s) => {
          const heat = Math.min(5, Math.max(1, Math.round(s.heat)));
          const extreme = heat === 5;
          return (
            <li
              key={s.name}
              className={`camo flex min-h-[64px] flex-col justify-between gap-1.5 rounded-lg border bg-sw-card p-3 ${
                extreme ? "border-sw-orange" : "border-sw-line"
              }`}
            >
              <span className="font-condensed text-base font-bold uppercase leading-tight tracking-wide text-sw-text">
                {s.name}
              </span>
              <span className="flex items-center justify-between gap-2">
                <span className="flex" role="img" aria-label={`Picor ${heat} de 5: ${HEAT_LABEL[heat]}`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Chili key={n} filled={n <= heat} />
                  ))}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-wide text-sw-muted">
                  {HEAT_LABEL[heat]}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-sw-muted">
        Elige tus salsas según el tamaño de tu orden. Pídelas bañadas o al lado.
      </p>
    </section>
  );
}
