import { useState, useEffect } from "react";
import { useContactStore } from "../stores/ContactStore";
import { useChatStore } from "../stores/ChatStore";
import { useAuthStore } from "../stores/AuthStore";
import { Search, UserPlus, Check, Clock, X } from "lucide-react";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import NoChatsFound from "./NoChatsFound";

function ContactListWithSearch() {
  const [query, setQuery] = useState("");
  
  const {
    contacts,
    searchResults,
    sentRequests,
    isSearching,
    isLoading,
    searchUsers,
    clearSearch,
    sendContactRequest,
    fetchContacts,
    fetchSentRequests,
  } = useContactStore();

  const { setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    fetchContacts();
    fetchSentRequests();
  }, [fetchContacts, fetchSentRequests]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim().length >= 2) {
        searchUsers(query);
      } else {
        clearSearch();
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query, searchUsers, clearSearch]);

  const handleSendRequest = async (userId) => {
    await sendContactRequest(userId);
    await fetchSentRequests();
  };

  const getButtonState = (userId) => {
    if (contacts.some((contact) => contact._id === userId)) {
      return { text: "Contact", icon: Check, disabled: true, className: "bg-rose-100 text-rose-700 border border-rose-200/50" };
    }
    
    if (sentRequests.some((req) => req.recipient._id === userId)) {
      return { text: "Pending", icon: Clock, disabled: true, className: "bg-amber-50 text-amber-700 border border-amber-200/50" };
    }
    
    return { text: "Add", icon: UserPlus, disabled: false, className: "bg-rose-500 hover:bg-rose-600 text-white shadow-sm shadow-rose-200/40" };
  };

  if (isLoading) return <UsersLoadingSkeleton />;

  return (
    <div className="space-y-3">
      {/* Search Input - Always Visible */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-400/80" />
        <input
          type="text"
          placeholder="Search by username or email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 bg-white/70 border border-rose-200 rounded-xl text-rose-950 placeholder-rose-350 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition text-sm"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-400 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search Results (when searching) */}
      {query.trim().length >= 2 && isSearching && <UsersLoadingSkeleton />}

      {query.trim().length >= 2 && !isSearching && searchResults.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-rose-600/70 font-semibold px-1">{searchResults.length} results</p>
          {searchResults.map((user) => {
            const buttonState = getButtonState(user._id);
            const ButtonIcon = buttonState.icon;
            
            return (
              <div
                key={user._id}
                className="flex items-center gap-3 p-3 bg-white/60 border border-rose-100/50 rounded-xl transition shadow-sm"
              >
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.fullName}
                  className="w-10 h-10 rounded-full object-cover border border-rose-200"
                />
                
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-rose-950 truncate text-sm">{user.fullName}</p>
                  <p className="text-xs text-rose-500/80 truncate">@{user.username}</p>
                </div>
                
                <button
                  onClick={() => handleSendRequest(user._id)}
                  disabled={buttonState.disabled}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${buttonState.className} disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <ButtonIcon className="w-3 h-3" />
                  {buttonState.text}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {query.trim().length >= 2 && !isSearching && searchResults.length === 0 && (
        <div className="text-center py-6 text-rose-500/80 text-sm font-medium">
          No users found matching "{query}"
        </div>
      )}

      {/* Contacts List (when not searching) */}
      {!query.trim() && (
        contacts.length > 0 ? (
          contacts.map((contact) => (
            <div
              key={contact._id}
              className="bg-white/60 border border-rose-100/50 p-4 rounded-xl cursor-pointer hover:bg-rose-100/30 transition-all shadow-sm duration-200"
              onClick={() => setSelectedUser(contact)}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`avatar ${
                    onlineUsers?.includes(contact._id) ? "online" : "offline"
                  }`}
                >
                  <div className="size-12 rounded-full border border-rose-200 shadow-inner">
                    <img src={contact.profilePic || "/avatar.png"} alt={contact.fullName} />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-rose-950 font-bold text-sm tracking-tight">{contact.fullName}</h4>
                  <p className="text-xs text-rose-500/80">@{contact.username}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <NoChatsFound message="No contacts yet. Search and add users to start chatting!" />
        )
      )}
    </div>
  );
}

export default ContactListWithSearch;
