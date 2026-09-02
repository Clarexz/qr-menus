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
      className="group/del flex min-h-[42px] sm:min-h-[44px] items-center gap-2 px-3 py-1.5 shrink-0 rounded-xl border border-red-200/90 bg-red-50/90 text-red-600 shadow-2xs transition-all hover:bg-red-600 hover:border-red-600 hover:text-white active:scale-95 cursor-pointer disabled:opacity-40"
      title={`Eliminar sección "${categoryName}"`}
      aria-label={`Eliminar sección "${categoryName}"`}
    >
      {isPending ? (
        <svg className="h-4 w-4 animate-spin text-red-600 group-hover/del:text-white shrink-0" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : (
        <svg className="h-4 w-4 transition-transform group-hover/del:scale-110 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      )}
      <div className="flex flex-col text-left leading-[1.15] text-[11px] sm:text-xs font-bold tracking-tight">
        <span>{isPending ? "Borrando" : "Borrar"}</span>
        <span>sección</span>
      </div>
    </button>
  );
}
