import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "15px", background: "#111" }}>
      <ul style={{ display: "flex", gap: "25px", listStyle: "none" }}>
        
        <li>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              color: isActive ? "cyan" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            })}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            style={({ isActive }) => ({
              color: isActive ? "cyan" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            })}
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            style={({ isActive }) => ({
              color: isActive ? "cyan" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            })}
          >
            Contact
          </NavLink>
        </li>

      </ul>
    </nav>
  );
};

export default Navbar;
