import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { title: "Dashboard", icon: "📊", path: "/home" },
    { title: "Trainers", icon: "👨‍🏫", path: "/trainers" },
    { title: "Courses", icon: "📚", path: "/courses" },
    { title: "AI Reports", icon: "🤖", path: "/reports" },
  ];

  return (
    <aside className="sidebar" data-state={isOpen ? "expanded" : "collapsed"}>
      <div className="sidebar-header">
        <div
          className="logo-container"
          onClick={toggleSidebar}
          title="Toggle Sidebar"
        >
          <div className="logo-icon">
            <svg
              width="30"
              height="30"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="eduscope-logo"
              aria-label="EduScope Logo"
            >
              <g
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M25 40 V 65 L 50 80 L 75 65 V 45" />
                <path d="M25 40 L 50 55 L 75 40" />
                <path d="M50 55 V 80" />
                <path d="M25 40 L 40 30 L 50 35" />
                <path d="M75 40 L 60 30 L 50 35" />
                <path d="M75 50 H 85" />
              </g>
              <circle cx="88" cy="50" r="4" fill="currentColor" />
            </svg>
          </div>
          <span className="logo-text">EduScope</span>
        </div>
      </div>

      <div className="sidebar-content">
        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path} className="sidebar-menu-item">
                <button
                  className={`sidebar-menu-button ${isActive ? "active" : ""}`}
                  onClick={() => navigate(item.path)}
                >
                  <span className="icon">{item.icon}</span>
                  <span>{item.title}</span>
                  {!isOpen && <span className="tooltip">{item.title}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
