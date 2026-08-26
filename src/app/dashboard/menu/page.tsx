import { getMenu } from "@/lib/menu";
import ImageUploader from "@/components/ImageUploader";
import CategoryToggle from "@/components/CategoryToggle";
import AddCategoryForm from "@/components/AddCategoryForm";
import DeleteCategoryButton from "@/components/DeleteCategoryButton";
import { createItemAction, deleteItemAction, updateItemAction } from "../actions";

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
        {/* Formulario para agregar elemento */}
        <section className="mb-12">
          <h2 className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive">
            Agregar nuevo platillo
            <span className="h-px flex-1 bg-line" />
          </h2>

          <form
            action={createItemAction}
            className="grid grid-cols-1 gap-4 rounded-2xl border border-dashed border-line bg-card p-5 sm:grid-cols-2 sm:p-6"
          >
            <label className="text-xs font-medium text-ink-soft sm:col-span-2">
              Nombre del platillo
              <input
                name="name"
                required
                placeholder="Ej. Tacos al Pastor"
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft/40"
              />
            </label>

            <label className="text-xs font-medium text-ink-soft sm:col-span-2">
              Descripción
              <textarea
                name="description"
                rows={2}
                placeholder="Ingredientes, preparación o detalles del platillo..."
                className="mt-1 w-full resize-none rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft/40"
              />
            </label>

            <label className="text-xs font-medium text-ink-soft">
              Precio (MXN)
              <input
                name="price"
                type="number"
                min={0}
                step="1"
                required
                placeholder="150"
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft/40"
              />
            </label>

            <label className="text-xs font-medium text-ink-soft">
              Categoría
              <select
                name="categoryId"
                defaultValue={menu.categories[0]?.id}
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
              >
                {menu.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Componente interactivo para subir fotos con preview */}
            <ImageUploader />

            <label className="flex items-center gap-2 text-xs font-medium text-ink-soft sm:col-span-2 pt-1">
              <input
                type="checkbox"
                name="available"
                defaultChecked
                className="h-4 w-4 rounded border-line accent-terracotta"
              />
              Disponible en el menú
            </label>

            <button
              type="submit"
              className="rounded-lg bg-terracotta px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark sm:col-span-2"
            >
              + Agregar al menú
            </button>
          </form>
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
                  <form
                    key={item.id}
                    action={updateItemAction}
                    className="rounded-xl border border-line bg-card p-4 sm:p-5 shadow-sm"
                  >
                    <input type="hidden" name="categoryId" value={category.id} />
                    <input type="hidden" name="itemId" value={item.id} />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="text-xs font-medium text-ink-soft sm:col-span-2">
                          Nombre
                          <input
                            name="name"
                            defaultValue={item.name}
                            required
                            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
                          />
                        </label>

                        <label className="text-xs font-medium text-ink-soft sm:col-span-2">
                          Descripción
                          <textarea
                            name="description"
                            defaultValue={item.description}
                            rows={2}
                            className="mt-1 w-full resize-none rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
                          />
                        </label>

                        <label className="text-xs font-medium text-ink-soft">
                          Precio (MXN)
                          <input
                            name="price"
                            type="number"
                            min={0}
                            step="1"
                            defaultValue={item.price}
                            required
                            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
                          />
                        </label>

                        <label className="text-xs font-medium text-ink-soft">
                          Mover a Categoría
                          <select
                            name="targetCategoryId"
                            defaultValue={category.id}
                            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
                          >
                            {menu.categories.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </label>

                        {/* ImageUploader para edición */}
                        <ImageUploader initialImages={item.images ?? []} />

                        <label className="flex items-center gap-2 text-xs font-medium text-ink-soft sm:col-span-2">
                          <input
                            type="checkbox"
                            name="available"
                            defaultChecked={item.available}
                            className="h-4 w-4 rounded border-line accent-terracotta"
                          />
                          Disponible
                        </label>
                      </div>

                      <div className="flex gap-2 sm:flex-col">
                        <button
                          type="submit"
                          className="flex-1 rounded-lg bg-terracotta px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark sm:flex-none"
                        >
                          Guardar
                        </button>
                        <button
                          type="submit"
                          formAction={deleteItemAction}
                          className="flex-1 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:border-terracotta hover:text-terracotta sm:flex-none"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </form>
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
