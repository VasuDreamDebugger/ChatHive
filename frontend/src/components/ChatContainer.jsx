import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../stores/AuthStore";
import { useChatStore } from "../stores/ChatStore";
import ChatHeader from "./ChatHeader";
import NoChatHistoryPlaceholder from "./NoChatHistoryPlaceholder";
import MessageInput from "./MessageInput";
import MessagesLoadingSkeleton from "./MessagesLoadingSkeleton";
import { Flame, ShieldAlert } from "lucide-react";

function ChatContainer() {
  const {
    selectedUser,
    getMessagesByUserId,
    myMessages,
    isMessagesLoading,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);
  
  const [burnedMessages, setBurnedMessages] = useState(new Set());
  const [animations, setAnimations] = useState([]);
  
  const lastSeenMsgIdRef = useRef(null);

  useEffect(() => {
    getMessagesByUserId(selectedUser._id);
    subscribeToMessages();
    return () => unsubscribeFromMessages();
  }, [
    selectedUser,
    getMessagesByUserId,
    subscribeToMessages,
    unsubscribeFromMessages,
  ]);

  // Scroll to bottom on new message
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [myMessages]);

  // Dignity Burner Self-Destruct Timers
  useEffect(() => {
    if (!myMessages) return;
    const timers = [];
    
    myMessages.forEach((msg) => {
      if (msg.text?.startsWith("[BURN] ")) {
        const createdAtTime = new Date(msg.createdAt).getTime();
        const age = Date.now() - (isNaN(createdAtTime) ? Date.now() : createdAtTime);
        const limit = 12000; // 12 seconds self-destruct
        
        if (age >= limit) {
          setBurnedMessages((prev) => {
            if (prev.has(msg._id)) return prev;
            const next = new Set(prev);
            next.add(msg._id);
            return next;
          });
        } else {
          const timer = setTimeout(() => {
            setBurnedMessages((prev) => {
              const next = new Set(prev);
              next.add(msg._id);
              return next;
            });
          }, limit - age);
          timers.push(timer);
        }
      }
    });
    
    return () => timers.forEach(clearTimeout);
  }, [myMessages]);

  // Floating Love Animations Trigger
  useEffect(() => {
    if (!myMessages || myMessages.length === 0) return;
    const lastMsg = myMessages[myMessages.length - 1];
    
    if (lastMsg._id !== lastSeenMsgIdRef.current) {
      lastSeenMsgIdRef.current = lastMsg._id;
      
      // Parse text for flirty triggers
      const rawText = lastMsg.text || "";
      const textVal = rawText.toLowerCase();
      const triggers = ["love", "miss", "hug", "kiss", "simp", "heart", "chintakata", "💘", "❤️", "💖", "🥵", "😈", "💋"];
      
      if (triggers.some((t) => textVal.includes(t))) {
        const newAnims = Array.from({ length: 8 }).map((_, i) => ({
          id: `love-${Date.now()}-${i}-${Math.random()}`,
          type: i % 2 === 0 ? "heart" : "arrow",
          left: `${15 + Math.random() * 70}%`,
          delay: `${i * 0.2}s`,
          xVar: `${(Math.random() - 0.5) * 80}px`,
          rotateVar: `${(Math.random() - 0.5) * 40}deg`,
        }));
        
        setAnimations((prev) => [...prev, ...newAnims]);
        setTimeout(() => {
          setAnimations((prev) => prev.filter((a) => !newAnims.some((na) => na.id === a.id)));
        }, 5000);
      }
    }
  }, [myMessages]);

  return (
    <>
      <ChatHeader />
      <div className="flex-1 px-4 md:px-6 overflow-y-auto py-6 bg-[#FAF6F3]/40 relative">
        
        {/* Floating animations layers */}
        {animations.map((anim) => (
          <div
            key={anim.id}
            className={anim.type === "heart" ? "animate-love-float" : "animate-arrow-fly"}
            style={{
              left: anim.left,
              animationDelay: anim.delay,
              "--float-x": anim.xVar,
              "--float-rotate": anim.rotateVar,
              fontSize: anim.type === "heart" ? "24px" : "32px",
            }}
          >
            {anim.type === "heart" ? "💖" : "💘"}
          </div>
        ))}

        {myMessages?.length > 0 && !isMessagesLoading ? (
          <div className="max-w-3xl mx-auto space-y-4">
            {myMessages.map((msg) => {
              const isSentByMe = msg.senderId === authUser._id;
              const isBurnable = msg.text?.startsWith("[BURN] ");
              const isBurned = burnedMessages.has(msg._id);
              
              // Strip metadata prefix for clean display
              const displayText = isBurnable && msg.text
                ? msg.text.substring(7)
                : msg.text;

              return (
                <div
                  key={msg._id}
                  className={`chat ${isSentByMe ? "chat-end" : "chat-start"}`}
                >
                  {isBurned ? (
                    /* Burned / Disintegrated bubble style */
                    <div className="chat-bubble bg-rose-50/80 border border-dashed border-rose-200 text-rose-400/80 text-xs italic py-2.5 px-4 rounded-2xl flex items-center gap-1.5 shadow-sm select-none">
                      <span>💨 Dignity saved! (Self-destructed)</span>
                    </div>
                  ) : (
                    /* Standard light romantic bubble style */
                    <div
                      className={`chat-bubble relative flex flex-col p-3 rounded-2xl shadow-sm border max-w-sm md:max-w-md ${
                        isSentByMe
                          ? "bg-gradient-to-br from-rose-400 to-rose-500 text-white border-rose-300 rounded-tr-none"
                          : "bg-white/95 text-rose-950 border-rose-100 rounded-tl-none"
                      }`}
                    >
                      {isBurnable && (
                        <div className={`flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider mb-1.5 ${
                          isSentByMe ? "text-rose-100/90" : "text-rose-500"
                        }`}>
                          <Flame className="w-3 h-3 fill-current" />
                          Secret (self-destructs)
                        </div>
                      )}

                      {msg.image && (
                        <img
                          src={msg.image}
                          alt="Shared"
                          className="rounded-xl max-h-48 object-cover border border-rose-100/50 shadow-inner mb-1"
                        />
                      )}

                      {displayText && <p className="text-sm font-medium leading-relaxed">{displayText}</p>}

                      <p className={`text-[10px] mt-1 opacity-70 self-end font-semibold ${
                        isSentByMe ? "text-rose-100" : "text-rose-500/70"
                      }`}>
                        {(() => {
                          try {
                            const date = new Date(msg.createdAt);
                            return isNaN(date.getTime())
                              ? new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })
                              : date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
                          } catch {
                            return new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
                          }
                        })()}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={messageEndRef} />
          </div>
        ) : isMessagesLoading ? (
          <MessagesLoadingSkeleton />
        ) : (
          <NoChatHistoryPlaceholder name={selectedUser.fullName} />
        )}
      </div>

      <MessageInput />
    </>
  );
}

export default ChatContainer;
