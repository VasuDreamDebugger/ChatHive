import { useRef, useState } from "react";
import useKeyboardSound from "../hooks/useKeyboardSound";
import { useChatStore } from "../stores/ChatStore";
import toast from "react-hot-toast";
import { ImageIcon, SendIcon, XIcon, Flame } from "lucide-react";

function MessageInput() {
  const { playRandomKeyStrokeSound } = useKeyboardSound();
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [isBurnerActive, setIsBurnerActive] = useState(false);

  const fileInputRef = useRef(null);
  const { sendMessage, isSoundEnabled } = useChatStore();

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;
    if (isSoundEnabled) playRandomKeyStrokeSound();

    const finalText = isBurnerActive ? `[BURN] ${text.trim()}` : text.trim();

    sendMessage({
      text: finalText,
      image: imagePreview,
    });
    setText("");
    setImagePreview("");
    setIsBurnerActive(false); // reset burner state
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="p-3 md:p-4 border-t border-rose-100/50 bg-white/50 backdrop-blur-sm">
      {imagePreview && (
        <div className="max-w-3xl mx-auto mb-3 flex items-center">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl border border-rose-200"
            />
            <button
              onClick={removeImage}
              className="absolute -top-2 -right-2 w-5 h-5 md:w-6 md:h-6 rounded-full bg-rose-500 flex items-center justify-center text-white hover:bg-rose-600 shadow-md"
              type="button"
            >
              <XIcon className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSendMessage}
        className="max-w-3xl mx-auto flex items-center space-x-2 md:space-x-4"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            isSoundEnabled && playRandomKeyStrokeSound();
          }}
          className="flex-1 bg-white border border-rose-200 rounded-xl py-2.5 px-3 md:px-4 text-rose-950 placeholder:text-rose-450 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-400 text-sm md:text-base transition-all"
          placeholder={isBurnerActive ? "Sending a self-destruct message... 💣" : "Type a secret message..."}
        />

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
        />

        {/* IMAGE BTN */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`bg-rose-50 border border-rose-100 hover:bg-rose-100 text-rose-500 rounded-xl p-2.5 transition-colors ${
            imagePreview ? "bg-rose-100 text-rose-600" : ""
          }`}
          title="Upload Image"
        >
          <ImageIcon className="w-5 h-5" />
        </button>

        {/* DIGNITY BURNER TOGGLE */}
        <button
          type="button"
          onClick={() => setIsBurnerActive(!isBurnerActive)}
          className={`border p-2.5 rounded-xl transition-all flex items-center gap-1 ${
            isBurnerActive
              ? "bg-gradient-to-r from-amber-400 to-rose-500 text-white border-transparent animate-pulse shadow-md shadow-rose-200"
              : "bg-rose-50 border-rose-100 text-rose-500 hover:bg-rose-100"
          }`}
          title="Dignity Burner (Self-Destruct)"
        >
          <Flame className={`w-5 h-5 ${isBurnerActive ? "fill-white" : ""}`} />
        </button>

        {/* SEND BTN */}
        <button
          type="submit"
          disabled={!text.trim() && !imagePreview}
          className="bg-gradient-to-r from-rose-400 to-rose-500 text-white rounded-xl p-2.5 font-medium hover:from-rose-500 hover:to-rose-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-rose-200/50"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}

export default MessageInput;
