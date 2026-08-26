import { promises as fs } from "fs";
import path from "path";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  available: boolean;
  /** URL de imagen única (campo original, se mantiene por compatibilidad) */
  imageUrl: string;
  /** Hasta 2 URLs de imagen para mostrar en el menú público */
  images: string[];
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
  /** Indica si la categoría está activa/visible en el menú público (por defecto true) */
  available?: boolean;
};

export type MenuData = {
  business: {
    name: string;
    tagline: string;
    cuisineType: string;
    logoUrl: string;
    coverImage: string;
    primaryColor: string;
    accentColor: string;
  };
  categories: MenuCategory[];
};

const MENU_PATH = path.join(process.cwd(), "data", "menu.json");
const KV_KEY = "menu:casamilpa";

// Variables de entorno para Vercel KV / Upstash Redis
function getKvConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url, token };
  }
  return null;
}

export async function getMenu(): Promise<MenuData> {
  const kv = getKvConfig();

  // 1. Si Vercel KV / Upstash está configurado, intentar leer de la base de datos en la nube
  if (kv) {
    try {
      const res = await fetch(`${kv.url}/get/${KV_KEY}`, {
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { result: string | null };
        if (json.result) {
          const parsed = (typeof json.result === "string"
            ? JSON.parse(json.result)
            : json.result) as MenuData;
          return sanitizeMenuData(parsed);
        }
      }
    } catch (err) {
      console.warn("Could not read from cloud KV, falling back to local json:", err);
    }
  }

  // 2. Fallback local a data/menu.json
  try {
    const raw = await fs.readFile(MENU_PATH, "utf-8");
    const data = JSON.parse(raw) as MenuData;
    const sanitized = sanitizeMenuData(data);

    // Si KV está activo pero no tenía datos, sembrar los datos iniciales
    if (kv) {
      writeMenu(sanitized).catch(() => {});
    }

    return sanitized;
  } catch (error) {
    console.error("Error reading menu data:", error);
    return {
      business: {
        name: "Casa Milpa",
        tagline: "Cocina mexicana de raíz",
        cuisineType: "Mexicana · Cocina de temporada",
        logoUrl: "",
        coverImage: "",
        primaryColor: "#9C4221",
        accentColor: "#5b6b3f",
      },
      categories: [],
    };
  }
}

function sanitizeMenuData(data: MenuData): MenuData {
  data.categories = data.categories || [];
  data.categories.forEach((category) => {
    category.items = category.items || [];
    category.items.forEach((item) => {
      item.images = Array.isArray(item.images) ? item.images : [];
      item.available = item.available !== false;
    });
  });
  return data;
}

export async function writeMenu(menu: MenuData): Promise<void> {
  const kv = getKvConfig();

  // 1. Si Vercel KV está configurado, guardar en la nube
  if (kv) {
    try {
      await fetch(`${kv.url}/set/${KV_KEY}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kv.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(menu),
      });
    } catch (err) {
      console.error("Error saving to cloud KV:", err);
    }
  }

  // 2. Intentar guardar en disco local (útil en localhost)
  try {
    await fs.writeFile(MENU_PATH, `${JSON.stringify(menu, null, 2)}\n`, "utf-8");
  } catch {
    // En Vercel Serverless fs.writeFile puede fallar por ser read-only filesystem; es esperado.
  }
}

function findItem(menu: MenuData, categoryId: string, itemId: string) {
  let category = menu.categories.find((c) => c.id === categoryId);
  let item = category?.items.find((i) => i.id === itemId);

  if (!item) {
    for (const c of menu.categories) {
      const found = c.items.find((i) => i.id === itemId);
      if (found) {
        category = c;
        item = found;
        break;
      }
    }
  }

  return { category, item };
}

export async function updateItem(
  categoryId: string,
  itemId: string,
  updates: {
    name: string;
    description: string;
    price: number;
    available: boolean;
    targetCategoryId: string;
    images: string[];
  }
): Promise<void> {
  const menu = await getMenu();
  const { category, item } = findItem(menu, categoryId, itemId);
  if (!category || !item) {
    console.warn(`Item not found for update: ${itemId} in category ${categoryId}`);
    return;
  }

  item.name = String(updates.name || item.name).trim();
  item.description = String(updates.description ?? item.description).trim();
  item.price = Number.isFinite(updates.price) ? updates.price : item.price;
  item.available = Boolean(updates.available);
  item.images = Array.isArray(updates.images) ? updates.images : [];
  item.imageUrl = item.images[0] || "";

  if (updates.targetCategoryId && updates.targetCategoryId !== category.id) {
    const targetCategory = menu.categories.find((c) => c.id === updates.targetCategoryId);
    if (targetCategory) {
      category.items = category.items.filter((i) => i.id !== itemId);
      targetCategory.items.push(item);
    }
  }

  await writeMenu(menu);
}

export async function deleteItem(categoryId: string, itemId: string): Promise<void> {
  const menu = await getMenu();
  let found = false;

  for (const cat of menu.categories) {
    const prevLength = cat.items.length;
    cat.items = cat.items.filter((i) => i.id !== itemId);
    if (cat.items.length !== prevLength) {
      found = true;
    }
  }

  if (found) {
    await writeMenu(menu);
  }
}

export async function createItem(
  categoryId: string,
  item: { name: string; description: string; price: number; available: boolean; images: string[] }
): Promise<void> {
  const menu = await getMenu();
  const category = menu.categories.find((c) => c.id === categoryId);
  if (!category) return;

  const id = `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const images = Array.isArray(item.images) ? item.images : [];

  category.items.push({
    id,
    name: String(item.name).trim(),
    description: String(item.description ?? "").trim(),
    price: Number.isFinite(item.price) ? item.price : 0,
    available: Boolean(item.available),
    imageUrl: images[0] || "",
    images,
  });

  await writeMenu(menu);
}

export async function toggleCategoryAvailability(
  categoryId: string,
  available: boolean
): Promise<void> {
  const menu = await getMenu();
  const category = menu.categories.find((c) => c.id === categoryId);
  if (!category) return;
  category.available = available;
  await writeMenu(menu);
}

export async function createCategory(name: string): Promise<void> {
  const menu = await getMenu();
  const slug = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const id = `cat-${slug || Date.now().toString(36)}`;

  let finalId = id;
  let counter = 1;
  while (menu.categories.some((c) => c.id === finalId)) {
    finalId = `${id}-${counter}`;
    counter++;
  }

  menu.categories.push({
    id: finalId,
    name: name.trim(),
    items: [],
    available: true,
  });

  await writeMenu(menu);
}

export async function deleteCategory(categoryId: string): Promise<void> {
  const menu = await getMenu();
  menu.categories = menu.categories.filter((c) => c.id !== categoryId);
  await writeMenu(menu);
}

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("es-MX")}`;
}
