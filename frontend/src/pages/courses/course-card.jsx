import React from "react";
import { Icon } from "../../components/common/icons";

const CourseCard = ({ course, getCourseStatus, onView, onDelete }) => {
  const status = getCourseStatus(course);
  
  return (
    <div className={`course-card-main status-${status.toLowerCase()}`}>
      <div className="card-header-row">
        <span className="course-id-badge">#{course.courseId || course.id}</span>
        <span className={`status-pill ${status.toLowerCase()}`}>{status}</span>
        <div className="card-actions-row">
          <button className="action-btn view-btn" onClick={() => onView(course)} title="View Sessions">
            <Icon name="Eye" size={16} />
          </button>
          <button className="action-btn delete-btn" onClick={() => onDelete(course.id)} title="Delete Course">
            <Icon name="Trash" size={16} />
          </button>
        </div>
      </div>

      <div className="course-title-row">
        <h3>{course.name}</h3>
      </div>

      <div className="card-meta-row">
        <div className="trainer-info">
          <Icon name="User" size={14} />
          <span>{course.trainerName || "No Trainer"}</span>
        </div>
        <span className={`status-badge ${course.level?.toLowerCase() || "beginner"}`}>{course.level}</span>
      </div>

      <div className="card-divider"></div>

      <div className="card-stats-row">
        <div className="stat-item">
          <span className="stat-label">Duration</span>
          <span className="stat-value">{course.totalHours || 0} Hrs</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Sessions</span>
          <span className="stat-value">{course.sessionsCount || course.sessions?.length || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Start Date</span>
          <span className="stat-value stat-value-small">{course.startDate || "N/A"}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;