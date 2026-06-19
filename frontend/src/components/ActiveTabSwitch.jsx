import { useEffect } from "react";
import { useChatStore } from "../stores/ChatStore";
import { useContactStore } from "../stores/ContactStore";

function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();
  const { pendingRequests, fetchPendingRequests } = useContactStore();

  // Fetch pending requests on mount to show badge count
  useEffect(() => {
    fetchPendingRequests();
  }, [fetchPendingRequests]);
  return (
    <div className="flex gap-1.5 bg-rose-50/50 p-1.5 rounded-xl border border-rose-100/40 mx-4 my-2">
      <button
        onClick={() => setActiveTab("chats")}
        className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
          activeTab === "chats"
            ? "bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-md shadow-rose-200/30"
            : "text-rose-700/70 hover:text-rose-800 hover:bg-rose-100/30"
        }`}
      >
        Chats
      </button>

      <button
        onClick={() => setActiveTab("contacts")}
        className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
          activeTab === "contacts"
            ? "bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-md shadow-rose-200/30"
            : "text-rose-700/70 hover:text-rose-800 hover:bg-rose-100/30"
        }`}
      >
        Contacts
      </button>

      <button
        onClick={() => setActiveTab("requests")}
        className={`flex-1 py-2 text-sm font-semibold rounded-lg relative transition-all ${
          activeTab === "requests"
            ? "bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-md shadow-rose-200/30"
            : "text-rose-700/70 hover:text-rose-800 hover:bg-rose-100/30"
        }`}
      >
        Requests
        {pendingRequests.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-rose-600 border border-white text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            {pendingRequests.length}
          </span>
        )}
      </button>
    </div>
  );
}
export default ActiveTabSwitch;
