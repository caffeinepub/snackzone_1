import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Order {
    totalAmount: bigint;
    timestamp: bigint;
    items: Array<CartItem>;
}
export interface ComboDeal {
    originalPrice: bigint;
    dealPrice: bigint;
    name: string;
    description: string;
    imageUrl: string;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface Review {
    name: string;
    productId: bigint;
    comment: string;
    timestamp: bigint;
    rating: bigint;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    category: ProductCategory;
    price: bigint;
}
export enum ProductCategory {
    StreetStyle = "StreetStyle",
    SweetSnacks = "SweetSnacks",
    HealthySnacks = "HealthySnacks",
    ChipsNamkeen = "ChipsNamkeen"
}
export interface backendInterface {
    addReview(productId: bigint, rating: bigint, comment: string, name: string): Promise<void>;
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    clearCart(): Promise<void>;
    getCart(): Promise<Array<CartItem>>;
    getComboDeals(): Promise<Array<ComboDeal>>;
    getOrderHistory(): Promise<Array<Order>>;
    getProductCatalog(): Promise<Array<Product>>;
    getProductReviews(productId: bigint): Promise<Array<Review>>;
    getProductsByCategory(category: ProductCategory): Promise<Array<Product>>;
    getRecentReviews(): Promise<Array<Review>>;
    placeOrder(): Promise<void>;
    removeFromCart(productId: bigint): Promise<void>;
    updateCartItem(productId: bigint, newQuantity: bigint): Promise<void>;
}
