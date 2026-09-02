"use client";

import { useRef, useState } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";

function downloadBlob(blob: Blob, filename: string) {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
}

export default function QrCard({
  url,
  businessName,
  compact = false,
}: {
  url: string;
  businessName: string;
  compact?: boolean;
}) {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const slug = businessName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  function handleDownloadPng() {
    const canvas = canvasWrapRef.current?.querySelector("canvas");
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, `qr-${slug}.png`);
    }, "image/png");
  }

  function handleDownloadSvg() {
    const svg = svgWrapRef.current?.querySelector("svg");
    if (!svg) return;
    const serialized = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([serialized], { type: "image/svg+xml" });
    downloadBlob(blob, `qr-${slug}.svg`);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-card p-4 sm:p-8 shadow-sm">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
        {/* Contenedor del QR */}
        <div className="shrink-0 rounded-2xl border border-line bg-white p-3 sm:p-4 shadow-sm">
          <div ref={canvasWrapRef} className="hidden">
            <QRCodeCanvas value={url} size={512} level="M" marginSize={2} />
          </div>
          <div ref={svgWrapRef}>
            <QRCodeSVG value={url} size={compact ? 160 : 200} level="M" marginSize={2} />
          </div>
        </div>

        {/* Información y botones */}
        <div className="flex-1 min-w-0 text-center sm:text-left w-full">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Menú Digital
            </span>
            <span className="rounded-full bg-olive/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-olive">
              En Vivo
            </span>
          </div>

          <h3 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
            Código QR de Mesa
          </h3>

          {/* Enlace con botón de copiar */}
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-white/70 p-2 text-left">
            <p className="flex-1 min-w-0 truncate px-2 font-mono text-xs text-ink-soft select-all">
              {url}
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 rounded-lg bg-cream px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-line active:scale-95"
            >
              {copied ? "✓ Copiado" : "Copiar"}
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Abrir ↗
            </a>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            Imprime este código en mesas, servilleteros o en la entrada. Al escanearlo, tus clientes verán el menú actualizado en tiempo real sin necesidad de reimprimir.
          </p>

          {/* Acciones de descarga */}
          <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="flex items-center gap-2 rounded-xl bg-terracotta px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-terracotta-dark shadow-sm active:scale-95"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Descargar PNG (Alta Calidad)
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="flex items-center gap-2 rounded-xl border border-line bg-white/60 px-4 py-2 text-xs font-semibold text-ink-soft transition-colors hover:border-terracotta hover:text-terracotta active:scale-95"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Descargar SVG (Vectorial)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
