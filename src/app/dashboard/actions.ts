"use server";

import { revalidatePath } from "next/cache";
import {
  createCategory,
  createItem,
  deleteCategory,
  deleteItem,
  toggleCategoryAvailability,
  updateItem,
} from "@/lib/menu";

function refresh() {
  try {
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/menu");
    revalidatePath("/menu");
  } catch (error) {
    console.error("Error revalidating paths:", error);
  }
}

export async function updateItemAction(formData: FormData): Promise<void> {
  try {
    const categoryId = String(formData.get("categoryId") ?? "");
    const itemId = String(formData.get("itemId") ?? "");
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

    await updateItem(categoryId, itemId, {
      name,
      description,
      price,
      available,
      targetCategoryId,
      images,
    });
    refresh();
  } catch (error) {
    console.error("Error in updateItemAction:", error);
  }
}

export async function deleteItemAction(formData: FormData): Promise<void> {
  try {
    const categoryId = String(formData.get("categoryId") ?? "");
    const itemId = String(formData.get("itemId") ?? "");
    if (!itemId) return;

    await deleteItem(categoryId, itemId);
    refresh();
  } catch (error) {
    console.error("Error in deleteItemAction:", error);
  }
}

export async function createItemAction(formData: FormData): Promise<void> {
  try {
    const categoryId = String(formData.get("categoryId") ?? "");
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
  } catch (error) {
    console.error("Error in createItemAction:", error);
  }
}

export async function toggleCategoryAction(formData: FormData): Promise<void> {
  try {
    const categoryId = String(formData.get("categoryId") ?? "");
    const available = formData.get("available") === "on";

    if (!categoryId) return;

    await toggleCategoryAvailability(categoryId, available);
    refresh();
  } catch (error) {
    console.error("Error in toggleCategoryAction:", error);
  }
}

export async function createCategoryAction(formData: FormData): Promise<void> {
  try {
    const name = String(formData.get("name") ?? "").trim();
    if (!name) return;

    await createCategory(name);
    refresh();
  } catch (error) {
    console.error("Error in createCategoryAction:", error);
  }
}

export async function deleteCategoryAction(formData: FormData): Promise<void> {
  try {
    const categoryId = String(formData.get("categoryId") ?? "");
    if (!categoryId) return;

    await deleteCategory(categoryId);
    refresh();
  } catch (error) {
    console.error("Error in deleteCategoryAction:", error);
  }
}
