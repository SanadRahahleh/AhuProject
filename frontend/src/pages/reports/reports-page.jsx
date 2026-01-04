import React, { useState, useMemo, useEffect } from "react";
import {
  User,
  FileText,
  Clock,
  ChevronRight,
  X,
  Calendar,
  Layout,
  Search,
  Filter,
  SlidersHorizontal,
  Download,
  ChevronLeft,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  PieChart,
  FileSpreadsheet,
} from "lucide-react";
import ReportCard from "./report-card";
import styles from "./reports-page.module.css";
import { useData } from "../../context/data-context";

// --- Helper Functions ---
const parseTimeToMinutes = (timeString) => {
  if (!timeString) return null;
  const [time, modifier] = timeString.split(" ");
  let [hours, minutes] = time.split(":");
  hours = parseInt(hours);
  minutes = parseInt(minutes);
  if (hours === 12 && modifier === "AM") hours = 0;
  if (modifier === "PM" && hours !== 12) hours += 12;
  return hours * 60 + minutes;
};

const parseInputTimeToMinutes = (timeString) => {
  if (!timeString) return null;
  const [hours, minutes] = timeString.split(":").map(Number);
  return hours * 60 + minutes;
};

// --- Modals Components ---

// 1. CourseReportModal
const CourseReportModal = ({ course, onClose }) => {
  if (!course) return null;
  const totalSessions = course.sessions.length;
  const avgScore =
    totalSessions > 0
      ? Math.round(
          course.sessions.reduce((acc, curr) => acc + curr.score, 0) /
            totalSessions
        )
      : 0;

  const handleExportPDF = () => window.print();

  return (
    <div className={styles.modalOverlay}>
      <div className={`${styles.modalContainer} ${styles.modalLarge}`}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>
            {course.courseName} - Comprehensive Report
          </h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <div className={styles.modalBody}>
          {/* Top Cards */}
          <div className={styles.statsGrid}>
            <div className={`${styles.statCard} ${styles.scoreCard}`}>
              <span className={styles.statLabel}>Overall Course Score</span>
              <div className={styles.scoreCircle}>
                <span className={styles.scoreValueBig}>{avgScore}</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <Layout size={24} />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statLabel}>Sessions Completed</span>
                <span className={styles.statValue}>{totalSessions}</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconGreen}`}>
                <Users size={24} />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statLabel}>Avg Attendance</span>
                <span className={styles.statValue}>92%</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className={styles.sectionBox}>
            <h4 className={styles.sectionTitle}>
              <FileText size={20} /> Comprehensive Performance Analysis
            </h4>
            <p className={styles.textBlock}>
              <strong>Overview:</strong> The {course.courseName} course has
              demonstrated {course.performance} performance overall.
            </p>
            <p className={styles.textBlock}>
              <strong>Key Insights:</strong> {course.summary}
            </p>
          </div>

          {/* Table */}
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Session Title</th>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {course.sessions.map((session, idx) => (
                  <tr key={idx}>
                    <td>{session.title}</td>
                    <td>{session.date}</td>
                    <td>
                      <span
                        className={
                          session.score >= 90
                            ? styles.textGreen
                            : styles.textBlue
                        }
                      >
                        {session.score}
                      </span>
                    </td>
                    <td>
                      <span className={styles.badgeSuccess}>Completed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={styles.modalFooter}>
          <button onClick={onClose} className={styles.btnSecondary}>
            Close
          </button>
          <button onClick={handleExportPDF} className={styles.btnPrimary}>
            <Download size={18} /> Export Full Course PDF
          </button>
        </div>
      </div>
    </div>
  );
};

// 2. FullSessionReportModal
const FullSessionReportModal = ({
  session,
  courseName,
  trainerName,
  onBack,
  onClose,
}) => {
  if (!session) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={`${styles.modalContainer} ${styles.modalLarge}`}>
        <div className={styles.modalHeader}>
          <div className={styles.headerLeft}>
            <button onClick={onBack} className={styles.backBtn}>
              <ChevronLeft size={20} />
            </button>
            <div>
              <div className={styles.breadCrumb}>
                <span className={styles.breadCrumbItem}>{courseName}</span>
                <span className={styles.separator}>|</span>
                <span className={styles.breadCrumbItem}>
                  <User size={12} /> {trainerName}
                </span>
              </div>
              <h3 className={styles.modalTitle}>{session.title}</h3>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.modalBody}>
          {/* Top Row */}
          <div className={styles.gridTwo}>
            <div className={styles.statCard}>
              <div>
                <span className={styles.statLabel}>AI Performance Score</span>
                <p className={styles.statSub}>Calculated based on metrics.</p>
              </div>
              <span className={styles.scoreValueBig}>{session.score}</span>
            </div>
            <div className={styles.statCard}>
              <div>
                <span className={styles.statLabel}>Student Engagement</span>
                <p className={styles.statSub}>Average interaction rate.</p>
              </div>
              <span className={styles.scoreValueBig}>
                {session.details?.engagement || "N/A"}
              </span>
            </div>
          </div>

          {/* Summary */}
          <div className={styles.sectionBox}>
            <h4 className={styles.sectionTitle}>
              <FileText size={18} /> Executive Summary
            </h4>
            <p className={styles.textBlock}>{session.details?.summary}</p>
          </div>

          {/* Strengths & Weaknesses */}
          <div className={styles.gridTwo}>
            <div className={`${styles.listBox} ${styles.listGreen}`}>
              <h4 className={styles.listTitle}>
                <TrendingUp size={18} /> Key Strengths
              </h4>
              <ul>
                {session.details?.strengths?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={`${styles.listBox} ${styles.listOrange}`}>
              <h4 className={styles.listTitle}>
                <AlertCircle size={18} /> Areas for Improvement
              </h4>
              <ul>
                {session.details?.weaknesses?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Full Analysis */}
          <div className={styles.sectionBox}>
            <h4 className={styles.sectionTitle}>
              <FileText size={20} /> Full Session Analysis
            </h4>
            <p className={styles.textBlockLong}>
              {session.details?.fullReport}
            </p>
          </div>
        </div>
        <div className={styles.modalFooter}>
          <button className={styles.btnPrimary}>
            <Download size={16} /> Export Report
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. SessionDetailsModal
const SessionDetailsModal = ({ course, isOpen, onClose, onSessionClick }) => {
  if (!isOpen || !course) return null;

  const handleExportSessionSchedule = () => {
    const headers = ["Session Title", "Date", "Topics (Preview)", "Time"];
    const rows = course.sessions.map((session) => [
      session.title,
      session.date,
      session.details?.topics?.join("; ") || "N/A",
      course.time,
    ]);
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${course.courseName}_Schedule.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <div className={styles.modalHeader}>
          <div>
            <h3 className={styles.modalTitle}>{course.courseName}</h3>
            <div className={styles.modalSubHeader}>
              <Layout size={14} /> {course.department}{" "}
              <span className={styles.separator}>•</span> <User size={14} />{" "}
              {course.trainerName}
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.listHeader}>
            <h4 className={styles.sectionTitle}>Sessions List</h4>
            <button
              onClick={handleExportSessionSchedule}
              className={styles.btnSmall}
            >
              <FileSpreadsheet size={14} /> Export Schedule
            </button>
          </div>
          <div className={styles.sessionList}>
            {course.sessions.map((session, index) => (
              <div
                key={index}
                onClick={() => onSessionClick(session)}
                className={styles.sessionItem}
              >
                <div>
                  <div className={styles.sessionTitle}>
                    <span className={styles.sessionBadge}>
                      Session {index + 1}
                    </span>{" "}
                    {session.title}
                  </div>
                  <div className={styles.sessionDate}>
                    <Calendar size={12} /> {session.date}
                  </div>
                </div>
                <div className={styles.sessionScore}>
                  <span>{session.score}/100</span>
                  <ChevronRight size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Main Page Component
const ReportsPage = () => {
  const [selectedCourseSessions, setSelectedCourseSessions] = useState(null);
  const [selectedCourseReport, setSelectedCourseReport] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    department: "",
    status: "",
    timeStart: "",
    timeEnd: "",
  });

  const { courses, trainers } = useData();

  const getCourseStatus = (course) => {
    if (!course.startDate) return "Upcoming";
    const start = new Date(course.startDate);
    const end = course.endDate ? new Date(course.endDate) : new Date();
    const now = new Date();
    
    if (now < start) return "Upcoming";
    if (now > end) return "Completed";
    return "Active";
  };

  const reportsData = useMemo(() => {
    if (!courses) return [];

    return courses.map((course) => {
      const trainer = trainers?.find((t) => t.id === course.trainerId);
      const trainerName = trainer
        ? `${trainer.firstName} ${trainer.lastName}`
        : "Unknown";

      let sessions = [];

      if (course.sessions && course.sessions.length > 0) {
        sessions = course.sessions.map((s, idx) => {
          // Generate random score for demo purposes if missing
          const score = s.score || Math.floor(Math.random() * (100 - 70 + 1)) + 70;

          return {
            title: s.topic || `Session ${idx + 1}`,
            date: s.date || "Scheduled",
            score: score,
            details: s.report || {
              summary: "Report generated automatically for demo.",
              engagement: "High (85%)",
              strengths: ["Good participation", "Clear understanding"],
              weaknesses: ["None observed"],
              fullReport:
                "This is a generated report based on session data. In a real scenario, this would come from AI analysis.",
            },
          };
        });
      } else if (course.sessionsCount > 0) {
        // Fallback: Generate placeholder sessions based on sessionsCount if actual objects are missing
        sessions = Array.from({ length: course.sessionsCount }, (_, idx) => ({
          title: `Session ${idx + 1}`,
          date: "Scheduled",
          score: 0,
          details: {
            summary: "Session pending.",
            engagement: "N/A",
            strengths: [],
            weaknesses: [],
            fullReport: "No data available.",
          },
        }));
      }

      // Calculate average score
      const totalScore = sessions.reduce((acc, s) => acc + s.score, 0);
      const avgScore = sessions.length > 0 ? Math.round(totalScore / sessions.length) : 0;
      let performance = "Average";
      if (avgScore > 90) performance = "Excellent";
      else if (avgScore > 75) performance = "Good";

      return {
        id: course.id || course.courseId,
        courseName: course.name,
        department: course.department || "General",
        status: getCourseStatus(course),
        trainerName: trainerName,
        time: course.schedule?.startTime || "TBD",
        summary: course.description || "Course summary not available yet.",
        performance: performance,
        sessions: sessions,
      };
    });
  }, [courses, trainers]);

  const uniqueDepartments = [
    ...new Set(reportsData.map((item) => item.department)),
  ];

  const filteredReports = useMemo(() => {
    return reportsData.filter((course) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        course.courseName.toLowerCase().includes(query) ||
        course.trainerName.toLowerCase().includes(query) ||
        course.id.toString().includes(query);
      const matchesDept = filters.department
        ? course.department === filters.department
        : true;
      const matchesStatus = filters.status
        ? course.status === filters.status
        : true;
      let matchesTime = true;
      const courseTimeMinutes = parseTimeToMinutes(course.time);
      if (courseTimeMinutes !== null) {
        if (filters.timeStart) {
          const startTimeMinutes = parseInputTimeToMinutes(filters.timeStart);
          matchesTime = matchesTime >= startTimeMinutes;
        }
        if (filters.timeEnd) {
          const endTimeMinutes = parseInputTimeToMinutes(filters.timeEnd);
          matchesTime = matchesTime <= endTimeMinutes;
        }
      }
      return matchesSearch && matchesDept && matchesStatus && matchesTime;
    });
  }, [searchQuery, filters, reportsData]);

  const handleFilterChange = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));
  const clearFilters = () => {
    setFilters({ department: "", status: "", timeStart: "", timeEnd: "" });
    setSearchQuery("");
  };

  // Handlers
  const handleViewSessions = (course) => {
    setSelectedCourseSessions(course);
    setSelectedCourseReport(null);
    setSelectedSession(null);
  };
  const handleViewCourseReport = (course) => {
    setSelectedCourseReport(course);
    setSelectedCourseSessions(null);
    setSelectedSession(null);
  };
  const handleOpenSession = (session) => {
    setSelectedSession(session);
  };
  const handleBackToCourseSessions = () => {
    setSelectedSession(null);
  };
  const handleCloseAll = () => {
    setSelectedCourseSessions(null);
    setSelectedCourseReport(null);
    setSelectedSession(null);
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>
          <FileText className={styles.titleIcon} size={32} /> Course Reports
        </h2>
        <p className={styles.pageSubtitle}>
          Manage and track your training courses.
        </p>
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={20} />
          <input
            type="text"
            placeholder="Search courses, trainers..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className={styles.filtersWrapper}>
          {/* Department */}
          <div className={styles.filterGroup}>
            <label>Department</label>
            <Layout className={styles.filterIcon} size={16} />
            <select
              value={filters.department}
              onChange={(e) => handleFilterChange("department", e.target.value)}
            >
              <option value="">All Departments</option>
              {uniqueDepartments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          {/* Status */}
          <div className={styles.filterGroup}>
            <label>Status</label>
            <SlidersHorizontal className={styles.filterIcon} size={16} />
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          {/* Time */}
          <div className={styles.filterGroup}>
            <label>Start</label>
            <Clock className={styles.filterIcon} size={16} />
            <input
              type="time"
              value={filters.timeStart}
              onChange={(e) => handleFilterChange("timeStart", e.target.value)}
            />
          </div>
          <div className={styles.filterGroup}>
            <label>End</label>
            <Clock className={styles.filterIcon} size={16} />
            <input
              type="time"
              value={filters.timeEnd}
              onChange={(e) => handleFilterChange("timeEnd", e.target.value)}
            />
          </div>
          {(filters.department ||
            filters.status ||
            filters.timeStart ||
            filters.timeEnd ||
            searchQuery) && (
            <button
              onClick={clearFilters}
              className={styles.clearBtn}
              title="Clear Filters"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div className={styles.gridContainer}>
        {!courses ? (
          <div className={styles.noResults}>Loading reports...</div>
        ) : filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <ReportCard
              key={report.id}
              data={report}
              onViewSessions={handleViewSessions}
              onViewCourseReport={handleViewCourseReport}
            />
          ))
        ) : (
          <div className={styles.noResults}>
            No reports found matching your criteria.
          </div>
        )}
      </div>

      {/* Modals Logic */}
      {selectedSession ? (
        <FullSessionReportModal
          session={selectedSession}
          courseName={selectedCourseSessions?.courseName}
          trainerName={selectedCourseSessions?.trainerName}
          onBack={handleBackToCourseSessions}
          onClose={handleCloseAll}
        />
      ) : selectedCourseReport ? (
        <CourseReportModal
          course={selectedCourseReport}
          onClose={handleCloseAll}
        />
      ) : (
        <SessionDetailsModal
          isOpen={!!selectedCourseSessions}
          course={selectedCourseSessions}
          onClose={handleCloseAll}
          onSessionClick={handleOpenSession}
        />
      )}
    </div>
  );
};

export default ReportsPage;
