import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../style/Navigation.css";
import { useAuth } from "../auth/AuthContext";
import { IoBookOutline, IoDocumentTextOutline, IoCreateOutline, IoHomeOutline } from "react-icons/io5";

const UserNavigation = () => {
  const { user } = useAuth();
  const location = useLocation();

  const navItems = [
    // { name: "Home", path: "/", icon: <IoHomeOutline /> },
    // { name: "Books", path: "/books", icon: <IoBookOutline /> },
    // { name: "Stories", path: "/stories", icon: <IoCreateOutline /> },
    // { name: "Papers", path: "/papers", icon: <IoDocumentTextOutline /> },
    // { name: "Essays", path: "/essays", icon: <IoDocumentTextOutline /> },
    // { name: "Poetry", path: "/poetry", icon: <IoDocumentTextOutline /> },

    { name: "Books", path: "/books",  },
    { name: "Stories", path: "/stories",   },
    { name: "Papers", path: "/papers",   },
    { name: "Essays", path: "/essays",   },
    { name: "Poetry", path: "/poetry",   },
    { name: "Login", path: "/login",   },

  ];

  return (
    <header className="siteHeader">
      <nav className="navbar">
        <Link to="/" className="logoLink">
          <div className="logoMark">AF</div>
          {/* <span className="logoText">Famili</span> */}
        </Link>

        <input type="checkbox" id="nav-toggle" className="navToggle" />
        <label htmlFor="nav-toggle" className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </label>

        <div className="navCenter">
          <ul className="menu">
            {navItems.map((item, index) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`navName ${
                    location.pathname === item.path ? "active" : ""
                  }`}
                >
                  <span className="navIcon">{item.icon}</span>
                  <span className="navLabel">{item.name}</span>
                  <span className="navIndex">
                    {/* {String(index + 1).padStart(2, "0")} */}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* <div className="profileOnNav">
          <Link to="/profile" className="profileLink">
            <img
              src={
                user?.photoURL ||
                "https://via.placeholder.com/100x100.png?text=U"
              }
              alt="profile"
              className="profileImage"
            />
            <div className="profileMeta">
              <span className="profileName">
                {user?.displayName || "User"}
              </span>
              <span className="profileRole">View profile</span>
            </div>
          </Link>
        </div> */}
      </nav>
    </header>
  );
};

export default UserNavigation;