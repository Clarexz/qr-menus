import { getMenu } from "@/lib/menu";
import CategoryToggle from "@/components/CategoryToggle";
import AddCategoryForm from "@/components/AddCategoryForm";
import DeleteCategoryButton from "@/components/DeleteCategoryButton";
import ItemCreateForm from "@/components/ItemCreateForm";
import ItemEditForm from "@/components/ItemEditForm";

export const dynamic = "force-dynamic";

export default async function DashboardMenuPage() {
  const menu = await getMenu();

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="border-b border-line bg-card/50 px-4 py-6 sm:px-10 sm:py-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Administración
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-ink">
              Editar Menú
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-ink-soft">
              Gestiona platillos, precios, imágenes y disponibilidad.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-3 pt-6 sm:px-8 sm:pt-8">
        {/* Formulario para agregar elemento con Toast y Spinner */}
        <section className="mb-10 sm:mb-12">
          <h2 className="mb-3 flex items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-olive">
            Agregar nuevo platillo
            <span className="h-px flex-1 bg-line" />
          </h2>

          <ItemCreateForm categories={menu.categories} />
        </section>

        {/* Lista de categorías y sus platillos */}
        <div className="space-y-6 sm:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-olive">
              Platillos por Categoría
            </h2>
            <AddCategoryForm />
          </div>

          {menu.categories.map((category) => {
            const isAvailable = category.available !== false;

            return (
              <details
                key={category.id}
                open
                className={[
                  "group rounded-2xl border transition-all overflow-hidden",
                  isAvailable
                    ? "border-line bg-card/60 shadow-xs"
                    : "border-dashed border-line bg-card/30 opacity-80",
                ].join(" ")}
              >
                <summary className="cursor-pointer list-none select-none p-3.5 sm:p-4 border-b border-line/60 bg-white/40 [&::-webkit-details-marker]:hidden">
                  {/* Fila 1: Título de la sección y esquina con botones */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-olive block mb-0.5">
                        Sección
                      </span>
                      <h3 className={`truncate font-display text-base sm:text-lg font-bold ${isAvailable ? "text-ink" : "text-ink-soft line-through"}`}>
                        {category.name}
                      </h3>
                    </div>

                    {/* Esquina derecha: Botón borrar sección + Botón desplegar/colapsar */}
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <DeleteCategoryButton
                        categoryId={category.id}
                        categoryName={category.name}
                        itemCount={category.items.length}
                      />

                      {/* Botón de expandir / colapsar sección */}
                      <div
                        className="flex min-h-[42px] sm:min-h-[44px] w-10 sm:w-11 items-center justify-center rounded-xl border border-line bg-white text-ink-soft shadow-2xs transition-all hover:bg-cream hover:text-ink active:scale-90"
                        title="Mostrar u ocultar platillos de esta sección"
                        aria-label="Mostrar u ocultar platillos de esta sección"
                      >
                        <svg
                          aria-hidden
                          viewBox="0 0 20 20"
                          className="h-4 w-4 shrink-0 fill-none stroke-current stroke-[2.5] transition-transform duration-200 group-open:rotate-180"
                        >
                          <path d="M5 7.5L10 12.5L15 7.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Fila 2 (Debajo): Dividida en dos
                      - Izquierda: Cantidad de platillos de la sección
                      - Derecha: Checkbox cuadrado de Activa */}
                  <div className="mt-2.5 pt-2 border-t border-line/40 flex items-center justify-between gap-3 text-xs">
                    {/* Izquierda: Cantidad de platillos */}
                    <div className="flex items-center gap-1.5 text-ink-soft">
                      <svg className="h-3.5 w-3.5 text-olive shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span className="font-semibold text-ink">
                        {category.items.length} {category.items.length === 1 ? "platillo" : "platillos"}
                      </span>
                    </div>

                    {/* Derecha: Checkbox cuadrado de activa/oculta */}
                    <CategoryToggle
                      categoryId={category.id}
                      isAvailable={isAvailable}
                    />
                  </div>
                </summary>

                <div className="p-3 sm:p-4 space-y-4">
                  {category.items.map((item) => (
                    <ItemEditForm
                      key={item.id}
                      item={item}
                      categoryId={category.id}
                      categories={menu.categories}
                    />
                  ))}

                  {category.items.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-sm text-ink-soft">
                      Sin elementos en esta categoría todavía.
                    </p>
                  ) : null}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </main>
  );
}
