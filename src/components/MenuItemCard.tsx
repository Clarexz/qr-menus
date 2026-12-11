"use client";

import { useState } from "react";
import type { MenuItem } from "@/lib/menu";
import ImageLightbox from "./ImageLightbox";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasImages = item.images && item.images.length > 0;
  const primaryImage = hasImages ? item.images[0] : null;
  const extraCount = hasImages ? item.images.length - 1 : 0;

  return (
    <>
      <article className="relative flex items-stretch gap-3 rounded-xl border border-sw-line bg-sw-card p-3">
        {/* Texto */}
        <div className={["flex min-w-0 flex-1 flex-col", !item.available ? "opacity-50" : ""].join(" ")}>
          {item.badge && (
            <span className="mb-1.5 inline-flex w-fit items-center rounded border border-sw-orange/50 bg-sw-orange/10 px-2 py-0.5 font-condensed text-xs font-bold uppercase tracking-wider text-sw-orange">
              {item.badge}
            </span>
          )}
          <h3
            className={[
              "font-condensed text-xl font-bold uppercase leading-tight tracking-wide text-sw-text",
              !item.available ? "line-through decoration-2" : "",
            ].join(" ")}
          >
            {item.name}
          </h3>

          {item.description && (
            <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-sw-muted">
              {item.description}
            </p>
          )}

          <p className="font-condensed mt-auto pt-2 text-2xl font-extrabold leading-none text-sw-orange">
            ${item.price.toLocaleString("es-MX")}
          </p>
        </div>

        {/* Thumbnail de imagen */}
        {primaryImage && (
          <button
            onClick={() => setLightboxOpen(true)}
            className={[
              "relative h-[104px] w-[104px] shrink-0 self-start overflow-hidden rounded-xl border border-sw-line",
              !item.available ? "opacity-50" : "",
            ].join(" ")}
            aria-label={`Ver foto de ${item.name}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={primaryImage}
              alt={item.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />

            {extraCount > 0 && (
              <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-md">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>+{extraCount}</span>
              </div>
            )}
          </button>
        )}

        {/* Sello "Agotado" */}
        {!item.available && (
          <span
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 -rotate-12 rounded border-2 border-red-500/80 bg-sw-bg/60 px-2.5 py-0.5 font-condensed text-lg font-extrabold uppercase tracking-[0.2em] text-red-400"
            style={{ right: primaryImage ? 124 : 12 }}
          >
            Agotado
          </span>
        )}
      </article>

      {/* Lightbox — solo se monta si el item tiene imágenes */}
      {hasImages && (
        <ImageLightbox
          images={item.images}
          itemName={item.name}
          itemDescription={item.description}
          itemPrice={item.price}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
