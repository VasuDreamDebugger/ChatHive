import { useState, useEffect } from "react";
import { useContactStore } from "../stores/ContactStore";
import { Search, UserPlus, Check, Clock, X } from "lucide-react";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";

function UserSearch() {
  const [query, setQuery] = useState("");
  const {
    searchResults,
    sentRequests,
    contacts,
    isSearching,
    searchUsers,
    clearSearch,
    sendContactRequest,
    fetchSentRequests,
  } = useContactStore();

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

  // Fetch sent requests on mount
  useEffect(() => {
    fetchSentRequests();
  }, [fetchSentRequests]);

  const handleSendRequest = async (userId) => {
    await sendContactRequest(userId);
    await fetchSentRequests();
  };

  const getButtonState = (userId) => {
    // Check if already a contact
    if (contacts.some((contact) => contact._id === userId)) {
      return { text: "Contact", icon: Check, disabled: true, className: "bg-green-600" };
    }
    
    // Check if request already sent
    if (sentRequests.some((req) => req.recipient._id === userId)) {
      return { text: "Pending", icon: Clock, disabled: true, className: "bg-yellow-600" };
    }
    
    // Can send request
    return { text: "Add Contact", icon: UserPlus, disabled: false, className: "bg-blue-600 hover:bg-blue-700" };
  };

  return (
    <div className="p-4 space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search by username or email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              clearSearch();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Search Results */}
      {isSearching && <UsersLoadingSkeleton />}

      {!isSearching && searchResults.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-gray-400">{searchResults.length} results found</p>
          {searchResults.map((user) => {
            const buttonState = getButtonState(user._id);
            const ButtonIcon = buttonState.icon;
            
            return (
              <div
                key={user._id}
                className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition"
              >
                {/* Avatar */}
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.fullName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                
                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{user.fullName}</p>
                  <p className="text-sm text-gray-400 truncate">@{user.username}</p>
                </div>
                
                {/* Action Button */}
                <button
                  onClick={() => handleSendRequest(user._id)}
                  disabled={buttonState.disabled}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium transition ${buttonState.className} disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <ButtonIcon className="w-4 h-4" />
                  {buttonState.text}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {!isSearching && query.trim().length >= 2 && searchResults.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <Search className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No users found matching "{query}"</p>
        </div>
      )}

      {!query && (
        <div className="text-center py-8 text-gray-400">
          <Search className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Search for users by username or email</p>
        </div>
      )}
    </div>
  );
}

export default UserSearch;
