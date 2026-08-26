"use client";

import { useEffect, useState } from "react";
import type { MenuData } from "@/lib/menu";

/** Altura inicial del hero (en px). Se exporta para usarla en el padding-top del wrapper. */
export const HERO_FULL_HEIGHT = 380;
/** Altura del hero colapsado — barra superior compacta. */
export const HERO_COLLAPSED_HEIGHT = 60;

export const SHRINK_RANGE = HERO_FULL_HEIGHT - HERO_COLLAPSED_HEIGHT; // 320px

function getContrastText(hexColor: string): string {
  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.slice(0, 2), 16) || 0;
  const g = parseInt(hex.slice(2, 4), 16) || 0;
  const b = parseInt(hex.slice(4, 6), 16) || 0;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? "#1c1917" : "#ffffff";
}

interface BrandHeroProps {
  business: MenuData["business"];
}

export default function BrandHero({ business }: BrandHeroProps) {
  const [scrollY, setScrollY] = useState(0);
  const hasCover = Boolean(business.coverImage);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 0 = hero expandido al máximo, 1 = completamente colapsado
  const progress = Math.min(Math.max(scrollY / SHRINK_RANGE, 0), 1);

  // Altura actual del hero
  const currentHeight = HERO_FULL_HEIGHT - SHRINK_RANGE * progress;

  // Parallax: la imagen se desplaza más lento que el scroll
  const parallaxY = Math.min(scrollY, SHRINK_RANGE) * 0.35;

  // Desenfoque progresivo: 0px arriba -> 12px colapsado
  const blurAmount = (progress * 12).toFixed(1);

  // Tagline y badge desaparecen rápido al scrollear
  const detailOpacity = Math.max(0, 1 - progress * 2.5);

  // La flecha flotante inferior se desvanece al hacer scroll
  const arrowOpacity = Math.max(0, 1 - progress * 4);

  // Nombre: 28px → 17px
  const nameFontSize = 28 - 11 * progress;

  // Padding inferior del nombre para centrarlo al colapsar
  const namePaddingBottom = 28 - 7 * progress;

  const textColor = hasCover ? "#ffffff" : getContrastText(business.primaryColor);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-20 overflow-hidden bg-[#141210] ${
          progress > 0.8 ? "shadow-md" : ""
        }`}
        style={{
          height: currentHeight,
          backgroundColor: hasCover ? "#141210" : business.primaryColor,
          willChange: "height",
        }}
      >
        {hasCover && (
          <>
            {/* Imagen con Parallax + Desenfoque progresivo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={business.coverImage}
              alt=""
              role="presentation"
              className="pointer-events-none absolute inset-x-0 top-0 h-full w-full select-none object-cover"
              style={{
                height: HERO_FULL_HEIGHT + 100,
                transform: `translateY(${parallaxY}px) scale(${1 + progress * 0.08})`,
                filter: `blur(${blurAmount}px)`,
                willChange: "transform, filter",
              }}
            />

            {/* Capa oscura uniforme para legibilidad y opacidad total */}
            <div
              className="pointer-events-none absolute inset-0 bg-black/45"
              style={{
                opacity: 0.4 + progress * 0.3,
              }}
            />
          </>
        )}

        {/* Nombre — siempre visible, se reposiciona centrado en la barra compacta */}
        <div
          className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 text-center"
          style={{ paddingBottom: namePaddingBottom }}
        >
          {business.logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={business.logoUrl}
              alt={business.name}
              className="pointer-events-none mb-2 h-10 w-auto select-none object-contain drop-shadow"
              style={{ opacity: detailOpacity }}
            />
          )}
          <h1
            className={`font-display font-bold leading-none tracking-tight ${
              hasCover ? "drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" : ""
            }`}
            style={{ fontSize: nameFontSize, color: textColor }}
          >
            {business.name}
          </h1>
        </div>

        {/* Tagline + badge — desaparecen al hacer scroll */}
        {detailOpacity > 0 && (
          <div
            className="pointer-events-none absolute inset-x-0 flex flex-col items-center px-6 text-center"
            style={{
              bottom: namePaddingBottom + nameFontSize + 12,
              opacity: detailOpacity,
              color: textColor,
            }}
          >
            {business.tagline && (
              <p className="text-sm font-light tracking-wide text-white/90 drop-shadow">
                {business.tagline}
              </p>
            )}
            {business.cuisineType && (
              <span
                className="mt-3 inline-block rounded-full border border-white/30 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-white/90 drop-shadow"
                style={{
                  backdropFilter: "blur(6px)",
                  background: hasCover ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)",
                }}
              >
                {business.cuisineType}
              </span>
            )}
          </div>
        )}
      </header>

      {/* Flecha de scroll flotante en la parte inferior del VIEWPORT */}
      {arrowOpacity > 0 && (
        <div
          className="fixed inset-x-0 bottom-6 z-30 flex justify-center pointer-events-none transition-opacity duration-200"
          style={{ opacity: arrowOpacity }}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: SHRINK_RANGE, behavior: "smooth" })}
            className="pointer-events-auto flex h-11 w-11 animate-bounce cursor-pointer items-center justify-center rounded-full border border-separator/80 bg-surface/90 text-ink shadow-lg backdrop-blur-md transition-all active:scale-95 hover:bg-surface"
            aria-label="Desplazarse hacia abajo para ver el menú"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 5 8 11 13 5" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
