import Link from "next/link";
import { getMenu } from "@/lib/menu";
import { getMockAnalytics } from "@/lib/analytics";
import { getMenuUrl } from "@/lib/site";
import QrCard from "@/components/QrCard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const menu = await getMenu();
  const url = await getMenuUrl();
  const analytics = getMockAnalytics();

  const totalItems = menu.categories.reduce((acc, cat) => acc + cat.items.length, 0);
  const availableItems = menu.categories.reduce(
    (acc, cat) => acc + cat.items.filter((i) => i.available).length,
    0
  );
  const activeCategories = menu.categories.filter((c) => c.available !== false).length;
  const maxWeeklyViews = Math.max(...analytics.weeklyViews.map((d) => d.views));

  return (
    <main className="min-h-screen pb-24">
      {/* Header Superior */}
      <header className="border-b border-line bg-card/50 px-6 pb-6 pt-8 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Inicio · Resumen Ejecutivo
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
              {menu.business.name}
            </h1>
            <p className="mt-1 text-sm text-ink-soft">
              {menu.business.tagline || "Panel de control en tiempo real del menú digital"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/dashboard/menu"
              className="flex items-center gap-2 rounded-xl bg-terracotta px-4 py-2.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Editar Menú
            </Link>
            <a
              href="/menu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Ver Menú ↗
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-8 space-y-8">
        {/* 1. SECCIÓN PRINCIPAL: Código QR y Enlace Directo */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-olive">
              <svg className="h-4 w-4 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              Acceso Rápido · Código QR
            </h2>
          </div>
          <QrCard url={url} businessName={menu.business.name} />
        </section>

        {/* 2. SECCIÓN: Analíticas "At a Glance" */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-olive">
              <svg className="h-4 w-4 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Métricas Clave · At a Glance
            </h2>
            <Link
              href="/dashboard/analytics"
              className="text-xs font-semibold text-terracotta hover:underline"
            >
              Ver reporte completo →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
                Escaneos
              </p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                {analytics.totalScans}
              </p>
              <p className="mt-1 text-[11px] text-ink-soft">Últimos 7 días</p>
            </div>

            <div className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
                Visitantes
              </p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                {analytics.uniqueVisitors}
              </p>
              <p className="mt-1 text-[11px] text-ink-soft">Usuarios únicos</p>
            </div>

            <div className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
                Tiempo Medio
              </p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                {analytics.avgTimeOnMenu}
              </p>
              <p className="mt-1 text-[11px] text-ink-soft">En el menú</p>
            </div>

            <div className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
                Carta Activa
              </p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                {availableItems} <span className="text-sm font-normal text-ink-soft">/ {totalItems} platillos</span>
              </p>
              <p className="mt-1 text-[11px] text-ink-soft">{activeCategories} de {menu.categories.length} categorías activas</p>
            </div>
          </div>
        </section>

        {/* 3. SECCIÓN: Resumen Gráfico y Platillos Populares */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Gráfico de barras semanal */}
          <div className="rounded-2xl border border-line bg-card p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-olive">
                  Escaneos por Día
                </h3>
                <span className="text-xs text-ink-soft">Esta semana</span>
              </div>
              <p className="mt-1 text-xs text-ink-soft">
                Distribución de clientes que abrieron el menú por día.
              </p>
            </div>

            <div className="mt-6 flex items-end justify-between gap-2 sm:gap-3" style={{ height: 140 }}>
              {analytics.weeklyViews.map((d) => (
                <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[10px] font-semibold text-ink-soft">{d.views}</span>
                  <div
                    className="w-full rounded-t-md bg-terracotta transition-all hover:bg-terracotta-dark"
                    style={{ height: `${(d.views / maxWeeklyViews) * 100}%`, minHeight: 6 }}
                  />
                  <span className="text-[11px] font-medium text-ink-soft">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Platillos más vistos */}
          <div className="rounded-2xl border border-line bg-card p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-olive">
                  Platillos Más Vistos
                </h3>
                <Link href="/dashboard/analytics" className="text-xs font-semibold text-terracotta hover:underline">
                  Ver todos →
                </Link>
              </div>
              <p className="mt-1 text-xs text-ink-soft">
                Los platillos que generan mayor interés en el menú.
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {analytics.topItems.slice(0, 3).map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between rounded-xl border border-line bg-white/50 p-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium text-ink">{item.name}</span>
                  </div>
                  <span className="rounded-full bg-olive/10 px-2.5 py-0.5 text-xs font-semibold text-olive">
                    {item.views} vistas
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BANNER DE ACCIÓN RÁPIDA: Administrar Menú */}
        <section className="rounded-2xl border border-line bg-gradient-to-r from-card to-cream p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Gestión de Carta
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-ink">
              ¿Quieres hacer cambios en los platillos?
            </h3>
            <p className="mt-1 max-w-xl text-sm text-ink-soft">
              Agrega nuevos productos, modifica precios, asigna fotos o marca platillos agotados al instante.
            </p>
          </div>
          <Link
            href="/dashboard/menu"
            className="shrink-0 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark active:scale-95"
          >
            Ir a Editar Menú →
          </Link>
        </section>
      </div>
    </main>
  );
}
