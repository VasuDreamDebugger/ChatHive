import { HeartIcon } from "lucide-react";
import { useChatStore } from "../stores/ChatStore";

function NoChatsFound() {
  const { setActiveTab } = useChatStore();

  return (
    <div className="flex flex-col items-center justify-center py-10 text-center space-y-4 select-none">
      <div className="w-16 h-16 bg-rose-100 border border-rose-200/50 rounded-full flex items-center justify-center">
        <HeartIcon className="w-8 h-8 text-rose-550 fill-rose-200/40 animate-heartbeat" />
      </div>
      <div>
        <h4 className="text-rose-950 font-bold mb-1">
          No conversations yet
        </h4>
        <p className="text-rose-700/60 text-sm px-6 font-medium">
          Start a new chat by selecting a contact from the contacts tab.
        </p>
      </div>
      <button
        onClick={() => setActiveTab("contacts")}
        className="px-4 py-2 text-sm font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded-xl hover:bg-rose-100/60 transition-all active:scale-[0.98]"
      >
        Find contacts
      </button>
    </div>
  );
}
export default NoChatsFound;
