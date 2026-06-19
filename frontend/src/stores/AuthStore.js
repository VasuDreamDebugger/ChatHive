import { create } from "zustand";
import { useNavigate } from "react-router";
import { customAxios } from "../lib/axios.js";
import toast from "react-hot-toast";
import { connect, io } from "socket.io-client";

const BASE_URL =
  import.meta.env.VITE_BACKEND_URL ||
  (import.meta.env.MODE === "development" ? "http://localhost:3000" : "/");

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,
  onlineUsers: [],
  socket: null,

  checkUser: async () => {
    try {
      const response = await customAxios.get("/auth/check");
      set({ authUser: response.data });
      
      // Connect socket if user is already logged in
      if (response.data) {
        setTimeout(() => {
          get().connectSocket();
        }, 100);
      }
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

      // Connect socket after a small delay to ensure auth state is set
      setTimeout(() => {
        get().connectSocket();
      }, 100);
      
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
      get().disconnectSocket();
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

  connectSocket: () => {
    const { authUser } = get();
    if (!authUser || get().socket?.connected) return;

    console.log("Connecting to socket...", BASE_URL);
    const socket = io(BASE_URL, {
      withCredentials: true,
    });

    socket.connect();
    set({ socket });

    socket.on("connect", () => {
      console.log("Socket connected successfully");
    });

    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });

    socket.on("onlineUsers", (userIds) => {
      console.log("Received online users:", userIds);
      set({ onlineUsers: userIds });
    });
  },

  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },
}));
