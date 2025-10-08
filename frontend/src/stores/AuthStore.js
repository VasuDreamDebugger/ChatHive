import { create } from "zustand";

export const useAuthStore = create((set) => ({
  authUser: { name: "vasu", _id: 123, age: 34 },
  isLoading: false,
  login: () => {
    console.log("just logged in");
    set({ isLoading: true });
  },
}));
