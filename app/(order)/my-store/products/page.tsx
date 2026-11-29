import type { Metadata } from "next";

import {
  addStoreProduct,
  addStoreSection,
  appealStoreProductFlag,
  removeStoreProduct,
  removeStoreSection,
  saveStoreProduct,
  saveStoreSection,
  setStoreProductSoldOut,
  uploadNewProductPhoto,
  uploadStoreProductPhoto,
} from "@/app/(order)/my-store/actions";
import { MenuEditor, type MenuActions } from "@/components/kitchen/MenuEditor";
import { getActiveCategories } from "@/lib/categories-data";
import { getStoreSections, requireStoreOwner } from "@/lib/store/data";

export const metadata: Metadata = { title: "Products · Your store · Karrigo" };

// The same editor as a kitchen's menu, pointed at the store's catalog.
const actions: MenuActions = {
  addDish: addStoreProduct,
  addSection: addStoreSection,
  appealFlag: appealStoreProductFlag,
  removeDish: removeStoreProduct,
  removeSection: removeStoreSection,
  saveDish: saveStoreProduct,
  saveSection: saveStoreSection,
  setSoldOut: setStoreProductSoldOut,
  uploadDishPhoto: uploadStoreProductPhoto,
  uploadNewPhoto: uploadNewProductPhoto,
};

export default async function StoreProductsPage() {
  const store = await requireStoreOwner();
  const [sections, categories] = await Promise.all([getStoreSections(), getActiveCategories()]);
  return (
    <MenuEditor
      kitchenName={store.name}
      sections={sections}
      categories={categories}
      side="GROCERY"
      actions={actions}
    />
  );
}
