import { useEffect } from "react";
import { useContactStore } from "../stores/ContactStore";
import { Check, X, UserCheck, Inbox } from "lucide-react";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";

function PendingRequests() {
  const {
    pendingRequests,
    isLoading,
    fetchPendingRequests,
    respondToRequest,
    fetchContacts,
  } = useContactStore();

  useEffect(() => {
    fetchPendingRequests();
  }, [fetchPendingRequests]);

  const handleAccept = async (relationshipId) => {
    const success = await respondToRequest(relationshipId, "accept");
    if (success) {
      // Refresh both pending requests and contacts
      await fetchPendingRequests();
      await fetchContacts();
    }
  };

  const handleReject = async (relationshipId) => {
    const success = await respondToRequest(relationshipId, "reject");
    if (success) {
      // Refresh the list
      await fetchPendingRequests();
    }
  };

  if (isLoading) {
    return <UsersLoadingSkeleton />;
  }

  if (pendingRequests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-12">
        <div className="bg-slate-700/30 p-6 rounded-full mb-4">
          <Inbox className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">No Pending Requests</h3>
        <p className="text-gray-400 text-sm max-w-xs">
          You don't have any contact requests at the moment
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-2 px-1">
        <UserCheck className="w-5 h-5 text-blue-400" />
        <h3 className="text-base font-semibold text-white">
          Contact Requests ({pendingRequests.length})
        </h3>
      </div>

      {pendingRequests.map((request) => (
        <div
          key={request._id}
          className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition"
        >
          {/* Avatar */}
          <img
            src={request.sender.profilePic || "/avatar.png"}
            alt={request.sender.fullName}
            className="w-11 h-11 rounded-full object-cover flex-shrink-0"
          />

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-white truncate text-sm">
              {request.sender.fullName}
            </p>
            <p className="text-xs text-gray-400 truncate">
              @{request.sender.username}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              {new Date(request.createdAt).toLocaleDateString()}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            <button
              onClick={() => handleAccept(request._id)}
              className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded text-white text-xs font-medium transition"
              title="Accept"
            >
              <Check className="w-3.5 h-3.5" />
              Accept
            </button>
            <button
              onClick={() => handleReject(request._id)}
              className="flex items-center gap-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded text-white text-xs font-medium transition"
              title="Reject"
            >
              <X className="w-3.5 h-3.5" />
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PendingRequests;
