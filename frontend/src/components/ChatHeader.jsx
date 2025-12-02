import { XIcon, ArrowLeft } from "lucide-react";
import { useChatStore } from "../stores/ChatStore";
import { useEffect } from "react";
import { useAuthStore } from "../stores/AuthStore";

function ChatHeader() {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const isOnline = selectedUser && onlineUsers.includes(selectedUser._id);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") setSelectedUser(null);
    };

    window.addEventListener("keydown", handleEscKey);

    // cleanup function
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [setSelectedUser]);

  return (
    <div
      className="flex justify-between items-center bg-slate-800/50 border-b
   border-slate-700/50 px-3 md:px-6 py-3 md:py-4"
    >
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        {/* Back button for mobile */}
        <button 
          onClick={() => setSelectedUser(null)}
          className="md:hidden p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-400" />
        </button>

        <div className={`avatar ${isOnline ? "online" : "offline"}`}>
          <div className="w-10 md:w-12 rounded-full">
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.fullName}
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-slate-200 font-medium text-sm md:text-base truncate">
            {selectedUser.fullName}
          </h3>
          <p className="text-slate-400 text-xs md:text-sm">
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
      </div>

      {/* Close button - hidden on mobile, shown on desktop */}
      <button 
        onClick={() => setSelectedUser(null)}
        className="hidden md:block p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
      >
        <XIcon className="w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors" />
      </button>
    </div>
  );
}
export default ChatHeader;
