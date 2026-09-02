"use client";

import { useTransition, useRef } from "react";
import type { MenuCategory } from "@/lib/menu";
import ImageUploader from "@/components/ImageUploader";
import { createItemAction } from "@/app/dashboard/actions";
import { useToast } from "@/components/Toast";

interface ItemCreateFormProps {
  categories: MenuCategory[];
}

export default function ItemCreateForm({ categories }: ItemCreateFormProps) {
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const { showToast } = useToast();

  function handleSubmit(formData: FormData) {
    const name = String(formData.get("name") ?? "").trim();

    startTransition(async () => {
      await createItemAction(formData);
      formRef.current?.reset();
      showToast(`✓ Platillo "${name || "Nuevo"}" agregado con éxito`);
    });
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="grid grid-cols-1 gap-3.5 rounded-2xl border border-dashed border-line bg-card p-3.5 sm:grid-cols-2 sm:gap-4 sm:p-6 shadow-xs"
    >
      <label className="text-xs font-medium text-ink-soft sm:col-span-2">
        Nombre del platillo
        <input
          name="name"
          required
          placeholder="Ej. Tacos al Pastor"
          className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft/40 focus:border-terracotta focus:outline-hidden"
        />
      </label>

      <label className="text-xs font-medium text-ink-soft sm:col-span-2">
        Descripción
        <textarea
          name="description"
          rows={2}
          placeholder="Ingredientes, preparación o detalles del platillo..."
          className="mt-1 w-full resize-none rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft/40 focus:border-terracotta focus:outline-hidden"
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
          className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft/40 focus:border-terracotta focus:outline-hidden"
        />
      </label>

      <label className="text-xs font-medium text-ink-soft">
        Categoría
        <div className="relative mt-1">
          <select
            name="categoryId"
            defaultValue={categories[0]?.id}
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
        disabled={isPending}
        className="rounded-lg bg-terracotta px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark sm:col-span-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
      >
        {isPending ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <span>Guardando platillo...</span>
          </>
        ) : (
          <span>+ Agregar al menú</span>
        )}
      </button>
    </form>
  );
}
