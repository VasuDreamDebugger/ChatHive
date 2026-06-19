import { useEffect } from "react";
import { useChatStore } from "../stores/ChatStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import NoChatsFound from "./NoChatsFound";
import { useAuthStore } from "../stores/AuthStore";

function ChatsList() {
  const { getMyChatPartners, myChats, isUsersLoading, setSelectedUser } =
    useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getMyChatPartners();
  }, [getMyChatPartners]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;
  if (myChats?.length === 0) return <NoChatsFound />;
  return (
    <>
      {myChats?.map((chat) => (
        <div
          key={chat._id}
          className="bg-white/60 border border-rose-100/50 p-4 rounded-xl cursor-pointer hover:bg-rose-100/30 transition-all shadow-sm duration-200"
          onClick={() => setSelectedUser(chat)}
        >
          <div className="flex items-center gap-3">
            <div
              className={`avatar ${
                onlineUsers?.includes(chat._id) ? "online" : "offline"
              }`}
            >
              <div className="size-12 rounded-full border border-rose-200 shadow-inner">
                <img
                  src={chat.profilePic || "/avatar.png"}
                  alt={chat.fullName}
                />
              </div>
            </div>
            <h4 className="text-rose-950 font-bold truncate text-sm tracking-tight">
              {chat.fullName}
            </h4>
          </div>
        </div>
      ))}
    </>
  );
}
export default ChatsList;
