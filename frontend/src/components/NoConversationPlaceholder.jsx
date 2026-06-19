import { HeartIcon } from "lucide-react";

const NoConversationPlaceholder = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 bg-transparent select-none animate-float">
      <div className="size-20 bg-rose-100 border border-rose-200/60 rounded-full flex items-center justify-center mb-6 shadow-sm shadow-rose-200/30">
        <HeartIcon className="size-10 text-rose-550 fill-rose-200/60 animate-heartbeat" />
      </div>
      <h3 className="text-2xl font-extrabold text-rose-900 mb-2 font-sans tracking-tight">
        Connect Your Soul
      </h3>
      <p className="text-rose-700/60 max-w-sm font-medium text-sm leading-relaxed">
        Select a contact from the sidebar to step into your private, secure love sanctuary.
      </p>
    </div>
  );
};

export default NoConversationPlaceholder;
