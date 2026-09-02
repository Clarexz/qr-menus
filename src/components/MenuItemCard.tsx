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
      <article
        className={[
          "flex items-start gap-4 py-4",
          !item.available ? "opacity-50" : "",
        ].join(" ")}
      >
        {/* Texto */}
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-start gap-2">
            <h3 className="font-display flex-1 text-base font-semibold leading-snug text-ink">
              {item.name}
            </h3>
            {!item.available && (
              <span className="mt-0.5 shrink-0 rounded bg-ink/8 px-1.5 py-0.5 text-xs font-medium text-ink-muted">
                Agotado
              </span>
            )}
          </div>

          {item.description && (
            <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">
              {item.description}
            </p>
          )}

          <p
            className="font-display mt-2 text-base font-semibold"
            style={{ color: "var(--brand-accent)" }}
          >
            ${item.price.toLocaleString("es-MX")}
          </p>
        </div>

        {/* Thumbnail de imagen */}
        {primaryImage && (
          <button
            onClick={() => setLightboxOpen(true)}
            className="relative shrink-0 overflow-hidden rounded-xl"
            style={{ width: 88, height: 88 }}
            aria-label={`Ver foto de ${item.name}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={primaryImage}
              alt={item.name}
              className="h-full w-full object-cover"
            />

            {/* Badge discreto en la esquina cuando hay más de una foto */}
            {extraCount > 0 && (
              <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-md backdrop-blur-xs">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>+{extraCount}</span>
              </div>
            )}
          </button>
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
