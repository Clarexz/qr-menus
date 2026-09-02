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
      className="flex items-center"
    >
      <input type="hidden" name="categoryId" value={categoryId} />
      <label
        className={[
          "group flex cursor-pointer items-center gap-2 rounded-lg py-1 px-1.5 transition-colors select-none",
          isPending ? "opacity-50 cursor-wait" : "hover:bg-cream active:opacity-75",
        ].join(" ")}
        title={
          isAvailable
            ? "Desmarca para ocultar esta sección del menú público"
            : "Marca para hacer visible esta sección en el menú público"
        }
      >
        {/* Checkbox cuadrado claramente reconocible */}
        <input
          type="checkbox"
          name="available"
          defaultChecked={isAvailable}
          disabled={isPending}
          onChange={(e) => e.currentTarget.form?.requestSubmit()}
          className="h-4 w-4 rounded border-2 border-line bg-white accent-terracotta transition-colors cursor-pointer shrink-0 focus:outline-hidden"
        />

        <span className="text-xs font-semibold tracking-normal select-none">
          {isPending ? (
            <span className="text-ink-soft italic">Guardando...</span>
          ) : isAvailable ? (
            <span className="text-olive flex items-center gap-1 font-semibold">
              Activa
              <span className="hidden sm:inline font-normal text-ink-soft/80">en menú</span>
            </span>
          ) : (
            <span className="text-ink-soft">
              Oculta
              <span className="hidden sm:inline font-normal text-ink-soft/60">del menú</span>
            </span>
          )}
        </span>
      </label>
    </form>
  );
}
