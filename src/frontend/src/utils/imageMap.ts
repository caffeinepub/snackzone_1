import { ProductCategory } from "../backend";

export function getCategoryImage(category: ProductCategory): string {
  switch (category) {
    case ProductCategory.ChipsNamkeen:
      return "/assets/generated/cat-chips.dim_400x300.jpg";
    case ProductCategory.SweetSnacks:
      return "/assets/generated/cat-sweet.dim_400x300.jpg";
    case ProductCategory.HealthySnacks:
      return "/assets/generated/cat-healthy.dim_400x300.jpg";
    case ProductCategory.StreetStyle:
      return "/assets/generated/cat-street.dim_400x300.jpg";
    default:
      return "/assets/generated/cat-chips.dim_400x300.jpg";
  }
}

export function getProductRating(productId: bigint): number {
  const base = Number(productId) % 10;
  return 4.0 + base * 0.1;
}
