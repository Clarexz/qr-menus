"use client";

import { useEffect, useRef, useState } from "react";

interface ImageLightboxProps {
  images: string[];
  itemName: string;
  itemDescription?: string;
  itemPrice?: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightbox({
  images,
  itemName,
  itemDescription,
  itemPrice,
  isOpen,
  onClose,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Desplazar suavemente a un índice específico
  function scrollToIndex(idx: number) {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollTo({
      left: idx * el.clientWidth,
      behavior: "smooth",
    });
    setCurrentIndex(idx);
  }

  // Abrir / cerrar el <dialog> nativo según isOpen y reiniciar scroll
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      setCurrentIndex(0);
      if (sliderRef.current) {
        sliderRef.current.scrollLeft = 0;
      }
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [isOpen]);

  // Sincronizar el índice actual al deslizar manualmente con el dedo o mouse
  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    if (!el.clientWidth) return;
    const newIndex = Math.round(el.scrollLeft / el.clientWidth);
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < images.length) {
      setCurrentIndex(newIndex);
    }
  }

  // Navegación por teclado (Flechas izquierda/derecha)
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") {
        scrollToIndex(Math.max(0, currentIndex - 1));
      } else if (e.key === "ArrowRight") {
        scrollToIndex(Math.min(images.length - 1, currentIndex + 1));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images.length]);

  // Cerrar al hacer clic en el backdrop
  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) onClose();
  }

  // Cerrar con tecla Escape
  function handleCancel(e: React.SyntheticEvent) {
    e.preventDefault();
    onClose();
  }

  const hasMultiple = images.length > 1;

  return (
    <dialog
      ref={dialogRef}
      onClick={handleDialogClick}
      onCancel={handleCancel}
      className="w-full max-w-sm sm:max-w-md rounded-3xl bg-[#1c1917] p-0 shadow-2xl outline-hidden border border-white/10 overflow-hidden mx-auto my-auto"
    >
      <div className="relative flex flex-col">
        {/* Contenedor del carrusel con proporción estándar consistente (4:3) */}
        <div className="relative w-full aspect-[4/3] bg-black/50 overflow-hidden select-none">
          {/* Carrusel con Scroll Snap Horizontal táctil nativo */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex h-full w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-none touch-pan-x overscroll-x-contain"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {images.map((src, idx) => (
              <div
                key={idx}
                className="relative h-full w-full shrink-0 snap-center snap-always flex items-center justify-center bg-black/40 select-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${itemName} — foto ${idx + 1}`}
                  className="h-full w-full object-cover pointer-events-none select-none"
                  draggable={false}
                />
              </div>
            ))}
          </div>

          {/* Badge superior con contador si hay varias fotos */}
          {hasMultiple && (
            <div className="absolute left-3 top-3 z-10 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md shadow-xs pointer-events-none">
              {currentIndex + 1} / {images.length}
            </div>
          )}

          {/* Botón de cerrar grande y cómodo para móviles (44x44px touch target) */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista de foto"
            className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white shadow-xl backdrop-blur-md border border-white/20 transition-all hover:bg-black/90 active:scale-90 cursor-pointer"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Flechas de navegación sobre la imagen */}
          {hasMultiple && (
            <>
              {currentIndex > 0 && (
                <button
                  type="button"
                  onClick={() => scrollToIndex(currentIndex - 1)}
                  aria-label="Foto anterior"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white shadow-lg backdrop-blur-md transition-all hover:bg-black/85 active:scale-90 cursor-pointer"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              {currentIndex < images.length - 1 && (
                <button
                  type="button"
                  onClick={() => scrollToIndex(currentIndex + 1)}
                  aria-label="Siguiente foto"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white shadow-lg backdrop-blur-md transition-all hover:bg-black/85 active:scale-90 cursor-pointer"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </>
          )}
        </div>

        {/* Panel inferior informativo y legible */}
        <div className="flex flex-col gap-1.5 p-4 sm:p-5 bg-[#1c1917] text-white">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-condensed text-lg sm:text-xl font-bold uppercase leading-tight tracking-wide truncate">
              {itemName}
            </h3>
            {typeof itemPrice === "number" && (
              <span
                className="font-condensed text-xl font-bold shrink-0"
                style={{ color: "var(--brand-accent, #c97d2e)" }}
              >
                ${itemPrice.toLocaleString("es-MX")}
              </span>
            )}
          </div>

          {itemDescription && (
            <p className="text-xs text-white/70 line-clamp-2 leading-relaxed font-normal">
              {itemDescription}
            </p>
          )}

          {/* Dots de paginación interactivos para saltar entre fotos */}
          {hasMultiple && (
            <div className="mt-2 flex items-center justify-center gap-1.5 pt-1">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Ir a foto ${idx + 1}`}
                  className={[
                    "h-1.5 rounded-full transition-all cursor-pointer",
                    currentIndex === idx
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/30 hover:bg-white/60",
                  ].join(" ")}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
