import React, { useEffect, useRef } from "react";
import { Icon } from "../../components/common/icons";

export const DatePicker = ({ value, onChange, placeholder, disabled, className }) => (
  <input
    type="date"
    className={`form-input ${disabled ? "readonly" : ""} ${className || ""}`}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    disabled={disabled}
    readOnly={disabled}
  />
);

export const CustomTimePicker = ({ value, onChange, className }) => (
  <input
    type="time"
    className={`form-input ${className || ""}`}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export const CustomSelect = ({ value, onChange, options, placeholder, className }) => (
  <select
    className={`form-select ${className || ""}`}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  >
    <option value="">{placeholder}</option>
    {options.map((opt) => (
      <option key={opt.value} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </select>
);

export const FilterDropdown = ({ title, active, children, onClose }) => {
  const wrapperRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  if (!active) return null;

  return (
    <div className="dropdown-menu" ref={wrapperRef}>
      <h4>{title}</h4>
      {children}
    </div>
  );
};