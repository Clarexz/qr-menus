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

            {/* Indicador "+1" cuando hay segunda imagen */}
            {extraCount > 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <span className="text-sm font-semibold text-white">
                  +{extraCount}
                </span>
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
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
