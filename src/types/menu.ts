/**
 * Re-exporta los tipos desde lib/menu para que los componentes nuevos
 * puedan importarlos sin duplicar definiciones.
 *
 * Los componentes de /menu público usan estos tipos; el dashboard
 * sigue usando los de lib/menu directamente.
 */
export type { MenuItem, MenuCategory as Category, MenuData } from "@/lib/menu";

/** Alias conveniente para el bloque de negocio */
export type { MenuData as MenuDataFull } from "@/lib/menu";

/** Tipo del campo business extraído del MenuData */
export type Business = import("@/lib/menu").MenuData["business"];
