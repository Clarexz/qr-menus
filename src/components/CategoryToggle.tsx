"use client";

import { useTransition } from "react";
import { toggleCategoryAction } from "@/app/dashboard/actions";

interface CategoryToggleProps {
  categoryId: string;
  isAvailable?: boolean;
}

export default function CategoryToggle({
  categoryId,
  isAvailable = true,
}: CategoryToggleProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        startTransition(async () => {
          await toggleCategoryAction(formData);
        });
      }}
      onClick={(e) => e.stopPropagation()}
      className="flex items-center gap-2"
    >
      <input type="hidden" name="categoryId" value={categoryId} />
      <label
        className={[
          "flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all shadow-2xs",
          isAvailable
            ? "border-olive/30 bg-olive/10 text-olive hover:bg-olive/15"
            : "border-line bg-white/80 text-ink-soft opacity-70 hover:opacity-100",
          isPending ? "opacity-50 cursor-wait" : "",
        ].join(" ")}
        title={isAvailable ? "Haz clic para ocultar del menú" : "Haz clic para mostrar en el menú"}
      >
        <input
          type="checkbox"
          name="available"
          defaultChecked={isAvailable}
          onChange={(e) => e.currentTarget.form?.requestSubmit()}
          className="h-3.5 w-3.5 rounded border-line accent-terracotta cursor-pointer"
        />
        <span>{isAvailable ? "Categoría activa" : "Oculta del menú"}</span>
      </label>
    </form>
  );
}
