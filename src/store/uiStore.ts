import { create } from "zustand";

interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface UIState {
  toast: ToastMessage | null;
  showToast: (message: string, type?: ToastMessage["type"]) => void;
  clearToast: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  toast: null,
  showToast: (message, type = "success") => {
    const id = Math.random().toString(36).slice(2, 10);
    set({ toast: { id, message, type } });
    setTimeout(() => set({ toast: null }), 3000);
  },
  clearToast: () => set({ toast: null }),
}));
