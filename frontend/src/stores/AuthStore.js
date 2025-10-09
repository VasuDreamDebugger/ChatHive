import { create } from "zustand";
import { useNavigate } from "react-router";
import { customAxios } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,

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

  login: async (data, navigate) => {
    set({ isLoggingIn: true });

    try {
      const response = await customAxios.post("/auth/login", data);
      toast.success("Login success");
      set({ authUser: response.data.data });
      navigate("/");
    } catch (error) {
      console.log(error.stack);
      toast.error(error.response.data.message);
    } finally {
      set({ isLoggingIn: false });
    }
  },
  logout: async () => {
    try {
      const response = await customAxios.get("/auth/logout");
      set({ authUser: null });
      toast.success("Logged Out");
    } catch (error) {
      toast.error("Error Please try again");
    }
  },
  updateProfile: async (data) => {
    try {
      const response = await customAxios.put("/auth/update-profile", data);
      set({ authUser: response.data });
      toast.success("Profile Updated");
    } catch (error) {
      console.log(error.stack);
      toast.error("Error Please try again");
    }
  },
}));
