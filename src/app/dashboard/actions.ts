"use server";

import { revalidatePath } from "next/cache";
import { createItem, deleteItem, updateItem } from "@/lib/menu";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/menu");
}

export async function updateItemAction(formData: FormData): Promise<void> {
  const categoryId = String(formData.get("categoryId"));
  const itemId = String(formData.get("itemId"));
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const available = formData.get("available") === "on";
  const targetCategoryId = String(formData.get("targetCategoryId") ?? categoryId);
  const images = [
    String(formData.get("image1") ?? "").trim(),
    String(formData.get("image2") ?? "").trim(),
  ].filter(Boolean);

  if (!name || Number.isNaN(price)) return;

  await updateItem(categoryId, itemId, { name, description, price, available, targetCategoryId, images });
  refresh();
}

export async function deleteItemAction(formData: FormData): Promise<void> {
  const categoryId = String(formData.get("categoryId"));
  const itemId = String(formData.get("itemId"));
  await deleteItem(categoryId, itemId);
  refresh();
}

export async function createItemAction(formData: FormData): Promise<void> {
  const categoryId = String(formData.get("categoryId"));
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const available = formData.get("available") === "on";
  const images = [
    String(formData.get("image1") ?? "").trim(),
    String(formData.get("image2") ?? "").trim(),
  ].filter(Boolean);

  if (!categoryId || !name || Number.isNaN(price)) return;

  await createItem(categoryId, { name, description, price, available, images });
  refresh();
}

export async function toggleCategoryAction(formData: FormData): Promise<void> {
  const categoryId = String(formData.get("categoryId"));
  const available = formData.get("available") === "on";

  if (!categoryId) return;

  const { toggleCategoryAvailability } = await import("@/lib/menu");
  await toggleCategoryAvailability(categoryId, available);
  refresh();
}

export async function createCategoryAction(formData: FormData): Promise<void> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;

  const { createCategory } = await import("@/lib/menu");
  await createCategory(name);
  refresh();
}

export async function deleteCategoryAction(formData: FormData): Promise<void> {
  const categoryId = String(formData.get("categoryId"));
  if (!categoryId) return;

  const { deleteCategory } = await import("@/lib/menu");
  await deleteCategory(categoryId);
  refresh();
}
