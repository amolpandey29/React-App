import React from "react";
import Sidebar from "./Sidebar";
import Content from "./Content";
import Content2 from "./Content2";
import Content3 from "./Content3";
import { useStore } from "../store/useStore";

const Main: React.FC = () => {
  const { selectedItem } = useStore();

  return (
    <div className="flex gap-10 grow-3 min-h-0">
      <Sidebar />
      {selectedItem === 1 && <Content />}
      {selectedItem === 2 && <Content2 />}
      {selectedItem === 3 && <Content3 />}
    </div>
  );
};

export default Main;
