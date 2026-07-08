import React, { useContext } from "react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
        <nav>
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About</Link>
          <Link to={"/login"}>login</Link>
          <Link to={"/register"}>Register</Link>
        </nav>
  );
}

export default Navbar;
