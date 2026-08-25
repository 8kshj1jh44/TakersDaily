import { create } from "zustand";
import { OATMILK_UPGRADE } from "@/data/menu";

export type Fulfillment = "pickup" | "delivery";
export type PaymentMethod = "cod" | "gcash";

export const DELIVERY_FEE = 25;

export interface CartItem {
  itemId: string;
  name: string;
  unitPrice: number;
  oatmilk: boolean;
  qty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  fulfillment: Fulfillment;
  paymentMethod: PaymentMethod;
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (index: number) => void;
  updateQty: (index: number, qty: number) => void;
  setFulfillment: (fulfillment: Fulfillment) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export function lineTotal(item: CartItem): number {
  return (item.unitPrice + (item.oatmilk ? OATMILK_UPGRADE : 0)) * item.qty;
}

export function subtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + lineTotal(item), 0);
}

export function totalWithDelivery(
  items: CartItem[],
  fulfillment: Fulfillment
): number {
  // Delivery is a single one-time fee per checkout, never per cup.
  const deliveryFee = fulfillment === "delivery" ? DELIVERY_FEE : 0;
  return subtotal(items) + deliveryFee;
}

export const useCart = create<CartState>((set) => ({
  items: [],
  isOpen: false,
  fulfillment: "pickup",
  paymentMethod: "cod",

  addItem: (item) =>
    set((state) => {
      const index = state.items.findIndex(
        (i) => i.itemId === item.itemId && i.oatmilk === item.oatmilk
      );
      if (index >= 0) {
        const items = [...state.items];
        items[index] = { ...items[index], qty: items[index].qty + 1 };
        return { items };
      }
      return { items: [...state.items, { ...item, qty: 1 }] };
    }),

  removeItem: (index) =>
    set((state) => ({ items: state.items.filter((_, i) => i !== index) })),

  updateQty: (index, qty) =>
    set((state) => {
      const items = [...state.items];
      if (qty <= 0) {
        items.splice(index, 1);
      } else {
        items[index] = { ...items[index], qty };
      }
      return { items };
    }),

  setFulfillment: (fulfillment) => set({ fulfillment }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),

  clear: () => set({ items: [] }),

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
}));