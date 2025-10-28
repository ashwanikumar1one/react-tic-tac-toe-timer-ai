import React, { Children } from "react";
import Timer from "./Timer";

function Header({ children }) {
  return <header className="header">{children}</header>;
}

export default Header;
