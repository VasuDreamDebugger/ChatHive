import { HeartIcon } from "lucide-react";

const NoChatHistoryPlaceholder = ({ name }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 select-none">
      <div className="w-16 h-16 bg-rose-100 border border-rose-200/60 rounded-full flex items-center justify-center mb-5">
        <HeartIcon className="size-8 text-rose-550 fill-rose-200/40 animate-heartbeat" />
      </div>
      <h3 className="text-xl font-extrabold text-rose-900 mb-3 font-sans tracking-tight">
        Whisper to {name}
      </h3>
      <div className="flex flex-col space-y-3 max-w-md mb-5">
        <p className="text-rose-700/60 text-sm font-medium">
          This is the beginning of your private connection. Break the ice and start sharing!
        </p>
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto"></div>
      </div>
      <div className="flex flex-wrap gap-2.5 justify-center">
        <button className="px-4 py-2 text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded-full hover:bg-rose-100/50 transition-all active:scale-[0.98]">
          👋 Hey cutie!
        </button>
        <button className="px-4 py-2 text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded-full hover:bg-rose-100/50 transition-all active:scale-[0.98]">
          ❤️ Miss you already!
        </button>
        <button className="px-4 py-2 text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded-full hover:bg-rose-100/50 transition-all active:scale-[0.98]">
          ☕ Date soon?
        </button>
      </div>
    </div>
  );
};

export default NoChatHistoryPlaceholder;
