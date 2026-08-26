"use client";

import { useTransition } from "react";
import { deleteCategoryAction } from "@/app/dashboard/actions";

interface DeleteCategoryButtonProps {
  categoryId: string;
  categoryName: string;
  itemCount: number;
}

export default function DeleteCategoryButton({
  categoryId,
  categoryName,
  itemCount,
}: DeleteCategoryButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation();

    const message =
      itemCount > 0
        ? `La categoría "${categoryName}" contiene ${itemCount} ${
            itemCount === 1 ? "platillo" : "platillos"
          }. ¿Deseas eliminarla junto con sus platillos?`
        : `¿Eliminar la categoría "${categoryName}"?`;

    if (!confirm(message)) return;

    startTransition(async () => {
      const formData = new FormData();
      formData.set("categoryId", categoryId);
      await deleteCategoryAction(formData);
    });
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="flex h-7 w-7 items-center justify-center rounded-lg border border-transparent text-ink-soft hover:border-line hover:bg-cream hover:text-terracotta transition-colors opacity-70 hover:opacity-100 disabled:opacity-30"
      title={`Eliminar categoría "${categoryName}"`}
      aria-label={`Eliminar categoría "${categoryName}"`}
    >
      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    </button>
  );
}
