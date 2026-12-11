/** Insignia: estrella sobre alas, SVG inline. Hereda color con currentColor. */
export default function SoldierMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 56"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {/* Ala izquierda */}
      <path d="M52 30C40 30 22 26 4 14c6 14 20 24 44 26zM50 38C38 40 24 38 12 32c8 10 22 16 38 14zM48 46c-8 3-18 3-26 0 7 6 16 8 26 6z" />
      {/* Ala derecha */}
      <path d="M68 30c12 0 30-4 48-16-6 14-20 24-44 26zM70 38c12 2 26 0 38-6-8 10-22 16-38 14zM72 46c8 3 18 3 26 0-7 6-16 8-26 6z" />
      {/* Estrella */}
      <path d="M60 4l5.4 11.4 12.4 1.6-9.1 8.7 2.3 12.3L60 31.8l-11 6.2 2.3-12.3-9.1-8.7 12.4-1.6z" />
    </svg>
  );
}
