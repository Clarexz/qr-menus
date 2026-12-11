import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-cream p-8 text-center">
      <p className="font-display text-2xl text-ink">Soldier Wings</p>
      <div className="mt-1 flex flex-col gap-2 sm:flex-row">
        <Link
          href="/menu"
          className="rounded-full border border-terracotta px-5 py-2 text-sm font-medium text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
        >
          Ver menú público
        </Link>
        <Link
          href="/dashboard"
          className="rounded-full bg-terracotta px-5 py-2 text-sm font-medium text-cream transition-colors hover:bg-terracotta-dark"
        >
          Ir al dashboard
        </Link>
      </div>
    </main>
  );
}
