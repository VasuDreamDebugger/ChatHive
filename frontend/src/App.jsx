import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import AllRoutes from "./pages/Routes.jsx";

function App() {
  return (
    <div className="min-h-screen bg-[#FAF6F3] text-rose-950 relative flex items-center justify-center p-4 overflow-hidden">
      <Toaster />
      {/* DECORATORS - GRID BG & GLOW SHAPES */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e0c5c928_1px,transparent_1px),linear-gradient(to_bottom,#e0c5c928_1px,transparent_1px)] bg-[size:20px_20px]" />
      <div className="absolute top-0 -left-4 size-96 bg-rose-200 opacity-40 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 -right-4 size-96 bg-amber-100 opacity-40 blur-[100px] rounded-full" />
      <div className="absolute top-1/2 left-1/3 size-80 bg-pink-100 opacity-30 blur-[80px] rounded-full" />
      <AllRoutes />
    </div>
  );
}

export default App;
