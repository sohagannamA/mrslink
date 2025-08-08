import React from "react";
import About from "../appdata/about.json"
export default function AboutME() {
  return (
    <div className="flex items-center justify-center flex-col">
      <div>
        <div className="h-[120px] w-[120px] bg-[#123546] rounded-full">
          <img
            className="h-full w-full object-left rounded-full p-1"
            src={About[0].image}
          ></img>
        </div>
      </div>
      <div className="text-center mt-3 space-y-1">
        <h2 className="text-gray-300">{About[0].name}</h2>
        <p className="text-[12px] text-gray-400">{About[0].working}</p>
      </div>
    </div>
  );
}
