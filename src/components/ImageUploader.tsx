"use client";

import { useState, useRef } from "react";

interface ImageUploaderProps {
  initialImages?: string[];
  fieldPrefix?: string;
}

export default function ImageUploader({
  initialImages = [],
  fieldPrefix = "",
}: ImageUploaderProps) {
  const [images, setImages] = useState<string[]>(initialImages.filter(Boolean));
  const [mode, setMode] = useState<"upload" | "url">("upload");
  const [urlInput, setUrlInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const maxAllowed = 2 - images.length;
    const filesToProcess = Array.from(files).slice(0, maxAllowed);

    filesToProcess.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (!result) return;

        // Comprimir y redimensionar con canvas a máx 800px para persistir Base64 liviano
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxDim = 800;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const optimizedBase64 = canvas.toDataURL("image/jpeg", 0.82);
            setImages((prev) => [...prev, optimizedBase64].slice(0, 2));
          } else {
            setImages((prev) => [...prev, result].slice(0, 2));
          }
        };
        img.src = result;
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleAddUrl() {
    const trimmed = urlInput.trim();
    if (!trimmed || images.length >= 2) return;

    // Detectar si el usuario pegó la URL de la página web de Unsplash
    if (trimmed.includes("unsplash.com/photos/")) {
      alert(
        "Aviso sobre Unsplash:\n\nHas pegado el enlace de la página web de Unsplash. Para obtener la imagen directa, haz clic derecho sobre la fotografía en Unsplash y selecciona 'Copiar dirección de la imagen' (debe comenzar con https://images.unsplash.com/...)."
      );
      return;
    }

    setImages((prev) => [...prev, trimmed].slice(0, 2));
    setUrlInput("");
  }

  function handleRemove(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  const name1 = fieldPrefix ? `${fieldPrefix}image1` : "image1";
  const name2 = fieldPrefix ? `${fieldPrefix}image2` : "image2";

  return (
    <div className="space-y-3 sm:col-span-2">
      {/* Hidden inputs para el envío del formulario con Server Actions */}
      <input type="hidden" name={name1} value={images[0] ?? ""} />
      <input type="hidden" name={name2} value={images[1] ?? ""} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
          Fotografías del platillo (Máx. 2)
        </label>
        <div className="flex gap-1 rounded-lg border border-line bg-white/70 p-0.5 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={[
              "rounded-md px-2 py-1 transition-colors",
              mode === "upload"
                ? "bg-terracotta text-cream shadow-xs"
                : "text-ink-soft hover:text-ink",
            ].join(" ")}
          >
            Subir archivo
          </button>
          <button
            type="button"
            onClick={() => setMode("url")}
            className={[
              "rounded-md px-2 py-1 transition-colors",
              mode === "url"
                ? "bg-terracotta text-cream shadow-xs"
                : "text-ink-soft hover:text-ink",
            ].join(" ")}
          >
            Enlace URL
          </button>
        </div>
      </div>

      {/* Zona de Carga / Drag & Drop o Input de URL */}
      {images.length < 2 && (
        <>
          {mode === "upload" ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-white/50 px-4 py-5 text-center transition-all hover:border-terracotta hover:bg-white"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png, image/jpeg, image/webp, image/avif"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-terracotta transition-transform group-hover:scale-110">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>

              <p className="mt-2 text-xs font-semibold text-ink">
                Haz clic para subir desde tu dispositivo
              </p>
              <p className="mt-0.5 text-[11px] text-ink-soft">
                PNG, JPG o WEBP (vista previa instantánea)
              </p>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="flex-1 min-w-0 rounded-lg border border-line bg-white px-3 py-2 text-xs text-ink placeholder:text-ink-soft/40 focus:border-terracotta focus:outline-hidden"
              />
              <button
                type="button"
                onClick={handleAddUrl}
                className="shrink-0 rounded-lg border border-line bg-cream px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-line"
              >
                Agregar
              </button>
            </div>
          )}
        </>
      )}

      {/* Grid de Previews de las imágenes seleccionadas */}
      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative flex items-center gap-3 overflow-hidden rounded-xl border border-line bg-white p-2 shadow-xs min-w-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Preview ${index + 1}`}
                className="h-16 w-16 shrink-0 rounded-lg object-cover"
              />

              <div className="flex-1 min-w-0">
                <span className="inline-block rounded bg-cream px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
                  {index === 0 ? "Foto Principal" : "Foto Secundaria"}
                </span>
                <p className="mt-1 truncate text-[11px] text-ink-soft font-mono">
                  {src.startsWith("data:") || src.startsWith("blob:") ? "Archivo local guardado" : src}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-cream hover:text-terracotta transition-colors"
                aria-label="Eliminar foto"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
