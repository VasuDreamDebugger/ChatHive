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
      return { text: "Contact", icon: Check, disabled: true, className: "bg-green-600" };
    }
    
    if (sentRequests.some((req) => req.recipient._id === userId)) {
      return { text: "Pending", icon: Clock, disabled: true, className: "bg-yellow-600" };
    }
    
    return { text: "Add", icon: UserPlus, disabled: false, className: "bg-blue-600 hover:bg-blue-700" };
  };

  if (isLoading) return <UsersLoadingSkeleton />;

  return (
    <div className="space-y-3">
      {/* Search Input - Always Visible */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by username or email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-slate-700 transition text-sm"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search Results (when searching) */}
      {query.trim().length >= 2 && isSearching && <UsersLoadingSkeleton />}

      {query.trim().length >= 2 && !isSearching && searchResults.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-gray-400 px-1">{searchResults.length} results</p>
          {searchResults.map((user) => {
            const buttonState = getButtonState(user._id);
            const ButtonIcon = buttonState.icon;
            
            return (
              <div
                key={user._id}
                className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg transition"
              >
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.fullName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate text-sm">{user.fullName}</p>
                  <p className="text-xs text-gray-400 truncate">@{user.username}</p>
                </div>
                
                <button
                  onClick={() => handleSendRequest(user._id)}
                  disabled={buttonState.disabled}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-white text-xs font-medium transition ${buttonState.className} disabled:opacity-60 disabled:cursor-not-allowed`}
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
        <div className="text-center py-6 text-gray-400 text-sm">
          No users found matching "{query}"
        </div>
      )}

      {/* Contacts List (when not searching) */}
      {!query.trim() && (
        contacts.length > 0 ? (
          contacts.map((contact) => (
            <div
              key={contact._id}
              className="bg-cyan-500/10 p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors"
              onClick={() => setSelectedUser(contact)}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`avatar ${
                    onlineUsers?.includes(contact._id) ? "online" : "offline"
                  }`}
                >
                  <div className="size-12 rounded-full">
                    <img src={contact.profilePic || "/avatar.png"} alt={contact.fullName} />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-slate-200 font-medium">{contact.fullName}</h4>
                  <p className="text-xs text-gray-400">@{contact.username}</p>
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
