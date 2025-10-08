import React from "react";
import { useAuthStore } from "../stores/AuthStore";

const ChatPage = () => {
  const { authUser, login, isLoading } = useAuthStore();
  console.log("authUser", authUser.name);
  console.log("login", isLoading);
  return (
    <div>
      <button className="btn btn-warning" onClick={login}>
        login
      </button>
    </div>
  );
};

export default ChatPage;
