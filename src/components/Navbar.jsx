import React from "react";
import { NavLink } from "react-router-dom";
import { BUSINESS, NAV_LINKS } from "../data/constants.js";

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__logo">
        Amaze <span>Furnitures</span>
      </NavLink>
      <nav className="navbar__links">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
