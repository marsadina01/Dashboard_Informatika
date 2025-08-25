import React from "react";
import logo from "../../assets/IMG_Logo.png";
import Icon from "../part/Icon";
import "../../Header.css"; // Adjust the path based on your project structure

export default function Header() {
  return (
    <div className="header-container">
      <div className="header-content">
        <img src={logo} alt="Logo AstraTech" className="logo" />
        <Icon />
      </div>
    </div>
  );
}
