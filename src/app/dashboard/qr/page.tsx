import { getMenu } from "@/lib/menu";
import { getMenuUrl } from "@/lib/site";
import QrCard from "@/components/QrCard";

export const dynamic = "force-dynamic";

export default async function DashboardQrPage() {
  const menu = await getMenu();
  const url = await getMenuUrl();

  return (
    <main className="min-h-screen pb-24">
      <header className="border-b border-line bg-card/50 px-6 pb-6 pt-8 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Material Imprimible
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">Código QR</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Descarga el código en alta resolución para mesas, cartas o exhibidores.
        </p>
      </header>

      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-8">
        <QrCard url={url} businessName={menu.business.name} />
      </div>
    </main>
  );
}
