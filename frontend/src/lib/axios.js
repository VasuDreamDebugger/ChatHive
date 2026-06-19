import axios from "axios";

export const customAxios = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.MODE === "development"
      ? "http://localhost:3000/api"
      : "/api"),
  withCredentials: true,
});
