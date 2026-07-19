import { revalidateTag, revalidatePath } from 'next/cache';

export function invalidateCatalogCache() {
  try {
    revalidateTag('catalog', 'max');
    revalidatePath('/shop');
  } catch (err) {
    // Graceful fallback for non-request environments
  }
}
