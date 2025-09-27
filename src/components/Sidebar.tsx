import React from "react";
import { useStore } from "../store/useStore";

const Sidebar: React.FC = () => {
  const { selectedItem, setSelectedItem } = useStore();

  return (
    <div className="flex p-20 overflow-auto grow border-2 border-black">
      <div className="flex flex-col gap-10">
        <div
          className={selectedItem === 1 ? "active" : ""}
          onClick={() => setSelectedItem(1)}
        >
          Item 1
        </div>
        <div
          className={selectedItem === 2 ? "active" : ""}
          onClick={() => setSelectedItem(2)}
        >
          Item 2
        </div>
        <div
          className={selectedItem === 3 ? "active" : ""}
          onClick={() => setSelectedItem(3)}
        >
          Item 3
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
