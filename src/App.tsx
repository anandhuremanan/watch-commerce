import React from "react";
import AnimatedWatch from "./components/watchanimated";

export default function App() {
  return (
    <div className="items-center justify-center min-h-screen bg-white p-8 grid grid-cols-2 px-20">
      <AnimatedWatch />

      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          STANDARD LTP-SN5YB-1A
        </h1>
        <p className="text-xl text-gray-600 font-mono">
          A real-time animated watch face with hour, minute, and second hands.
        </p>

        <div className="text-2xl mt-6 text-gray-600">
          ₹ 3,995 (incl. of all taxes)
        </div>

        <div className="flex items-center mt-6 gap-2">
          <button className="flex w-40 p-4 border items-center justify-center mt-6">
            Store Locator
          </button>

          <button className="flex w-40 p-4 bg-black text-white items-center justify-center mt-6">
            Buy Now
          </button>
        </div>

        <div className="mt-6 text-gray-600">
          <ul>
            <li>Stainless Steel Band</li>
            <li>30-meter water resistance</li>
            <li>Regular timekeeping: Analog: 3 hands (hour, minute, second)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
