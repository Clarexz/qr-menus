"use client";

import { useEffect, useRef, useState } from "react";
import type { MenuCategory } from "@/lib/menu";

interface CategoryNavProps {
  categories: MenuCategory[];
}

export default function CategoryNav({ categories }: CategoryNavProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "");
  const navRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver para detectar qué sección está en pantalla
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      {
        // Activa cuando la sección entra bajo el header colapsado (60px) + nav (~50px)
        rootMargin: "-125px 0px -60% 0px",
        threshold: 0,
      }
    );

    categories.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories]);

  // Mantener el chip activo visible dentro del scroll horizontal del nav
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const chip = nav.querySelector(
      `[data-chip="${activeId}"]`
    ) as HTMLElement | null;
    chip?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeId]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    // Compensar la barra superior colapsada (60px) + el nav sticky (~48px) = 108px
    const top = el.getBoundingClientRect().top + window.scrollY - 124;
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <nav
      className="sticky top-[60px] z-10 border-b border-sw-line bg-sw-bg/95 backdrop-blur-md"
      aria-label="Categorías del menú"
    >
      <div
        ref={navRef}
        className="scrollbar-none flex gap-2 overflow-x-auto px-4 py-2"
      >
        {categories.map(({ id, name }) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              data-chip={id}
              onClick={() => scrollToSection(id)}
              aria-current={isActive ? "true" : undefined}
              className={[
                "flex min-h-[44px] shrink-0 items-center rounded-md border px-4 font-condensed text-[15px] font-bold uppercase tracking-wider transition-colors duration-150",
                isActive
                  ? "border-sw-orange bg-sw-orange text-sw-bg"
                  : "border-sw-line bg-sw-card text-sw-muted hover:border-sw-olive-light hover:text-sw-text",
              ].join(" ")}
            >
              {name}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
