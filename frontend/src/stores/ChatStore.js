import { create } from "zustand";
import { customAxios } from "../lib/axios.js";
import toast from "react-hot-toast";
import { useAuthStore } from "./AuthStore.js";

export const useChatStore = create((set, get) => ({
  allContacts: [],
  myMessages: [],
  myChats: [],
  activeTab: "chats",
  selectedUser: null,

  isUsersLoading: false,
  isMessagesLoading: false,
  isSoundEnabled: JSON.parse(localStorage.getItem("isSoundEnabled")) === true,

  toggleSound: () => {
    localStorage.setItem("isSoundEnabled", !get().isSoundEnabled);
    set({ isSoundEnabled: !get().isSoundEnabled });
  },

  setActiveTab: (tab) => {
    set({ activeTab: tab });
  },

  setSelectedUser: (selectedUser) => {
    set({ selectedUser });
  },

  getAllContacts: async () => {
    set({ isUsersLoading: true });
    try {
      const response = await customAxios.get("/messages/contacts");
      set({ allContacts: response.data.data });
    } catch (error) {
      console.log(error.stack);
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMyChatPartners: async () => {
    set({ isUsersLoading: true });
    try {
      const response = await customAxios.get("/messages/chats");
      set({ myChats: response.data });
    } catch (error) {
      console.log(error.stack);
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessagesByUserId: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const response = await customAxios.get(`/messages/${userId}`);
      set({ myMessages: response.data.messages });
    } catch (error) {
      console.log(error.stack);
      toast.error(error.response.data.message);
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { authUser } = useAuthStore.getState();
    const { selectedUser } = get();

    console.log("sendMessage called", {
      messageData,
      selectedUser,
      authUser,
    });

    if (!selectedUser?._id) {
      console.warn("sendMessage aborted: no selectedUser");
      return;
    }
    const receiverId = selectedUser._id;

    const tempId = `temp-${Date.now()}`;
    const optimisticMessage = {
      _id: tempId,
      senderId: authUser._id,
      receiverId,
      text: messageData.text,
      image: messageData.image,
      createdAt: new Date().toISOString(),
    };

    console.log("Adding optimistic message:", optimisticMessage);
    // Use functional set to avoid stale-state overwrites
    set((state) => ({
      myMessages: [...(state.myMessages || []), optimisticMessage],
    }));

    try {
      const response = await customAxios.post(
        `/messages/send/${receiverId}`,
        messageData
      );

      console.log("Message sent successfully:", response.data);

      // Replace optimistic message with real message (backend returns { message, data })
      set((state) => ({
        myMessages: state.myMessages.map((msg) =>
          msg._id === tempId ? response.data.data : msg
        ),
      }));
    } catch (error) {
      console.error("Failed to send message:", error);

      // Remove optimistic message on error
      set((state) => ({
        myMessages: state.myMessages.filter((msg) => msg._id !== tempId),
      }));

      // Handle permission errors
      if (error.response?.status === 403) {
        toast.error(error.response.data.message || "You must be contacts to send messages");
      } else {
        toast.error("Failed to send message");
      }
    }
  },

  subscribeToMessages: () => {
    const { socket } = useAuthStore.getState();
    if (!socket) return;
    socket.on("newMessage", (newMessage) => {
      const { selectedUser, isSoundEnabled } = get();
      const { authUser } = useAuthStore.getState();

      // Only add message if it's from the selected user and not from current user
      if (
        newMessage.senderId === selectedUser?._id &&
        newMessage.senderId !== authUser._id
      ) {
        // functional set to avoid overwriting concurrent updates
        set((state) => ({
          myMessages: [...(state.myMessages || []), newMessage],
        }));
      }

      // Play notification sound for messages from other users
      if (isSoundEnabled && newMessage.senderId !== authUser._id) {
        const notificationSound = new Audio("/sounds/notification.mp3");

        notificationSound.currentTime = 0; // reset to start
        notificationSound
          .play()
          .catch((e) => console.log("Audio play failed:", e));
      }
    });
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (socket) {
      socket.off("newMessage");
    }
  },
}));
