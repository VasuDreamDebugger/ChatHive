import { create } from "zustand";
import { customAxios } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useContactStore = create((set, get) => ({
  contacts: [],
  pendingRequests: [],
  sentRequests: [],
  searchResults: [],
  isSearching: false,
  isLoading: false,

  // Search users by username or email
  searchUsers: async (query) => {
    if (!query || query.trim().length < 2) {
      set({ searchResults: [] });
      return;
    }

    set({ isSearching: true });
    try {
      const response = await customAxios.get(`/users/search?query=${encodeURIComponent(query)}`);
      set({ searchResults: response.data.users });
    } catch (error) {
      console.error("Error searching users:", error);
      toast.error(error.response?.data?.message || "Failed to search users");
      set({ searchResults: [] });
    } finally {
      set({ isSearching: false });
    }
  },

  // Clear search results
  clearSearch: () => {
    set({ searchResults: [] });
  },

  // Send contact request
  sendContactRequest: async (targetUserId) => {
    try {
      const response = await customAxios.post("/contacts/request", {
        targetUserId,
      });
      toast.success(response.data.message || "Contact request sent");
      
      // Refresh sent requests
      get().fetchSentRequests();
      
      return true;
    } catch (error) {
      console.error("Error sending contact request:", error);
      toast.error(error.response?.data?.message || "Failed to send request");
      return false;
    }
  },

  // Respond to contact request (accept or reject)
  respondToRequest: async (relationshipId, action) => {
    try {
      const response = await customAxios.post("/contacts/respond", {
        relationshipId,
        action,
      });
      
      toast.success(response.data.message || `Request ${action}ed`);
      
      // Refresh contacts and pending requests
      get().fetchContacts();
      get().fetchPendingRequests();
      
      return true;
    } catch (error) {
      console.error("Error responding to request:", error);
      toast.error(error.response?.data?.message || "Failed to respond to request");
      return false;
    }
  },

  // Fetch accepted contacts
  fetchContacts: async () => {
    set({ isLoading: true });
    try {
      const response = await customAxios.get("/contacts");
      set({ contacts: response.data.contacts });
    } catch (error) {
      console.error("Error fetching contacts:", error);
      toast.error(error.response?.data?.message || "Failed to fetch contacts");
    } finally {
      set({ isLoading: false });
    }
  },

  // Fetch pending incoming requests
  fetchPendingRequests: async () => {
    set({ isLoading: true });
    try {
      const response = await customAxios.get("/contacts/pending");
      set({ pendingRequests: response.data.requests });
    } catch (error) {
      console.error("Error fetching pending requests:", error);
      toast.error(error.response?.data?.message || "Failed to fetch pending requests");
    } finally {
      set({ isLoading: false });
    }
  },

  // Fetch sent requests
  fetchSentRequests: async () => {
    set({ isLoading: true });
    try {
      const response = await customAxios.get("/contacts/sent");
      set({ sentRequests: response.data.requests });
    } catch (error) {
      console.error("Error fetching sent requests:", error);
      toast.error(error.response?.data?.message || "Failed to fetch sent requests");
    } finally {
      set({ isLoading: false });
    }
  },
}));
