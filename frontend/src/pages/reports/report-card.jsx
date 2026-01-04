import React from 'react';
import { User, Clock, ChevronRight, PieChart } from 'lucide-react';
import styles from './report-card.module.css';

const ReportCard = ({ data, onViewSessions, onViewCourseReport }) => {
  
  // Helper to determine status style
  const getStatusClass = (status) => {
    switch(status) {
      case 'Active': return styles.statusActive;
      case 'Upcoming': return styles.statusUpcoming;
      case 'Completed': return styles.statusCompleted;
      default: return styles.statusDefault;
    }
  };

  return (
    <div className={styles.card}>
      {/* Decorative top border */}
      <div className={styles.topBorder}></div>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerInfo}>
           <span className={styles.courseId}>ID: #{data.id}</span>
           <h3 className={styles.courseName}>{data.courseName}</h3>
           <span className={styles.department}>{data.department}</span>
        </div>
        <span className={`${styles.statusBadge} ${getStatusClass(data.status)}`}>
          {data.status}
        </span>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.metaItem}>
          <User size={18} className={styles.icon} />
          <span className={styles.metaText}>
            Trainer: <span className={styles.highlight}>{data.trainerName}</span>
          </span>
        </div>
        <div className={styles.metaItem}>
          <Clock size={16} className={styles.icon} />
          <span className={styles.metaText}>
            Daily at <span className={styles.highlight}>{data.time}</span>
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <button
            onClick={() => onViewSessions(data)} 
            className={`${styles.btn} ${styles.btnOutline}`}
        >
          Session Report <ChevronRight size={14} />
        </button>

        <button
            onClick={() => onViewCourseReport(data)} 
            className={`${styles.btn} ${styles.btnPrimary}`}
        >
          Course Report <PieChart size={14} />
        </button>
      </div>
    </div>
  );
};

export default ReportCard;
