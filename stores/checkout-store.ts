import { create } from "zustand";

export interface Address {
  id?: string;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface CheckoutState {
  step: number;
  shippingAddress: Address | null;
  billingAddress: Address | null;
  sameAsShipping: boolean;
  paymentMethod: "card" | "mbway" | "multibanco" | "paypal" | null;
  shippingMethod: "standard" | "express" | null;
  notes: string;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setShippingAddress: (address: Address) => void;
  setBillingAddress: (address: Address) => void;
  setSameAsShipping: (same: boolean) => void;
  setPaymentMethod: (method: CheckoutState["paymentMethod"]) => void;
  setShippingMethod: (method: CheckoutState["shippingMethod"]) => void;
  setNotes: (notes: string) => void;
  reset: () => void;
}

const initialState = {
  step: 1,
  shippingAddress: null,
  billingAddress: null,
  sameAsShipping: true,
  paymentMethod: null,
  shippingMethod: "standard" as const,
  notes: "",
};

export const useCheckoutStore = create<CheckoutState>()((set, get) => ({
  ...initialState,

  setStep: (step) => set({ step }),

  nextStep: () => {
    const { step } = get();
    if (step < 4) {
      set({ step: step + 1 });
    }
  },

  prevStep: () => {
    const { step } = get();
    if (step > 1) {
      set({ step: step - 1 });
    }
  },

  setShippingAddress: (address) => {
    const { sameAsShipping } = get();
    set({
      shippingAddress: address,
      ...(sameAsShipping ? { billingAddress: address } : {}),
    });
  },

  setBillingAddress: (address) => set({ billingAddress: address }),

  setSameAsShipping: (same) => {
    const { shippingAddress } = get();
    set({
      sameAsShipping: same,
      ...(same && shippingAddress ? { billingAddress: shippingAddress } : {}),
    });
  },

  setPaymentMethod: (method) => set({ paymentMethod: method }),

  setShippingMethod: (method) => set({ shippingMethod: method }),

  setNotes: (notes) => set({ notes }),

  reset: () => set(initialState),
}));
