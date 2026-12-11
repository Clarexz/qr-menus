import type { MenuCategory } from "@/lib/menu";
import MenuItemCard from "./MenuItemCard";

interface CategorySectionProps {
  category: MenuCategory;
}

export default function CategorySection({ category }: CategorySectionProps) {
  return (
    <section id={category.id} className="scroll-mt-32 py-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-6 w-1.5 rounded-sm bg-sw-orange" aria-hidden="true" />
        <h2 className="font-condensed text-2xl font-extrabold uppercase tracking-wider text-sw-text">
          {category.name}
        </h2>
        <span className="h-px flex-1 bg-sw-line" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-3">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
