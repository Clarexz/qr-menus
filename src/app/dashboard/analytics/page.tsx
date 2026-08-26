import { getMenu } from "@/lib/menu";
import { getMockAnalytics } from "@/lib/analytics";

export const dynamic = "force-dynamic";

export default async function DashboardAnalyticsPage() {
  const menu = await getMenu();
  const data = getMockAnalytics();
  const maxWeeklyViews = Math.max(...data.weeklyViews.map((d) => d.views));
  const maxTopItemViews = Math.max(...data.topItems.map((i) => i.views));

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="border-b border-line bg-card/50 px-6 pb-6 pt-8 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Métricas y Rendimiento
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
          Analíticas Detalladas
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          Comportamiento de clientes y rendimiento de platillos para {menu.business.name}.
        </p>
      </header>

      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-8">
        <div className="mb-8 rounded-2xl border border-dashed border-line bg-card px-4 py-3 text-sm text-ink-soft">
          💡 Estos números son de demostración. Muestran cómo se visualizará el tráfico y los platillos más consultados una vez recolectados los escaneos reales.
        </div>

        {/* Métricas Principales */}
        <section className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
              Escaneos totales
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-ink">{data.totalScans}</p>
            <p className="mt-1 text-xs text-ink-soft">Últimos 7 días</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
              Visitantes únicos
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-ink">{data.uniqueVisitors}</p>
            <p className="mt-1 text-xs text-ink-soft">Dispositivos individuales</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
              Tiempo promedio
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-ink">{data.avgTimeOnMenu}</p>
            <p className="mt-1 text-xs text-ink-soft">Por sesión de consulta</p>
          </div>
        </section>

        {/* Vistas por día */}
        <section className="mb-10">
          <h2 className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive">
            Vistas por día (Últimos 7 días)
            <span className="h-px flex-1 bg-line" />
          </h2>
          <div className="rounded-2xl border border-line bg-card p-5 sm:p-6 shadow-sm">
            <div className="flex items-end justify-between gap-2 sm:gap-4" style={{ height: 180 }}>
              {data.weeklyViews.map((d) => (
                <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-xs font-semibold text-ink-soft">{d.views}</span>
                  <div
                    className="w-full rounded-t-md bg-terracotta transition-all hover:bg-terracotta-dark"
                    style={{ height: `${(d.views / maxWeeklyViews) * 100}%`, minHeight: 6 }}
                  />
                  <span className="text-xs font-medium text-ink-soft">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Platillos más vistos */}
        <section>
          <h2 className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive">
            Ranking de platillos más vistos
            <span className="h-px flex-1 bg-line" />
          </h2>
          <div className="space-y-3">
            {data.topItems.map((item, idx) => (
              <div key={item.name} className="rounded-2xl border border-line bg-card p-4 sm:p-5 shadow-sm">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink">
                      {idx + 1}
                    </span>
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                  </div>
                  <p className="shrink-0 text-xs font-semibold text-olive">{item.views} vistas</p>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-olive"
                    style={{ width: `${(item.views / maxTopItemViews) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
