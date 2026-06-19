import { useChatStore } from "../stores/ChatStore";

import BorderAnimatedContainer from "../components/AnimatedBorder";
import ProfileHeader from "../components/ProfileHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactListWithSearch from "../components/ContactListWithSearch";
import PendingRequests from "../components/PendingRequests";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";

function ChatPage() {
  const { activeTab, selectedUser, setSelectedUser } = useChatStore();

  const renderLeftPanel = () => {
    switch (activeTab) {
      case "chats":
        return <ChatsList />;
      case "contacts":
        return <ContactListWithSearch />;
      case "requests":
        return <PendingRequests />;
      default:
        return <ChatsList />;
    }
  };
  return (
    <div className="relative w-full max-w-6xl h-[100vh] md:h-[700px] shadow-2xl rounded-2xl overflow-hidden">
      <BorderAnimatedContainer>
        {/* LEFT SIDE - Hidden on mobile when chat is selected */}
        <div className={`w-full md:w-80 bg-white/50 backdrop-blur-md flex flex-col md:border-r border-rose-100/60 ${selectedUser ? 'hidden md:flex' : 'flex'}`}>
          <ProfileHeader />
          <ActiveTabSwitch />

          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-2">
            {renderLeftPanel()}
          </div>
        </div>

        {/* RIGHT SIDE - Full width on mobile when chat selected */}
        <div className={`flex-1 flex flex-col bg-white/30 backdrop-blur-md ${selectedUser ? 'flex' : 'hidden md:flex'}`}>
          {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
        </div>
      </BorderAnimatedContainer>
    </div>
  );
}
export default ChatPage;
