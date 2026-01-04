import React from "react";
import { Edit2 } from "lucide-react";
const CourseSessions = ({ sessions, aiLoading, onGenerateSyllabus, onDateShift, Icon }) => {
  const formatDateForInput = (dateString) => {
    if (!dateString) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return dateString;
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="course-sessions-section">
      <div
        className="flex items-center justify-between mb-6"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h3
          className="text-xl font-bold text-gray-800"
          style={{
            fontSize: "1.25rem",
            fontWeight: "700",
            color: "var(--color-text-primary)",
            margin: 0,
          }}
        >
          Course Syllabus & Sessions
        </h3>
        <button
          className="ai-btn"
          onClick={onGenerateSyllabus}
          disabled={aiLoading}
        >
          {aiLoading ? (
            <>
              <div className="ai-loading-spinner"></div> Generating...
            </>
          ) : (
            <>✨ Generate Topics with AI</>
          )}
        </button>
      </div>

      <div className="sessions-container">
        {sessions && sessions.length > 0 ? (
          sessions.map((session, index) => (
            <div
              key={index}
              className={`session-card status-${(
                session.status || "upcoming"
              ).toLowerCase()}`}
            >
              <div className="session-header">
                <span className="session-number">Session #{index + 1}</span>
                <span
                  className={`session-status ${(
                    session.status || "upcoming"
                  ).toLowerCase()}`}
                >
                  {session.status || "Upcoming"}
                </span>
              </div>

              <h4 className="session-title">
                {session.topic || `Day ${index + 1}: Topic not set yet`}
              </h4>

              <div className="session-meta-grid">
                <div className="meta-item date-meta-item">
                  <svg
                    className="meta-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="18"
                      rx="2"
                      ry="2"
                    ></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <span>{session.date || "TBD"}</span>
                  <button className="edit-date-btn" title="Change Date">
                    <Edit2 size={12} />
                  </button>
                  <input
                    type="date"
                    className="hidden-date-input"
                    value={formatDateForInput(session.date)}
                    onChange={(e) => onDateShift && onDateShift(index, e.target.value)}
                    onClick={(e) => {
                      try {
                        if (typeof e.target.showPicker === "function") {
                          e.target.showPicker();
                        }
                      } catch (error) {
                        // Ignore errors
                      }
                    }}
                  />
                </div>

                <div className="meta-item">
                  <svg
                    className="meta-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <span>
                    {session.time ||
                      (session.startTime && session.endTime
                        ? `${session.startTime} - ${session.endTime}`
                        : "TBD")}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div
            className="no-sessions-message"
            style={{
              textAlign: "center",
              padding: "40px",
              color: "var(--color-text-secondary)",
            }}
          >
            No sessions scheduled yet. Use AI to generate a syllabus or add
            sessions manually.
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseSessions;
