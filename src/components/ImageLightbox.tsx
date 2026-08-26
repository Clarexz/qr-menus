"use client";

import { useEffect, useRef, useState } from "react";

interface ImageLightboxProps {
  images: string[];
  itemName: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightbox({
  images,
  itemName,
  isOpen,
  onClose,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Abrir / cerrar el <dialog> nativo según isOpen
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      setCurrentIndex(0);
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [isOpen]);

  // Cerrar al hacer clic en el backdrop (el click llega al <dialog> pero no al contenido)
  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) onClose();
  }

  // Cerrar con tecla Escape (evento nativo del browser en <dialog>)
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
      className="w-full max-w-sm rounded-2xl bg-ink p-0 shadow-2xl outline-none sm:max-w-md"
    >
      <div className="relative overflow-hidden rounded-2xl">
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="1" y1="1" x2="11" y2="11" />
            <line x1="11" y1="1" x2="1" y2="11" />
          </svg>
        </button>

        {/* Imagen activa */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[currentIndex]}
          alt={`${itemName} — foto ${currentIndex + 1}`}
          className="w-full object-cover"
          style={{ maxHeight: "65dvh" }}
        />

        {/* Pie: navegación (si hay 2 imágenes) o nombre del platillo */}
        <div className="flex items-center justify-between gap-3 rounded-b-2xl bg-ink px-4 py-3">
          {hasMultiple ? (
            <>
              <button
                onClick={() =>
                  setCurrentIndex((i) => Math.max(0, i - 1))
                }
                disabled={currentIndex === 0}
                aria-label="Foto anterior"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-20"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="11 3 5 9 11 15" />
                </svg>
              </button>

              <span className="text-sm text-white/50">
                {currentIndex + 1} / {images.length}
              </span>

              <button
                onClick={() =>
                  setCurrentIndex((i) => Math.min(images.length - 1, i + 1))
                }
                disabled={currentIndex === images.length - 1}
                aria-label="Siguiente foto"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-20"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="7 3 13 9 7 15" />
                </svg>
              </button>
            </>
          ) : (
            <p className="text-sm font-medium text-white/60">{itemName}</p>
          )}
        </div>
      </div>
    </dialog>
  );
}
