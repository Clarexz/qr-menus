"use client";

import { useEffect, useState } from "react";
import type { MenuData } from "@/lib/menu";
import { isOpenNow } from "@/lib/hours";
import SoldierMark from "./SoldierMark";

/** Altura inicial del hero (en px). Se exporta para usarla en el padding-top del wrapper. */
export const HERO_FULL_HEIGHT = 380;
/** Altura del hero colapsado — barra superior compacta. */
export const HERO_COLLAPSED_HEIGHT = 60;

export const SHRINK_RANGE = HERO_FULL_HEIGHT - HERO_COLLAPSED_HEIGHT; // 320px

interface BrandHeroProps {
  business: MenuData["business"];
}

const actionClass =
  "pointer-events-auto flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-black/55 px-2 font-condensed text-sm font-bold uppercase tracking-wide text-sw-text backdrop-blur-sm transition-colors hover:border-sw-orange hover:text-sw-orange active:scale-[0.97]";

export default function BrandHero({ business }: BrandHeroProps) {
  const [scrollY, setScrollY] = useState(0);
  const [open, setOpen] = useState<boolean | null>(null);
  const hasCover = Boolean(business.coverImage);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Estado abierto/cerrado calculado en cliente (zona America/Matamoros)
  useEffect(() => {
    const update = () => setOpen(isOpenNow());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  // 0 = hero expandido al máximo, 1 = completamente colapsado
  const progress = Math.min(Math.max(scrollY / SHRINK_RANGE, 0), 1);
  const currentHeight = HERO_FULL_HEIGHT - SHRINK_RANGE * progress;
  const blurAmount = progress > 0.05 ? (progress * 2).toFixed(1) : "0";
  const detailOpacity = Math.max(0, 1 - progress * 2.5);
  const arrowOpacity = Math.max(0, 1 - progress * 4);

  // Nombre: 34px → 18px
  const nameFontSize = 34 - 16 * progress;
  // El nombre sube sobre los botones al estar expandido y se centra al colapsar
  const namePaddingBottom = 80 - 59 * progress;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name} ${business.locations?.[0]?.name ?? ""} Reynosa`
  )}`;
  const telHref = business.phone ? `tel:${business.phone.replace(/[^+\d]/g, "")}` : null;
  const igHref = business.instagram
    ? `https://instagram.com/${business.instagram.replace(/^@/, "")}`
    : null;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-20 overflow-hidden bg-sw-bg ${
          progress > 0.8 ? "shadow-lg shadow-black/60" : ""
        }`}
        style={{ height: currentHeight, willChange: "height" }}
      >
        {hasCover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={business.coverImage}
            alt=""
            role="presentation"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
            style={{ filter: blurAmount === "0" ? "none" : `blur(${blurAmount}px)` }}
          />
        )}

        {/* Overlay degradado oscuro + textura táctica */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(14,16,12,0.55) 0%, rgba(14,16,12,0.72) 45%, rgba(14,16,12,0.96) 100%)",
          }}
        />
        <div className="camo pointer-events-none absolute inset-0 opacity-60" />
        <div className="tactical-grid pointer-events-none absolute inset-0 opacity-70" />
        {/* Franja hazard inferior */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
          style={{
            background:
              "repeating-linear-gradient(-45deg, #f97316 0 10px, #0e100c 10px 20px)",
          }}
        />

        {/* Nombre — siempre visible, se centra en la barra compacta */}
        <div
          className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 text-center"
          style={{ paddingBottom: namePaddingBottom }}
        >
          <h1
            className="font-display flex items-center gap-2 leading-none tracking-wide text-sw-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
            style={{ fontSize: `min(${nameFontSize}px, ${(nameFontSize * 0.25).toFixed(2)}vw)` }}
          >
            <SoldierMark className="h-[0.9em] w-auto text-sw-orange" />
            <span className="sr-only">{business.name}</span>
            <span aria-hidden="true">
              SOLDIER <span className="text-sw-orange">WINGS</span>
            </span>
          </h1>
        </div>

        {/* Tagline + badges — desaparecen al hacer scroll */}
        {detailOpacity > 0 && (
          <div
            className="pointer-events-none absolute inset-x-0 flex flex-col items-center gap-2 px-4 text-center"
            style={{
              bottom: namePaddingBottom + nameFontSize + 12,
              opacity: detailOpacity,
            }}
          >
            {business.tagline && (
              <p className="font-condensed text-base font-semibold uppercase tracking-[0.18em] text-sw-text/90">
                {business.tagline}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {business.rating && (
                <span className="rounded-md border border-sw-hazard/50 bg-black/55 px-2.5 py-1 font-condensed text-sm font-bold tracking-wide text-sw-hazard">
                  ★ {business.rating} Google
                </span>
              )}
              {open !== null && (
                <span
                  className={`flex items-center gap-1.5 rounded-md border bg-black/55 px-2.5 py-1 font-condensed text-sm font-bold uppercase tracking-wide ${
                    open
                      ? "border-green-500/50 text-green-400"
                      : "border-red-400/50 text-red-300"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${open ? "bg-green-400" : "bg-red-400"}`}
                    aria-hidden="true"
                  />
                  {open ? "Abierto ahora" : "Cerrado"}
                </span>
              )}
            </div>
            {business.cuisineType && (
              <p className="text-xs font-medium uppercase tracking-widest text-sw-muted">
                {business.cuisineType}
              </p>
            )}
          </div>
        )}

        {/* Botones rápidos */}
        {detailOpacity > 0.05 && (
          <div
            className={`absolute inset-x-0 bottom-4 mx-auto flex max-w-md gap-2 px-4 ${
              detailOpacity < 0.5 ? "pointer-events-none" : ""
            }`}
            style={{ opacity: detailOpacity }}
          >
            {telHref && (
              <a href={telHref} className={actionClass} aria-label="Llamar al restaurante">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                </svg>
                Llamar
              </a>
            )}
            {igHref && (
              <a href={igHref} target="_blank" rel="noopener noreferrer" className={actionClass} aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
                Instagram
              </a>
            )}
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={actionClass} aria-label="Cómo llegar en Google Maps">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Ubicación
            </a>
          </div>
        )}
      </header>

      {/* Flecha de scroll flotante en la parte inferior del VIEWPORT */}
      {arrowOpacity > 0 && (
        <div
          className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center transition-opacity duration-200"
          style={{ opacity: arrowOpacity }}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: SHRINK_RANGE, behavior: "smooth" })}
            className="pointer-events-auto flex h-11 w-11 animate-bounce cursor-pointer items-center justify-center rounded-full border border-sw-line bg-sw-card/90 text-sw-orange shadow-lg backdrop-blur-md transition-all hover:bg-sw-card active:scale-95"
            aria-label="Desplazarse hacia abajo para ver el menú"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="3 5 8 11 13 5" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
