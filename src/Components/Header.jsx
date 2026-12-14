import React from "react";
import "../css/Header.css";
import { IoMdMenu } from "react-icons/io";

const Header = () => {
  return (
    <header className="header">
      <article className="heder_wrapper">
        <div className="logo">
          <img src="https://uniofeduford.netlify.app/images/logo.png" alt="" />
        </div>

        <nav className="nav_bar">
          <ul>
            <li className="active">HOME</li>
            <li>ABOUT</li>
            <li>COURSES</li>
            <li>BLOG</li>
            <li>CONTACT</li>
          </ul>

          <div className="menu_burger">
            <IoMdMenu color="white" />
          </div>
        </nav>
      </article>
    </header>
  );
};

export default Header;
