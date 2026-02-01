import type {
  Address,
  CheckoutData,
  CheckoutStep,
  CustomerData,
  DeliveryData,
  PaymentData,
} from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CheckoutState {
  data: CheckoutData;
  step: number;
  shippingAddress: Address | null;
  paymentMethod: string | null;

  // Actions
  setStep: (step: CheckoutStep | number) => void;
  setCustomer: (customer: CustomerData) => void;
  setAddress: (address: Address) => void;
  setShippingAddress: (address: Address | null) => void;
  setDelivery: (delivery: DeliveryData) => void;
  setPayment: (payment: PaymentData) => void;
  setPaymentMethod: (method: string | null) => void;
  resetCheckout: () => void;

  // Navigation
  nextStep: () => void;
  previousStep: () => void;
  canProceed: () => boolean;
}

const initialData: CheckoutData = {
  step: "customer",
  customer: null,
  address: null,
  delivery: null,
  payment: null,
};

const stepOrder: CheckoutStep[] = [
  "customer",
  "address",
  "delivery",
  "payment",
  "review",
  "confirmation",
];

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set, get) => ({
      data: initialData,
      step: 1,
      shippingAddress: null,
      paymentMethod: null,

      setStep: (step) => {
        if (typeof step === "number") {
          set({ step });
        } else {
          set((state) => ({
            data: { ...state.data, step },
          }));
        }
      },

      setCustomer: (customer) => {
        set((state) => ({
          data: { ...state.data, customer },
        }));
      },

      setAddress: (address) => {
        set((state) => ({
          data: { ...state.data, address },
          shippingAddress: address,
        }));
      },

      setShippingAddress: (address) => {
        set({ shippingAddress: address });
      },

      setDelivery: (delivery) => {
        set((state) => ({
          data: { ...state.data, delivery },
        }));
      },

      setPayment: (payment) => {
        set((state) => ({
          data: { ...state.data, payment },
        }));
      },

      setPaymentMethod: (method) => {
        set({ paymentMethod: method });
      },

      resetCheckout: () => {
        set({
          data: initialData,
          step: 1,
          shippingAddress: null,
          paymentMethod: null,
        });
      },

      nextStep: () => {
        const currentIndex = stepOrder.indexOf(get().data.step);
        if (currentIndex < stepOrder.length - 1) {
          set((state) => ({
            data: { ...state.data, step: stepOrder[currentIndex + 1] },
          }));
        }
      },

      previousStep: () => {
        const currentIndex = stepOrder.indexOf(get().data.step);
        if (currentIndex > 0) {
          set((state) => ({
            data: { ...state.data, step: stepOrder[currentIndex - 1] },
          }));
        }
      },

      canProceed: () => {
        const { data } = get();
        switch (data.step) {
          case "customer":
            return !!data.customer;
          case "address":
            return !!data.address;
          case "delivery":
            return !!data.delivery;
          case "payment":
            return !!data.payment;
          case "review":
            return true;
          default:
            return false;
        }
      },
    }),
    {
      name: "gota-vermelha-checkout",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
