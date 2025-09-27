import React from "react";

const Content: React.FC = () => {
  return (
    <div className="flex flex-col border-2 border-black p-4 gap-4 overflow-auto grow-3">
      {Array.from({ length: 15 }).map((_, idx) => (
        <div key={idx}>Content from Item 1</div>
      ))}
    </div>
  );
};

export default Content;