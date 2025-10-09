// LoadingSpinner.jsx
import React from "react";
import { TailSpin, ThreeCircles, ThreeDots } from "react-loader-spinner";

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center h-32">
      <ThreeDots
        height={50}
        width={50}
        color="#4f46e5" // Indigo-600 from Tailwind
        ariaLabel="loading"
      />
    </div>
  );
}
