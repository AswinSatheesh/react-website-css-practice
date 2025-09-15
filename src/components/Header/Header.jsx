import React from "react";
import logo from "../../assets/img/logo.png";
import "./Header.css";
import { Link } from "react-router-dom";

export default function Header() {
  const nav_titles = [
    { path: "/", display: "Home" },
    { path: "/services", display: "Services" },
    { path: "/courses", display: "Courses" },
    { path: "/about-us", display: "About" },
  ];
  return (
    <header className="header">
      <div className="container">
        <div className="nav_container">
          <div className="logo">
            <div className="logo-img">
              <img src={logo} alt="" />
            </div>
            <h2>Aswin Satheesh</h2>
          </div>
          <div className="navigation">
            <ul className="menu">
              {nav_titles.map((res) => (
                <li className="nav_item">
                  <Link to={res.path}>{res.display} </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
