"use client";

import { useTransition, useState } from "react";
import type { MenuItem, MenuCategory } from "@/lib/menu";
import ImageUploader from "@/components/ImageUploader";
import { updateItemAction, deleteItemAction } from "@/app/dashboard/actions";
import { useToast } from "@/components/Toast";

interface ItemEditFormProps {
  item: MenuItem;
  categoryId: string;
  categories: MenuCategory[];
}

export default function ItemEditForm({
  item,
  categoryId,
  categories,
}: ItemEditFormProps) {
  const [isPending, startTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [justSaved, setJustSaved] = useState(false);
  const { showToast } = useToast();

  function handleSave(formData: FormData) {
    startTransition(async () => {
      await updateItemAction(formData);
      setJustSaved(true);
      showToast(`✓ Cambios guardados en "${item.name}"`);
      setTimeout(() => setJustSaved(false), 2000);
    });
  }

  function handleDelete(formData: FormData) {
    if (!confirm(`¿Estás seguro de eliminar "${item.name}"?`)) return;

    startDeleteTransition(async () => {
      await deleteItemAction(formData);
      showToast(`Platillo "${item.name}" eliminado`, "info");
    });
  }

  return (
    <form
      action={handleSave}
      className="rounded-xl border border-line bg-card p-4 sm:p-5 shadow-xs transition-all"
    >
      <input type="hidden" name="categoryId" value={categoryId} />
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
              defaultValue={categoryId}
              className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          {/* Selector interactivo de imágenes */}
          <ImageUploader initialImages={item.images ?? []} />

          <label className="flex items-center gap-2 text-xs font-medium text-ink-soft sm:col-span-2">
            <input
              type="checkbox"
              name="available"
              defaultChecked={item.available}
              className="h-4 w-4 rounded border-line accent-terracotta"
            />
            Disponible en el menú
          </label>
        </div>

        <div className="flex gap-2 sm:flex-col">
          <button
            type="submit"
            disabled={isPending}
            className={[
              "flex-1 rounded-lg px-4 py-2 text-sm font-semibold text-cream transition-all shadow-xs sm:flex-none flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60",
              justSaved
                ? "bg-olive text-white"
                : "bg-terracotta hover:bg-terracotta-dark",
            ].join(" ")}
          >
            {isPending ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span>Guardando...</span>
              </>
            ) : justSaved ? (
              <span>✓ Guardado</span>
            ) : (
              <span>Guardar</span>
            )}
          </button>

          <button
            type="submit"
            formAction={handleDelete}
            disabled={isDeleting || isPending}
            className="flex-1 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:border-terracotta hover:text-terracotta sm:flex-none disabled:opacity-40 cursor-pointer"
          >
            {isDeleting ? "Borrando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </form>
  );
}
