import { create } from "zustand";
import { customAxios } from "../lib/axios.js";
import toast from "react-hot-toast";
import { useAuthStore } from "./AuthStore.js";
import { sendMessage } from "../../../backend/src/controllers/message-controller.js";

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

    const { selectedUser, myMessages } = get();
    const receiverId = selectedUser._id;

    const tempId = `temp-${Date.now()}`;
    const optimisticMessage = {
      senderId: authUser._id,
      receiverId,
      text: messageData.text,
      image: messageData.image,
      createdAt: new Date().toISOString(),
    };

    set({ myMessages: [...myMessages, optimisticMessage] });

    try {
      const response = await customAxios.post(
        `/messages/send/${receiverId}`,
        messageData
      );

      set({
        myMessages: myMessages.map((msg) =>
          msg._id === tempId ? res.data : msg
        ),
      });
    } catch (error) {
      set({ messages: myMessages.filter((msg) => msg._id !== tempId) });

      toast.error("something went wrong");
      console.log(error);
    }
  },

  subscribeToMessages: () => {
    const { socket } = useAuthStore.getState();
    if (!socket) return;
    socket.on("newMessage", (newMessage) => {
      const { selectedUser, myMessages, isSoundEnabled } = get();
      const { authUser } = useAuthStore.getState();
      if (newMessage.senderId === selectedUser?._id) {
        set({ myMessages: [...myMessages, newMessage] });
      }
      if (isSoundEnabled) {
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
    socket.off("newMessage");
  },
}));
