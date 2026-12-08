import type { ProductPreview } from "./product";

export interface CartItem {
  product: ProductPreview;
  quantity: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export interface CartResponse {
  success: boolean;
  message?: string;
  cart: Cart;
}

export type QuantityAction = "increase" | "decrease";
