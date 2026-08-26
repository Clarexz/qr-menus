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
      <header className="border-b border-line bg-card/50 px-6 pb-6 pt-8 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Administración
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
              Editar Menú
            </h1>
            <p className="mt-1 text-sm text-ink-soft">
              Gestiona platillos, precios, imágenes y disponibilidad.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-8">
        {/* Formulario para agregar elemento con Toast y Spinner */}
        <section className="mb-12">
          <h2 className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive">
            Agregar nuevo platillo
            <span className="h-px flex-1 bg-line" />
          </h2>

          <ItemCreateForm categories={menu.categories} />
        </section>

        {/* Lista de categorías y sus platillos */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive">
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
                  "group rounded-2xl border transition-all p-4",
                  isAvailable
                    ? "border-line bg-card/60"
                    : "border-dashed border-line bg-card/30 opacity-75",
                ].join(" ")}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive select-none [&::-webkit-details-marker]:hidden">
                  <div className="flex items-center gap-3">
                    <svg
                      aria-hidden
                      viewBox="0 0 20 20"
                      className="h-4 w-4 shrink-0 fill-none stroke-current stroke-[2.5] transition-transform group-open:rotate-90"
                    >
                      <path d="M7 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className={isAvailable ? "text-ink font-bold" : "text-ink-soft line-through"}>
                      {category.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <CategoryToggle
                      categoryId={category.id}
                      isAvailable={isAvailable}
                    />
                    <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs normal-case tracking-normal text-ink-soft font-medium">
                      {category.items.length} {category.items.length === 1 ? "platillo" : "platillos"}
                    </span>
                    <DeleteCategoryButton
                      categoryId={category.id}
                      categoryName={category.name}
                      itemCount={category.items.length}
                    />
                  </div>
                </summary>

                <div className="mt-4 space-y-4 pt-2">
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
