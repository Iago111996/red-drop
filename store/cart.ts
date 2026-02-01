import type { CartItem, Product } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface Coupon {
  code: string;
  discount: number;
  type: "percentage" | "fixed";
}

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  couponCode: string | null;
  couponDiscount: number;

  // Actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (coupon: Coupon | { code: string; discount: number }) => void;
  removeCoupon: () => void;

  // Computed
  getSubtotal: (userType?: "B2C" | "B2B") => number;
  getDiscount: () => number;
  getTotal: (userType?: "B2C" | "B2B") => number;
  getItemCount: () => number;
  getItemQuantity: (productId: string) => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      couponCode: null,
      couponDiscount: 0,

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: `${product.id}-${Date.now()}`,
                product,
                quantity,
              },
            ],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item,
          ),
        }));
      },

      clearCart: () => {
        set({ items: [], couponCode: null, couponDiscount: 0 });
      },

      applyCoupon: (couponData) => {
        const coupon: Coupon = {
          code: couponData.code,
          discount: couponData.discount,
          type: "type" in couponData ? couponData.type : "percentage",
        };
        set({
          coupon,
          couponCode: coupon.code,
          couponDiscount: coupon.discount,
        });
      },

      removeCoupon: () => {
        set({ coupon: null, couponCode: null, couponDiscount: 0 });
      },

      getSubtotal: (userType = "B2C") => {
        const items = get().items;
        return items.reduce((total, item) => {
          const price =
            userType === "B2B" ? item.product.priceB2B : item.product.priceB2C;
          return total + price * item.quantity;
        }, 0);
      },

      getDiscount: () => {
        return get().couponDiscount;
      },

      getTotal: (userType = "B2C") => {
        const subtotal = get().getSubtotal(userType);
        const discount = get().getDiscount();
        return Math.max(0, subtotal - discount);
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },

      getItemQuantity: (productId) => {
        const item = get().items.find((item) => item.product.id === productId);
        return item?.quantity || 0;
      },
    }),
    {
      name: "gota-vermelha-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
