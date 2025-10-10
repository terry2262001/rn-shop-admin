import type { Tables } from "@/supabase/types";

export type Product = Tables<"product">;

export type OrderItem = Tables<"order_item"> & {
  product: Product;
};

export type User = Tables<"users">;

export type OrderWithProducts = Tables<"order"> & {
  user: User;
  order_items: OrderItem[];
};

export type OrdersWithProducts = OrderWithProducts[];