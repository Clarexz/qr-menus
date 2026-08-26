import type { MenuCategory } from "@/lib/menu";
import MenuItemCard from "./MenuItemCard";

interface CategorySectionProps {
  category: MenuCategory;
}

export default function CategorySection({ category }: CategorySectionProps) {
  return (
    <section id={category.id} className="scroll-mt-28 py-8">
      <h2 className="font-display mb-1 text-xl font-semibold tracking-tight text-ink">
        {category.name}
      </h2>
      <div
        className="mb-4 h-px w-8"
        style={{ backgroundColor: "var(--brand-primary)" }}
        aria-hidden="true"
      />
      <div className="divide-y divide-separator">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
