"use client";

import { useState, useRef, useTransition } from "react";
import { createCategoryAction } from "@/app/dashboard/actions";

export default function AddCategoryForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    const name = String(formData.get("name") ?? "").trim();
    if (!name) return;

    startTransition(async () => {
      await createCategoryAction(formData);
      setIsOpen(false);
      formRef.current?.reset();
    });
  }

  return (
    <div>
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-terracotta px-4 py-2 text-xs sm:text-sm font-semibold text-cream shadow-sm transition-all hover:bg-terracotta-dark hover:shadow-md active:scale-95 cursor-pointer"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span>Nueva Categoría</span>
        </button>
      ) : (
        <form
          ref={formRef}
          action={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl border border-line bg-card p-3 shadow-sm sm:gap-3 w-full sm:w-auto"
        >
          <div className="w-full sm:w-64">
            <input
              name="name"
              required
              autoFocus
              placeholder="Nombre de la nueva categoría"
              className="w-full rounded-lg border border-line bg-white px-3 py-1.5 text-xs text-ink placeholder:text-ink-soft/40 focus:border-terracotta focus:outline-hidden"
            />
          </div>

          <div className="flex items-center gap-2 justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 sm:flex-none rounded-lg bg-terracotta px-3.5 py-1.5 text-xs font-semibold text-cream transition-colors hover:bg-terracotta-dark disabled:opacity-50"
            >
              {isPending ? "Creando..." : "Crear Categoría"}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink-soft hover:bg-cream"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
