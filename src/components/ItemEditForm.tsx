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
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const { showToast } = useToast();

  function handleSave(formData: FormData) {
    startTransition(async () => {
      await updateItemAction(formData);
      setJustSaved(true);
      showToast(`✓ Cambios guardados en "${item.name}"`);
      setTimeout(() => setJustSaved(false), 2000);
    });
  }

  function handleConfirmDelete() {
    startDeleteTransition(async () => {
      const formData = new FormData();
      formData.set("categoryId", categoryId);
      formData.set("itemId", item.id);
      await deleteItemAction(formData);
      setIsDeleteModalOpen(false);
      showToast(`Platillo "${item.name}" eliminado`, "info");
    });
  }

  return (
    <form
      action={handleSave}
      className="rounded-xl border border-line bg-card p-3 sm:p-5 shadow-xs transition-all"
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
              className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-terracotta focus:outline-hidden"
            />
          </label>

          <label className="text-xs font-medium text-ink-soft sm:col-span-2">
            Descripción
            <textarea
              name="description"
              defaultValue={item.description}
              rows={2}
              className="mt-1 w-full resize-none rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-terracotta focus:outline-hidden"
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
              className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-terracotta focus:outline-hidden"
            />
          </label>

          <label className="text-xs font-medium text-ink-soft">
            Mover a Categoría
            <div className="relative mt-1">
              <select
                name="targetCategoryId"
                defaultValue={categoryId}
                className="w-full appearance-none rounded-lg border border-line bg-white pl-3 pr-9 py-2 text-sm text-ink focus:border-terracotta focus:outline-hidden cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-ink-soft">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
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
            type="button"
            onClick={() => setIsDeleteModalOpen(true)}
            disabled={isDeleting || isPending}
            className="flex-1 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:border-red-300 hover:text-red-600 sm:flex-none disabled:opacity-40 cursor-pointer"
          >
            Eliminar
          </button>
        </div>
      </div>

      {/* Popup modal simple de confirmación para eliminar producto */}
      {isDeleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={() => !isDeleting && setIsDeleteModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-line bg-card p-5 sm:p-6 shadow-2xl transition-all select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100/80 text-red-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-lg font-bold text-ink">
                  ¿Eliminar platillo?
                </h3>
                <p className="text-[11px] text-ink-soft">
                  Esta acción no se puede deshacer
                </p>
              </div>
            </div>

            <p className="text-xs text-ink-soft leading-relaxed mb-5">
              ¿Estás seguro de que deseas eliminar <strong className="text-ink font-bold">&ldquo;{item.name}&rdquo;</strong> de la carta?
            </p>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isDeleting}
                className="rounded-xl border border-line bg-white/80 px-4 py-2 text-xs font-semibold text-ink-soft hover:bg-cream hover:text-ink active:scale-95 transition-all cursor-pointer disabled:opacity-40"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-red-700 active:scale-95 transition-all cursor-pointer disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Eliminando...</span>
                  </>
                ) : (
                  <span>Sí, eliminar</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
