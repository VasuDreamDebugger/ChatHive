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
      <div className="flex flex-col items-center justify-center h-full text-center py-12 select-none">
        <div className="bg-rose-100 p-6 rounded-full mb-4">
          <Inbox className="w-12 h-12 text-rose-500" />
        </div>
        <h3 className="text-xl font-bold text-rose-900 mb-2">No Pending Requests</h3>
        <p className="text-rose-700/60 text-sm max-w-xs font-medium">
          You don't have any contact requests at the moment.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-2 px-1">
        <UserCheck className="w-5 h-5 text-rose-500" />
        <h3 className="text-base font-extrabold text-rose-900">
          Contact Requests ({pendingRequests.length})
        </h3>
      </div>

      {pendingRequests.map((request) => (
        <div
          key={request._id}
          className="flex items-center gap-3 p-3 bg-white/60 border border-rose-100/50 rounded-xl hover:bg-rose-100/30 transition shadow-sm"
        >
          {/* Avatar */}
          <img
            src={request.sender.profilePic || "/avatar.png"}
            alt={request.sender.fullName}
            className="w-11 h-11 rounded-full object-cover flex-shrink-0 border border-rose-200"
          />

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <p className="font-bold text-rose-950 truncate text-sm">
              {request.sender.fullName}
            </p>
            <p className="text-xs text-rose-500/80 truncate font-semibold">
              @{request.sender.username}
            </p>
            <p className="text-[10px] text-rose-450 mt-0.5">
              {new Date(request.createdAt).toLocaleDateString()}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            <button
              onClick={() => handleAccept(request._id)}
              className="flex items-center justify-center gap-1 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-white text-xs font-bold transition shadow-sm active:scale-[0.98]"
              title="Accept"
            >
              <Check className="w-3.5 h-3.5" />
              Accept
            </button>
            <button
              onClick={() => handleReject(request._id)}
              className="flex items-center justify-center gap-1 px-3 py-1.5 bg-rose-100 hover:bg-rose-200 rounded-lg text-rose-750 text-xs font-bold border border-rose-200/50 transition active:scale-[0.98]"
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
