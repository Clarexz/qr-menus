"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardSidebarProps {
  businessName: string;
}

export default function DashboardSidebar({ businessName }: DashboardSidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Cerrar el drawer al cambiar de ruta
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Bloquear scroll de fondo cuando el menú móvil está abierto
  useEffect(() => {
    if (mobileOpen) {
      const originalOverflow = document.body.style.overflow;
      const originalTouchAction = document.body.style.touchAction;

      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.touchAction = originalTouchAction;
      };
    }
  }, [mobileOpen]);

  // No mostrar la barra lateral en la página de login
  if (pathname === "/dashboard/login") {
    return null;
  }

  const navItems = [
    {
      label: "Inicio",
      href: "/dashboard",
      exact: true,
      icon: (
        <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      label: "Analíticas",
      href: "/dashboard/analytics",
      exact: false,
      icon: (
        <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      label: "Editar Menú",
      href: "/dashboard/menu",
      exact: false,
      icon: (
        <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Mobile Top Navbar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-card px-4 py-3 md:hidden">
        <Link
          href="/dashboard"
          onClick={() => setMobileOpen(false)}
          className="group flex flex-col text-left transition-opacity hover:opacity-85 active:opacity-70 focus:outline-none"
          title="Ir al inicio del panel"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-soft group-hover:text-terracotta transition-colors">
            Panel de control
          </span>
          <p className="font-display text-lg font-bold text-ink leading-tight">
            {businessName}
          </p>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-line p-2 text-ink transition-colors hover:bg-cream active:bg-line cursor-pointer"
          aria-label={mobileOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          onTouchMove={(e) => e.preventDefault()}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden touch-none"
        />
      )}

      {/* Sidebar Container: Fixed viewport height on desktop (md:sticky md:top-0 md:h-screen) */}
      <aside
        style={{ touchAction: "pan-y" }}
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-line bg-card transition-transform duration-200 ease-in-out overscroll-contain md:sticky md:top-0 md:h-screen md:translate-x-0 md:z-auto",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        ].join(" ")}
      >
        {/* Header de la barra lateral */}
        <div className="shrink-0 p-6 pb-2">
          <Link
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="group block transition-opacity hover:opacity-85 focus:outline-none"
            title="Ir al inicio del panel"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive group-hover:text-terracotta transition-colors">
              Restaurante
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink truncate">
              {businessName}
            </h2>
          </Link>
        </div>

        {/* Enlaces de navegación con scroll interno si fuera necesario */}
        <nav className="flex-1 overflow-y-auto space-y-1.5 px-3 py-6">
          {navItems.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={[
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-terracotta text-cream shadow-sm"
                    : "text-ink-soft hover:bg-cream hover:text-ink",
                ].join(" ")}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer de la barra lateral siempre visible en la parte inferior */}
        <div className="shrink-0 border-t border-line p-4 space-y-2 bg-card">
          <a
            href="/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-line bg-white/60 px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Ver menú público
            </span>
            <span className="text-[10px] text-ink-soft">↗</span>
          </a>

          <Link
            href="/dashboard/login"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium text-ink-soft transition-colors hover:bg-cream hover:text-ink"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Cerrar Sesión</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
