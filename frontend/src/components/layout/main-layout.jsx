import React, { useState, useRef, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./sidebar/sidebar.jsx";
import { ThemeToggleIcon, LockIcon, LogOutIcon } from "../common/icons.jsx";
import "./main-layout.css";

const MainLayout = ({ onToggleTheme }) => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [userEmail, setUserEmail] = useState("bahaa@test.com");

  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleThemeToggle = () => {
    setIsDark((prev) => !prev);
    if (onToggleTheme) onToggleTheme();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("rememberedUser");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.email) setUserEmail(parsed.email);
      } catch (e) {
        console.error("Error parsing user data", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("rememberedUser");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="content-wrapper">
        <header
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            padding: "0 40px",
            height: "80px",
            position: "sticky",
            top: 0,
            zIndex: 110,
            backgroundColor: "var(--color-bg)",
            borderBottom: "1px solid var(--color-border)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "16px",
              height: "100%"
            }}
          >
            
            <button
              onClick={handleThemeToggle}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "transparent",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-primary)",
                padding: 0,
                margin: 0,
                cursor: "pointer",
                transition: "all 0.2s ease",
                position: "static"
              }}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <ThemeToggleIcon isDark={isDark} />
            </button>

            <div
              className={`user-profile ${isDropdownOpen ? "active" : ""}`}
              ref={dropdownRef}
              style={{ position: "relative" }}
            >
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  cursor: "pointer",
                  padding: "4px 8px",
                  borderRadius: "8px",
                  height: "40px",
                }}
              >
                <div
                  className="avatar"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "var(--color-primary-accent)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    fontWeight: "bold"
                  }}
                >
                  A
                </div>
                <span className="user-name" style={{ fontWeight: "600", color: "var(--color-text-primary)" }}>
                  Admin
                </span>
              </div>

              {isDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="user-info-section">
                    <span className="user-email">{userEmail}</span>
                    <span className="user-role">Administrator</span>
                  </div>

                  <div className="action-list">
                    <button
                      className="action-btn"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        navigate("/change-password");
                      }}
                    >
                      <LockIcon width={18} height={18} />
                      Change Password
                    </button>
                    <button
                      className="action-btn logout-btn"
                      onClick={handleLogout}
                    >
                      <LogOutIcon width={18} height={18} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="main-content">
          <Outlet context={{ isDark }} />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;