/** Horario de Soldier Wings Reynosa: Dom–Mié 12:00–23:00, Jue–Sáb 12:00–00:00. */
const TZ = "America/Matamoros";
const DAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function isOpenNow(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Sun";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const day = DAY_INDEX[weekday] ?? 0;
  const minutes = hour * 60 + minute;
  const closing = day >= 4 ? 24 * 60 : 23 * 60; // Jue–Sáb cierra a medianoche
  return minutes >= 12 * 60 && minutes < closing;
}
