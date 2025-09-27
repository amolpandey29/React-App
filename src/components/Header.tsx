import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <div className="flex p-10 justify-between items-center border-2 border-black grow-1">
      <div className="flex gap-20">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </div>
      <Link to="/">Brand Name</Link>
    </div>
  );
};

export default Header;
    