import { XIcon, ArrowLeft, Heart } from "lucide-react";
import { useChatStore } from "../stores/ChatStore";
import { useEffect } from "react";
import { useAuthStore } from "../stores/AuthStore";

function ChatHeader() {
  const { selectedUser, setSelectedUser, myMessages } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const isOnline = selectedUser && onlineUsers.includes(selectedUser._id);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") setSelectedUser(null);
    };

    window.addEventListener("keydown", handleEscKey);
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [setSelectedUser]);

  // Dynamic Simp-o-Meter Calculation
  const messageCount = myMessages?.length || 0;
  const getSimpLevel = (msgCount) => {
    if (msgCount < 5) {
      return { percentage: 25, label: "Playing Cool 😎", color: "from-rose-300 to-rose-400" };
    }
    if (msgCount < 12) {
      return { percentage: 55, label: "Simping Hard 🥵", color: "from-rose-400 to-pink-400" };
    }
    if (msgCount < 25) {
      return { percentage: 80, label: "Down Bad 💘", color: "from-pink-400 to-rose-500" };
    }
    return { percentage: 100, label: "Certified Lovers 👑", color: "from-rose-500 to-red-500" };
  };

  const simpLevel = getSimpLevel(messageCount);

  return (
    <div className="flex flex-col md:flex-row justify-between items-center bg-white/70 border-b border-rose-100/50 px-4 md:px-6 py-3 gap-3">
      <div className="flex items-center space-x-3 flex-1 min-w-0 w-full">
        {/* Back button for mobile */}
        <button 
          onClick={() => setSelectedUser(null)}
          className="md:hidden p-1.5 hover:bg-rose-50 rounded-lg transition-colors text-rose-500"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Pulse Heartbeat Avatar */}
        <div className={`avatar ${isOnline ? "online" : "offline"}`}>
          <div className={`w-10 md:w-12 rounded-full border-2 ${
            isOnline ? "border-rose-500 animate-heartbeat shadow-md shadow-rose-200" : "border-rose-200"
          }`}>
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.fullName}
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-rose-950 font-bold text-sm md:text-base truncate">
            {selectedUser.fullName}
          </h3>
          <p className="text-rose-500/70 text-xs font-semibold">
            {isOnline ? "Online & synced" : "Offline"}
          </p>
        </div>
      </div>

      {/* Dynamic Simp-o-Meter Widget */}
      <div className="flex flex-col w-full md:w-48 bg-rose-50/60 border border-rose-100/50 rounded-xl px-3 py-1.5 text-center shadow-inner">
        <div className="flex justify-between items-center text-[10px] font-bold text-rose-800 mb-1">
          <span className="flex items-center gap-0.5">
            <Heart className="w-3 h-3 text-rose-500 fill-rose-350" />
            Simp-o-Meter
          </span>
          <span className="font-semibold">{simpLevel.label}</span>
        </div>
        <div className="w-full bg-rose-200/40 rounded-full h-2 overflow-hidden border border-rose-100/30">
          <div
            className={`bg-gradient-to-r ${simpLevel.color} h-full rounded-full transition-all duration-500`}
            style={{ width: `${simpLevel.percentage}%` }}
          />
        </div>
      </div>

      {/* Close button - hidden on mobile, shown on desktop */}
      <button 
        onClick={() => setSelectedUser(null)}
        className="hidden md:block p-1.5 hover:bg-rose-50 rounded-lg transition-colors text-rose-400 hover:text-rose-600"
      >
        <XIcon className="w-5 h-5" />
      </button>
    </div>
  );
}

export default ChatHeader;
