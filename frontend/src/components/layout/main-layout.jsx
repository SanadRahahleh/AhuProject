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

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // محاولة جلب الإيميل من التخزين المحلي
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
      {/* السايد بار الثابت */}
      <Sidebar />

      <div className="content-wrapper">
        {/* الهيدر الثابت */}
        <header
          className="main-header"
          style={{
            display: "flex",
            justifyContent: "flex-end",
            padding: "20px 40px",
            position: "sticky",
            top: 0,
            zIndex: 90,
            backgroundColor: "var(--color-bg)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <div
            className="header-actions"
            style={{ display: "flex", alignItems: "center", gap: "20px" }}
          >
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="theme-toggle-button"
              style={{ position: "relative", top: "auto", right: "auto" }}
            >
              <ThemeToggleIcon />
            </button>

            {/* User Profile Placeholder */}
            <div
              className={`user-profile ${isDropdownOpen ? "active" : ""}`}
              ref={dropdownRef}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                position: "relative",
              }}
            >
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                }}
              >
                <div
                  className="avatar"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "#ccc",
                  }}
                ></div>
                <span className="user-name" style={{ fontWeight: "bold" }}>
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

        {/* المحتوى المتغير (الصفحات) */}
        <div className="main-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
