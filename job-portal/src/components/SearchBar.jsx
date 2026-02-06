import { Icon } from "@iconify/react";
import "./SearchBar.css";

export function SearchBar({ value, onChange }) {
  return (
    <div className="searchbar">
      <Icon
        icon="mdi:magnify"
        className="searchbar-icon"
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search jobs, company, skills..."
        className="searchbar-input"
      />
    </div>
  );
}
