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
    <div className="tabs tabs-boxed bg-transparent p-2 m-2">
      <button
        onClick={() => setActiveTab("chats")}
        className={`tab ${
          activeTab === "chats"
            ? "bg-cyan-500/20 text-cyan-400"
            : "text-slate-400"
        }`}
      >
        Chats
      </button>

      <button
        onClick={() => setActiveTab("contacts")}
        className={`tab ${
          activeTab === "contacts"
            ? "bg-cyan-500/20 text-cyan-400"
            : "text-slate-400"
        }`}
      >
        Contacts
      </button>

      <button
        onClick={() => setActiveTab("requests")}
        className={`tab relative ${
          activeTab === "requests"
            ? "bg-cyan-500/20 text-cyan-400"
            : "text-slate-400"
        }`}
      >
        Requests
        {pendingRequests.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {pendingRequests.length}
          </span>
        )}
      </button>
    </div>
  );
}
export default ActiveTabSwitch;
