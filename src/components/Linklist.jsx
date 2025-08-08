import React from "react";

import LinkList from "../appdata/Link.json";
import {iconList} from "../components/Icon";
export default function Linklist() {
  return (
    <div className="grid sm:grid-cols-2 gap-2 mt-5 md:px-[20%]">
      {LinkList.map((link) => {
        const Icon = iconList[link.icon]
        return (
          <a href={link.url} className="text-center w-full" target="">
            <div className="bg-[#142b4d] hover:bg-[#142b4de7] px-2 py-3 rounded">
              <Icon className="text-gray-300 w-full" />
              <p className="text-gray-300 text-[15px] mt-2">{link.name}</p>
            </div>
          </a>
        );
      })}
    </div>
  );
}
