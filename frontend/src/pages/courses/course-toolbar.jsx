import React from "react";
import { Icon } from "../../components/common/icons";
import { FilterDropdown } from "./local-ui";

const CourseToolbar = ({
  viewMode, setViewMode, setSelectedCourse,
  searchTerm, setSearchTerm,
  filterLevel, setFilterLevel,
  filterStatus, setFilterStatus,
  filterStartDate, setFilterStartDate,
  filterEndDate, setFilterEndDate,
  filterMinHours, setFilterMinHours,
  filterMaxHours, setFilterMaxHours,
  activeFilterDropdown, setActiveFilterDropdown,
  setShowModal
}) => {
  const toggleDropdown = (name) => {
    setActiveFilterDropdown(activeFilterDropdown === name ? null : name);
  };

  const resetAllFilters = () => {
    setSearchTerm("");
    setFilterLevel("");
    setFilterStatus("");
    setFilterStartDate("");
    setFilterEndDate("");
    setFilterMinHours("");
    setFilterMaxHours("");
    setActiveFilterDropdown(null);
  };

  const hasActiveFilters = !!(searchTerm || filterLevel || filterStatus || filterStartDate || filterEndDate || filterMinHours || filterMaxHours);

  if (viewMode !== "list") {
    return (
      <div className="toolbar">
        <button className="back-btn" onClick={() => { setViewMode("list"); setSelectedCourse(null); }}>
          <Icon name="ArrowLeft" /> Back to Courses
        </button>
      </div>
    );
  }

  return (
    <div className="toolbar">
      <div className="modern-filter-bar">
        <div className="search-pill">
          <Icon name="Search" size={16} className="search-icon" />
          <input type="text" placeholder="Search trainer, course..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>

        <div className="filter-dropdown-container">
          <button className={`filter-pill-btn ${filterLevel ? "active" : ""}`} onClick={() => toggleDropdown("level")}>
            {filterLevel ? `Level: ${filterLevel}` : "Course"}
            <Icon name="ChevronDown" size={12} />
          </button>
          <FilterDropdown title="Course Level" active={activeFilterDropdown === "level"} onClose={() => setActiveFilterDropdown(null)}>
            <div className="radio-group">
              {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                <label key={lvl} className="radio-label">
                  <input type="radio" checked={filterLevel === lvl} onChange={() => setFilterLevel(lvl)} />
                  {lvl}
                </label>
              ))}
              <label className="radio-label radio-label-divider">
                <input type="radio" checked={filterLevel === ""} onChange={() => setFilterLevel("")} />
                All Levels
              </label>
            </div>
          </FilterDropdown>
        </div>

        <div className="filter-dropdown-container">
          <button className={`filter-pill-btn ${filterStatus ? "active" : ""}`} onClick={() => toggleDropdown("status")}>
            {filterStatus ? `Status: ${filterStatus}` : "Status"}
            <Icon name="ChevronDown" size={12} />
          </button>
          <FilterDropdown title="Course Status" active={activeFilterDropdown === "status"} onClose={() => setActiveFilterDropdown(null)}>
            <div className="radio-group">
              {["Active", "Upcoming", "Completed"].map((st) => (
                <label key={st} className="radio-label">
                  <input type="radio" checked={filterStatus === st} onChange={() => setFilterStatus(st)} />
                  {st}
                </label>
              ))}
              <label className="radio-label radio-label-divider">
                <input type="radio" checked={filterStatus === ""} onChange={() => setFilterStatus("")} />
                All Statuses
              </label>
            </div>
          </FilterDropdown>
        </div>

        <div className="filter-dropdown-container">
          <button className={`filter-pill-btn ${filterStartDate || filterEndDate ? "active" : ""}`} onClick={() => toggleDropdown("date")}>
            Date
            <Icon name="ChevronDown" size={12} />
          </button>
          <FilterDropdown title="Start Date Range" active={activeFilterDropdown === "date"} onClose={() => setActiveFilterDropdown(null)}>
            <input type="date" className="modern-input" value={filterStartDate} onChange={(e) => setFilterStartDate(e.target.value)} />
            <input type="date" className="modern-input" value={filterEndDate} onChange={(e) => setFilterEndDate(e.target.value)} />
          </FilterDropdown>
        </div>

        <div className="filter-dropdown-container">
          <button className={`filter-pill-btn ${filterMinHours || filterMaxHours ? "active" : ""}`} onClick={() => toggleDropdown("hours")}>
            Hours
            <Icon name="ChevronDown" size={12} />
          </button>
          <FilterDropdown title="Course Duration" active={activeFilterDropdown === "hours"} onClose={() => setActiveFilterDropdown(null)}>
            <input type="number" placeholder="Min Hours" className="modern-input" value={filterMinHours} onChange={(e) => setFilterMinHours(e.target.value)} />
            <input type="number" placeholder="Max Hours" className="modern-input" value={filterMaxHours} onChange={(e) => setFilterMaxHours(e.target.value)} />
          </FilterDropdown>
        </div>

        {hasActiveFilters && (
          <button className="reset-text-btn" onClick={resetAllFilters}>Reset</button>
        )}
      </div>

      <button className="add-btn" onClick={() => setShowModal(true)}>
        + Add New Course
      </button>
    </div>
  );
};

export default CourseToolbar;