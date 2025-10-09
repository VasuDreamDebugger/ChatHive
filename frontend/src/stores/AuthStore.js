import { create } from "zustand";
import { useNavigate } from "react-router";
import { customAxios } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,

  checkUser: async () => {
    try {
      const response = await customAxios.get("/auth/check");
      set({ authUser: response.data });
    } catch (error) {
      console.log(error.stack);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signUp: async (data, navigate) => {
    set({ isSigningUp: true });
    try {
      const response = await customAxios.post("/auth/signup", data);
      console.log(response.data);
      toast.success("signed up successfully");
      navigate("/login");
    } catch (error) {
      console.log(error.stack);
      toast.error(error.response.data.message);
    } finally {
      set({ isSigningUp: false });
    }
  },
}));
