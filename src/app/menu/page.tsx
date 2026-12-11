import { getMenu } from "@/lib/menu";
import BrandHero from "@/components/BrandHero";
import CategoryNav from "@/components/CategoryNav";
import CategorySection from "@/components/CategorySection";
import SauceArsenal from "@/components/SauceArsenal";
import MenuFooter from "@/components/MenuFooter";

// force-dynamic garantiza que cada request lea el menu.json actualizado,
// lo que hace posible el ciclo "editar en dashboard → reflejar en /menu" en vivo.
export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const menu = await getMenu();
  const visibleCategories = menu.categories.filter((c) => c.available !== false);

  return (
    // Los tokens de marca se inyectan como CSS custom properties solo
    // dentro de esta página, sin afectar al dashboard u otras rutas.
    <div
      className="min-h-screen select-none bg-sw-bg text-sw-text"
      style={
        {
          "--brand-primary": menu.business.primaryColor,
          "--brand-accent": menu.business.accentColor ?? menu.business.primaryColor,
        } as React.CSSProperties
      }
    >
      <BrandHero business={menu.business} />

      {/* El contenido empieza a 380px del tope (altura inicial del hero) y sube debajo del header mientras colapsa */}
      <div className="pt-[380px]">
        <CategoryNav categories={visibleCategories} />

        <main className="mx-auto max-w-2xl px-4 pb-12 pt-2">
          {visibleCategories.map((category) => (
            <CategorySection key={category.id} category={category} />
          ))}
          {menu.business.sauces && <SauceArsenal sauces={menu.business.sauces} />}
        </main>

        <MenuFooter business={menu.business} />
      </div>
    </div>
  );
}
